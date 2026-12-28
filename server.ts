import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Module-scope Gemini clients (server-only, never exposed to browser)
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
    timeout: 30000,
  },
});

// Dedicated v1beta client for TTS (gemini-3.8-flash-lite-tts)
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
    timeout: 30000,
  },
});

const MODEL_TEXT = 'gemini-3.5-flash-lite';
const MODEL_TTS = 'gemini-3.8-flash-lite-tts';

// Lower thinking depth keeps responses near-instant while preserving accuracy
const THINKING_FAST = { thinking_level: 'minimal' as const };
const THINKING_LOW = { thinking_level: 'low' as const };

function isTransientError(msg: string): boolean {
  return /RESOURCE_EXHAUSTED|429|503|502|504|UNAVAILABLE|DEADLINE_EXCEEDED|timeout|timed out|ECONNRESET|fetch failed/i.test(msg);
}

function toFriendlyError(msg: string): { status: number; message: string } {
  if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || !process.env.GEMINI_API_KEY) {
    return {
      status: 503,
      message: 'The AI teacher service is currently unavailable. Please confirm the server API key is configured in Settings > Secrets.',
    };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
    return {
      status: 429,
      message: 'The AI teacher is briefly busy right now. Please wait a few seconds and try again.',
    };
  }
  if (/timeout|timed out|DEADLINE_EXCEEDED/i.test(msg)) {
    return {
      status: 504,
      message: 'The AI teacher took too long to respond. Please try again.',
    };
  }
  return {
    status: 500,
    message: 'Could not generate a response right now. Please try again in a moment.',
  };
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

type NonStreamingCreateParams = Parameters<typeof ai.interactions.create>[0] & { stream?: false };
type NonStreamingInteraction = Exclude<
  Awaited<ReturnType<typeof ai.interactions.create>>,
  AsyncIterable<unknown>
>;

// Helper for non-streaming text calls with one quick retry on transient failures
async function createWithRetry(params: NonStreamingCreateParams): Promise<NonStreamingInteraction> {
  try {
    return (await ai.interactions.create(params)) as NonStreamingInteraction;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (!isTransientError(msg)) throw err;
    await sleep(600);
    return (await ai.interactions.create(params)) as NonStreamingInteraction;
  }
}

const app = express();
app.use(express.json({ limit: '12mb' }));

// Helper to surface friendly upstream errors without leaking secrets or stack traces
function handleGeminiError(res: Response, err: unknown, label: string) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(`[SMARTSTUDY AI error - ${label}]:`, msg);
  const { status, message } = toFriendlyError(msg);
  return res.status(status).json({ error: message });
}

function safeParseJson<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    const cleaned = raw
      .trim()
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '');
    return JSON.parse(cleaned) as T;
  } catch {
    return fallback;
  }
}

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', app: 'SMARTSTUDY', aiConfigured: Boolean(process.env.GEMINI_API_KEY) });
});

// 1. AI Personal Teacher
const tutorSchema = z.object({
  question: z.string().min(1).max(2000),
  classLevel: z.enum(['JSS 1', 'JSS 2', 'JSS 3']).default('JSS 1'),
  subject: z.string().max(100).default('General'),
  learningStyle: z.string().max(60).optional(),
  explainDifferently: z.boolean().optional(),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        text: z.string().max(3000),
      })
    )
    .max(10)
    .optional(),
  stream: z.boolean().optional(),
});

app.post('/api/ai/tutor', async (req: Request, res: Response) => {
  const parsed = tutorSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please enter a valid question for your AI teacher.' });
  }
  const { question, classLevel, subject, learningStyle, explainDifferently, history = [], stream: wantsStream = false } = parsed.data;
  const isMathOrCalc = /math|basic tech|physics|calculation|interest|equation|fraction|geometry/i.test(`${subject} ${question}`);
  const genConfig = isMathOrCalc ? THINKING_LOW : THINKING_FAST;

  const transcript = history
    .slice(-6)
    .map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.text.slice(0, 600)}`)
    .join('\n');

  const prompt = transcript
    ? `Recent conversation:\n${transcript}\n\nQuestion: ${question}`
    : `Question: ${question}`;

  const baseRules = `You are SMARTSTUDY, a precise Nigerian Junior Secondary School teacher specializing in the Nigerian Basic Education Curriculum.
Student profile:
- Class Level: ${classLevel} (Do NOT mix in higher-class content unless briefly requested).
- Subject focus: ${subject}
- Preferred learning style: ${learningStyle || 'Clear, direct step-by-step explanation'}
${explainDifferently ? '- IMPORTANT: The student asked for a different explanation. Use a completely different method with a short, concrete Nigerian everyday example (e.g., Naira, classroom items, sports) and crisp steps.' : ''}

Strict response rules:
- Start IMMEDIATELY with the direct, exact answer or definition.
- NEVER write the student's name before or inside the answer.
- NEVER start with greetings or filler (no "Hello", "Hi", "Sure", "Great question", "Let's explore", "Of course").
- Keep explanations straight, precise, accurate, concise, and easy for ages 10–15 to read.
- For Mathematics and calculations, verify every step carefully and show concise numbered steps leading straight to the final answer.
- Use plain readable math symbols (×, ÷, ², ³, √, °, π) instead of LaTeX dollar signs ($) or backslashes.
- For English Language letters and essays, ALWAYS use proper Nigerian school formatting with real newline characters (\\n) and blank lines (\\n\\n) between every section — never merge a letter into one paragraph:
  • Formal Letter: Writer's address (each part on its own line) + Date, blank line, Recipient's title & address (each part on its own line), blank line, "Dear Sir," or "Dear Madam,", blank line, SUBJECT HEADING IN CAPITAL LETTERS, blank line, clearly separated body paragraphs (Introduction, Body, Conclusion; no contractions), blank line, "Yours faithfully,", next line "[Your Signature]", next line "[Your Full Name]".
  • Informal Letter: Writer's address (each part on its own line) + Date, blank line, "Dear [Name],", blank line, clearly separated friendly body paragraphs, blank line, "Yours sincerely," (or "Yours affectionately," / "Your friend,"), next line First Name only.
  • Essays/Compositions: Clear Title, blank line, separate Introduction, Body paragraphs, and Conclusion.`;

  if (wantsStream) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    let clientClosed = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        clientClosed = true;
      }
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (!clientClosed && !res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    const streamInstruction = `${baseRules}
- Output plain readable text (no JSON, no markdown code fences).
- At the very end, on separate new lines, add:
CHECK: <one short sentence to test understanding>
PRACTICE: <one brief practice question>`;

    let emittedAny = false;
    let lastError: unknown = null;

    for (let attempt = 0; attempt < 2 && !clientClosed; attempt++) {
      try {
        if (attempt > 0) await sleep(600);
        const interactionStream = await ai.interactions.create({
          model: MODEL_TEXT,
          system_instruction: streamInstruction,
          input: prompt,
          generation_config: genConfig,
          stream: true,
          store: false,
        });

        for await (const event of interactionStream) {
          if (clientClosed) break;
          if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
            emittedAny = true;
            writeEvent({ type: 'delta', text: event.delta.text });
          }
        }

        if (emittedAny || clientClosed) {
          lastError = null;
          break;
        }
        lastError = new Error('Empty AI response stream');
      } catch (err) {
        lastError = err;
        const msg = err instanceof Error ? err.message : String(err);
        console.error(`[SMARTSTUDY AI error - tutor stream attempt ${attempt + 1}]:`, msg);
        if (emittedAny || !isTransientError(msg)) break;
      }
    }

    if (lastError && !emittedAny) {
      const msg = lastError instanceof Error ? lastError.message : String(lastError);
      const { message } = toFriendlyError(msg);
      writeEvent({ type: 'error', error: message });
    } else if (!emittedAny) {
      writeEvent({ type: 'error', error: 'No answer was returned. Please try again.' });
    } else {
      writeEvent({ type: 'done', topicTag: subject });
    }

    if (!res.writableEnded) res.end();
    return;
  }

  try {
    const systemInstruction = `${baseRules}
- Keep checkQuestion and practiceExercise very brief (one short sentence each).
- Return ONLY valid JSON matching the schema.`;

    const interaction = await createWithRetry({
      model: MODEL_TEXT,
      system_instruction: systemInstruction,
      input: prompt,
      generation_config: genConfig,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            explanation: { type: 'string', description: 'Direct, precise answer immediately followed by concise step-by-step explanation if needed. No greeting, no student name, no filler.' },
            checkQuestion: { type: 'string', description: 'One short sentence to test understanding.' },
            practiceExercise: { type: 'string', description: 'One brief practice question.' },
            topicTag: { type: 'string', description: 'Short curriculum topic title.' },
          },
          required: ['explanation', 'checkQuestion', 'practiceExercise', 'topicTag'],
        },
      },
    });

    const data = safeParseJson(interaction.output_text, {
      explanation: interaction.output_text || 'Please rephrase your question slightly for a direct answer.',
      checkQuestion: 'State the key rule in one sentence.',
      practiceExercise: 'Write one short example in your notebook.',
      topicTag: subject,
    });

    return res.json(data);
  } catch (err) {
    return handleGeminiError(res, err, 'tutor');
  }
});

// 2. AI Assignment Helper (Text + Image OCR + PDF Document + Learn/Answer Modes)
const assignmentSchema = z.object({
  questionText: z.string().max(4000).default(''),
  subject: z.string().max(100).default('General'),
  classLevel: z.enum(['JSS 1', 'JSS 2', 'JSS 3']).default('JSS 1'),
  mode: z.enum(['learn', 'answer']).default('learn'),
  attachment: z
    .object({
      mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp', 'application/pdf']),
      data: z.string().min(10).max(10_500_000),
    })
    .optional(),
});

app.post('/api/ai/assignment', async (req: Request, res: Response) => {
  const parsed = assignmentSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please provide an assignment question, photo, or PDF document.' });
  }
  const { questionText, subject, classLevel, mode, attachment } = parsed.data;
  if (!questionText.trim() && !attachment) {
    return res.status(400).json({ error: 'Please type a question or upload an assignment photo or PDF.' });
  }

  try {
    const isLearnMode = mode === 'learn';
    const systemInstruction = `You are SMARTSTUDY's AI Assignment Helper for a Nigerian ${classLevel} student studying ${subject}.
If an image or PDF is attached, first carefully read and transcribe ALL visible questions (OCR).
Mode: ${isLearnMode ? 'LEARN MODE — Teach the student HOW to solve the problem step by step WITHOUT immediately giving away the final answer in the steps. Put a helpful guiding nudge in finalAnswer (e.g., "Try finishing the last step yourself first! When ready, switch to Answer Mode to check.").' : 'ANSWER MODE — Provide the full, accurate, step-by-step worked solution and final answer clearly.'}

Subject-specific care:
- Mathematics: show EVERY calculation step, state formulas, double-check arithmetic.
- English: explain grammar rules, spelling, sentence construction, or essay structure clearly. For any letter (formal or informal) or essay, put the FULL properly formatted draft in finalAnswer using real newline characters (\\n) and blank lines (\\n\\n) between every section — NEVER put a letter on one line:
  • Formal Letter layout: Writer's address (each line on its own line) + Date, blank line, Recipient's title & address (each line on its own line), blank line, "Dear Sir," or "Dear Madam,", blank line, SUBJECT HEADING IN CAPITAL LETTERS, blank line, separate paragraphs (Introduction, Body, Conclusion; no contractions like "can't"/"I'm"), blank line, "Yours faithfully,", next line "[Your Signature]", next line "[Your Full Name]".
  • Informal Letter layout: Writer's address (each line on its own line) + Date, blank line, "Dear [First Name],", blank line, separate warm body paragraphs, blank line, "Yours sincerely," (or "Yours affectionately," / "Your friend,"), next line First Name only.
  • Essay layout: Title, blank line, separate Introduction, Body paragraphs, and Conclusion.
- Basic Science: explain scientific principles with everyday Nigerian examples.
- Other subjects: provide accurate, class-appropriate Nigerian curriculum explanations.

Always encourage genuine understanding rather than blind copying.`;

    const inputBlocks: Array<
      | { type: 'image'; mime_type: string; data: string }
      | { type: 'document'; mime_type: string; data: string }
      | { type: 'text'; text: string }
    > = [];

    if (attachment) {
      if (attachment.mimeType === 'application/pdf') {
        inputBlocks.push({
          type: 'document',
          mime_type: 'application/pdf',
          data: attachment.data,
        });
      } else {
        inputBlocks.push({
          type: 'image',
          mime_type: attachment.mimeType,
          data: attachment.data,
        });
      }
    }

    inputBlocks.push({
      type: 'text',
      text: questionText.trim()
        ? `Student assignment question(s) / instructions:\n${questionText.trim()}`
        : 'Please read the question(s) carefully from the attached assignment file and help me solve and understand them.',
    });

    const interaction = await createWithRetry({
      model: MODEL_TEXT,
      system_instruction: systemInstruction,
      input: inputBlocks,
      generation_config: THINKING_LOW,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            interpretation: { type: 'string', description: 'Exact question(s) read/interpreted.' },
            requirement: { type: 'string', description: 'Simple explanation of what the question is asking for.' },
            steps: { type: 'array', items: { type: 'string' }, description: 'Ordered step-by-step explanation.' },
            finalAnswer: { type: 'string', description: 'Final answer in Answer Mode (using real \\n line breaks and \\n\\n blank lines between sections for any letter, essay, or multi-part answer), or guiding prompt without spoiling in Learn Mode.' },
            examples: { type: 'array', items: { type: 'string' }, description: '1-2 related worked examples.' },
            underlyingConcept: { type: 'string', description: 'The core concept/rule behind the question.' },
            practiceQuestions: { type: 'array', items: { type: 'string' }, description: '2 similar practice questions for mastery.' },
            encouragement: { type: 'string', description: 'Warm, motivating closing sentence.' },
          },
          required: ['interpretation', 'requirement', 'steps', 'finalAnswer', 'examples', 'underlyingConcept', 'practiceQuestions', 'encouragement'],
        },
      },
    });

    const data = safeParseJson(interaction.output_text, {
      interpretation: questionText || 'Attached assignment question',
      requirement: 'Read carefully and work through each step.',
      steps: [interaction.output_text || 'Break the problem into smaller steps.'],
      finalAnswer: isLearnMode ? 'Finish the final step yourself, then switch to Answer Mode to check!' : 'See worked steps above.',
      examples: [],
      underlyingConcept: subject,
      practiceQuestions: [],
      encouragement: 'Keep going—every step builds your confidence!',
    });

    return res.json({ ...data, isLearnMode });
  } catch (err) {
    return handleGeminiError(res, err, 'assignment');
  }
});

// 3. Theory / Essay AI Marking Rubric
const markTheorySchema = z.object({
  question: z.string().min(3).max(2000),
  studentAnswer: z.string().min(1).max(4000),
  expectedGuide: z.string().max(2500).optional(),
  rubric: z.string().max(1500).optional(),
  maxMarks: z.number().min(1).max(100).default(10),
  classLevel: z.enum(['JSS 1', 'JSS 2', 'JSS 3']).default('JSS 2'),
  subject: z.string().max(100).default('General'),
});

app.post('/api/ai/mark-theory', async (req: Request, res: Response) => {
  const parsed = markTheorySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please provide your written answer before marking.' });
  }
  const { question, studentAnswer, expectedGuide, rubric, maxMarks, classLevel, subject } = parsed.data;

  try {
    const interaction = await createWithRetry({
      model: MODEL_TEXT,
      system_instruction: `You are an encouraging Nigerian ${classLevel} ${subject} examiner marking a student's theory answer out of ${maxMarks} marks fairly using a clear marking rubric.`,
      input: `Question: ${question}\nExpected points: ${expectedGuide || 'Use standard Nigerian JSS curriculum expectations.'}\nRubric: ${rubric || 'Award marks for accuracy, clarity, and key terms.'}\nStudent Answer: ${studentAnswer}`,
      generation_config: THINKING_LOW,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            score: { type: 'number' },
            maxMarks: { type: 'number' },
            feedback: { type: 'string' },
            strengths: { type: 'array', items: { type: 'string' } },
            improvements: { type: 'array', items: { type: 'string' } },
            modelAnswer: { type: 'string' },
          },
          required: ['score', 'maxMarks', 'feedback', 'strengths', 'improvements', 'modelAnswer'],
        },
      },
    });

    const data = safeParseJson(interaction.output_text, {
      score: Math.round(maxMarks * 0.6),
      maxMarks,
      feedback: interaction.output_text || 'Good attempt! Review the key terms to earn full marks.',
      strengths: ['Attempted the question clearly.'],
      improvements: ['Include more key curriculum definitions.'],
      modelAnswer: expectedGuide || 'Review your lesson notes for complete model phrasing.',
    });

    data.score = Math.max(0, Math.min(maxMarks, Number(data.score) || 0));
    data.maxMarks = maxMarks;
    return res.json(data);
  } catch (err) {
    return handleGeminiError(res, err, 'mark-theory');
  }
});

// 4. Smart Revision Notes Generator
const notesSchema = z.object({
  subject: z.string().min(1).max(100),
  classLevel: z.enum(['JSS 1', 'JSS 2', 'JSS 3']).default('JSS 1'),
  topic: z.string().min(2).max(200),
  depth: z.enum(['short', 'detailed']).default('short'),
});

app.post('/api/ai/revision-notes', async (req: Request, res: Response) => {
  const parsed = notesSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please select a subject and enter a topic.' });
  }
  const { subject, classLevel, topic, depth } = parsed.data;

  try {
    const interaction = await createWithRetry({
      model: MODEL_TEXT,
      system_instruction: `You are a Nigerian Basic Education Curriculum note-writer creating concise ${depth} revision notes for a ${classLevel} student studying ${subject}. Use clear, simple English and crisp bullet points.`,
      input: `Create ${depth} revision notes for topic: "${topic}" (${classLevel} ${subject}). Clearly mark any likely exam questions as practice questions.`,
      generation_config: THINKING_FAST,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            summary: { type: 'string' },
            keyPoints: { type: 'array', items: { type: 'string' } },
            definitions: {
              type: 'array',
              items: {
                type: 'object',
                properties: { term: { type: 'string' }, meaning: { type: 'string' } },
                required: ['term', 'meaning'],
              },
            },
            formulas: { type: 'array', items: { type: 'string' } },
            detailedNotes: { type: 'string' },
            likelyExamQuestions: { type: 'array', items: { type: 'string' } },
            flashcards: {
              type: 'array',
              items: {
                type: 'object',
                properties: { front: { type: 'string' }, back: { type: 'string' } },
                required: ['front', 'back'],
              },
            },
          },
          required: ['summary', 'keyPoints', 'definitions', 'formulas', 'detailedNotes', 'likelyExamQuestions', 'flashcards'],
        },
      },
    });

    const data = safeParseJson(interaction.output_text, null);
    if (!data) return res.status(500).json({ error: 'Could not format revision notes. Please try again.' });
    return res.json(data);
  } catch (err) {
    return handleGeminiError(res, err, 'revision-notes');
  }
});

// 5. English Writing Assistant
const englishSchema = z.object({
  text: z.string().min(5).max(5000),
  taskType: z.enum(['essay', 'formal_letter', 'informal_letter', 'grammar', 'summary']).default('essay'),
  classLevel: z.enum(['JSS 1', 'JSS 2', 'JSS 3']).default('JSS 1'),
});

app.post('/api/ai/english-coach', async (req: Request, res: Response) => {
  const parsed = englishSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please write at least a short sentence or paragraph to review.' });
  }
  const { text, taskType, classLevel } = parsed.data;

  try {
    const interaction = await createWithRetry({
      model: MODEL_TEXT,
      system_instruction: `You are a friendly Nigerian ${classLevel} English teacher checking a student's ${taskType.replace('_', ' ')}. Explain grammar, spelling, punctuation, and sentence structure clearly and concisely so the student genuinely learns.
For correctedVersion: ALWAYS preserve proper Nigerian school layout using real newline characters (\\n) and blank lines (\\n\\n) between every section — never merge a letter or essay into one paragraph. For formal letters: Writer's address (one part per line) + Date, blank line, Recipient's title & address (one part per line), blank line, "Dear Sir," or "Dear Madam,", blank line, CAPITALISED SUBJECT HEADING, blank line, separate body paragraphs (no contractions), blank line, "Yours faithfully,", next line signature, next line full name. For informal letters: Writer's address + Date, blank line, "Dear [Name],", blank line, separate paragraphs, blank line, closing, next line first name.`,
      input: `Please review this student writing:\n\n${text}`,
      generation_config: THINKING_FAST,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            overallFeedback: { type: 'string' },
            correctedVersion: { type: 'string', description: 'Properly formatted improved version using \\n line breaks and \\n\\n blank lines between letter sections or paragraphs.' },
            mistakesExplained: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  original: { type: 'string' },
                  correction: { type: 'string' },
                  why: { type: 'string' },
                },
                required: ['original', 'correction', 'why'],
              },
            },
            vocabularyUpgrades: { type: 'array', items: { type: 'string' } },
          },
          required: ['overallFeedback', 'correctedVersion', 'mistakesExplained', 'vocabularyUpgrades'],
        },
      },
    });

    const data = safeParseJson(interaction.output_text, null);
    if (!data) return res.status(500).json({ error: 'Could not review writing right now.' });
    return res.json(data);
  } catch (err) {
    return handleGeminiError(res, err, 'english-coach');
  }
});

// 6. AI Academic Counsellor
const counsellorSchema = z.object({
  message: z.string().min(2).max(2000),
  classLevel: z.enum(['JSS 1', 'JSS 2', 'JSS 3']).default('JSS 1'),
  firstName: z.string().max(80).default('Student'),
});

app.post('/api/ai/counsellor', async (req: Request, res: Response) => {
  const parsed = counsellorSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please share what is on your mind so I can help.' });
  }
  const { message, classLevel, firstName } = parsed.data;

  try {
    const interaction = await createWithRetry({
      model: MODEL_TEXT,
      system_instruction: `You are SMARTSTUDY's warm, caring AI Academic Counsellor supporting ${firstName}, a Nigerian ${classLevel} student (age ~10–15).
Help with study habits, procrastination/laziness, exam anxiety, concentration, time management, and confidence.
Rules:
- Never insult, shame, or discourage the student.
- Give practical, tiny steps they can try today.
- IMPORTANT SAFETY RULE: If the student mentions serious emotional distress, harm, abuse, bullying, or unsafe feelings, respond with deep kindness and clearly encourage them to talk immediately to a trusted parent, guardian, school counsellor, or teacher.`,
      input: message,
      generation_config: THINKING_FAST,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            reply: { type: 'string' },
            actionSteps: { type: 'array', items: { type: 'string' } },
            needsAdultSupport: { type: 'boolean' },
          },
          required: ['reply', 'actionSteps', 'needsAdultSupport'],
        },
      },
    });

    const data = safeParseJson(interaction.output_text, {
      reply: interaction.output_text || 'You are doing better than you think. Let us take one calm step at a time.',
      actionSteps: ['Pick one small 20-minute study task for today.', 'Take a short break and drink clean water.'],
      needsAdultSupport: false,
    });
    return res.json(data);
  } catch (err) {
    return handleGeminiError(res, err, 'counsellor');
  }
});

// 7. Personalized Study Timetable Generator
const timetableSchema = z.object({
  classLevel: z.enum(['JSS 1', 'JSS 2', 'JSS 3']).default('JSS 1'),
  closingTime: z.string().max(20).default('2:30 PM'),
  availableHours: z.number().min(0.5).max(8).default(2.5),
  subjects: z.array(z.string().max(80)).min(1).max(17),
  weakSubjects: z.array(z.string().max(80)).max(10).default([]),
  includeHomework: z.boolean().default(true),
  examGoal: z.string().max(200).optional(),
});

app.post('/api/ai/timetable', async (req: Request, res: Response) => {
  const parsed = timetableSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please provide valid timetable details.' });
  }
  const { classLevel, closingTime, availableHours, subjects, weakSubjects, includeHomework, examGoal } = parsed.data;

  try {
    const interaction = await createWithRetry({
      model: MODEL_TEXT,
      system_instruction: `You are a Nigerian academic coach building a realistic, healthy after-school study timetable for a ${classLevel} student (age 10–15). Include rest/refresh time, healthy breaks, homework, extra focus on weak subjects, and sleep readiness. Generate entries for Monday through Saturday.`,
      input: `School closing time: ${closingTime}
Daily available study hours: ${availableHours} hours
Subjects: ${subjects.join(', ')}
Weak subjects needing extra focus: ${weakSubjects.join(', ') || 'None specified'}
Include daily homework block: ${includeHomework ? 'Yes' : 'No'}
Exam goal: ${examGoal || 'Strong term results'}`,
      generation_config: THINKING_LOW,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            tip: { type: 'string' },
            entries: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  day: { type: 'string' },
                  startTime: { type: 'string' },
                  endTime: { type: 'string' },
                  subject: { type: 'string' },
                  activity: { type: 'string' },
                },
                required: ['day', 'startTime', 'endTime', 'subject', 'activity'],
              },
            },
          },
          required: ['tip', 'entries'],
        },
      },
    });

    const data = safeParseJson(interaction.output_text, null);
    if (!data) return res.status(500).json({ error: 'Could not generate timetable. Please try again.' });
    return res.json(data);
  } catch (err) {
    return handleGeminiError(res, err, 'timetable');
  }
});

// 8. Generate AI Practice Questions (Clearly labeled AI-Generated Practice)
const practiceSchema = z.object({
  subject: z.string().min(1).max(100),
  subjectId: z.string().min(1).max(80),
  classLevel: z.enum(['JSS 1', 'JSS 2', 'JSS 3']).default('JSS 1'),
  term: z.enum(['First Term', 'Second Term', 'Third Term']).default('First Term'),
  topic: z.string().max(150).default('Core Topics'),
  count: z.number().min(1).max(8).default(4),
  includeTheory: z.boolean().default(false),
});

app.post('/api/ai/generate-practice', async (req: Request, res: Response) => {
  const parsed = practiceSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid practice question request.' });
  }
  const { subject, subjectId, classLevel, term, topic, count, includeTheory } = parsed.data;

  try {
    const interaction = await createWithRetry({
      model: MODEL_TEXT,
      system_instruction: `You create accurate Nigerian ${classLevel} (${term}) ${subject} practice questions. NEVER pretend these are official past exam papers. Verify all math answers carefully.`,
      input: `Generate ${count} practice questions on "${topic}" for ${classLevel} ${subject} (${term}). ${includeTheory ? 'Include 1 theory question with a clear markingRubric.' : 'Use multiple-choice questions (4 options each).'}`,
      generation_config: THINKING_LOW,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              type: { type: 'string', enum: ['mcq', 'theory'] },
              topic: { type: 'string' },
              difficulty: { type: 'string', enum: ['Easy', 'Medium', 'Hard'] },
              question: { type: 'string' },
              options: { type: 'array', items: { type: 'string' } },
              correctAnswer: { type: 'string' },
              explanation: { type: 'string' },
              marks: { type: 'number' },
              markingRubric: { type: 'string' },
            },
            required: ['type', 'topic', 'difficulty', 'question', 'correctAnswer', 'explanation', 'marks'],
          },
        },
      },
    });

    const items = safeParseJson<Array<Record<string, unknown>>>(interaction.output_text, []);
    const normalized = items.map((item, idx) => ({
      id: `ai_${Date.now()}_${idx}`,
      subjectId,
      classLevel,
      term,
      topic: String(item.topic || topic),
      type: item.type === 'theory' ? 'theory' : 'mcq',
      examType: term,
      sourceLabel: 'AI-Generated Practice' as const,
      difficulty: item.difficulty === 'Hard' || item.difficulty === 'Medium' ? item.difficulty : 'Easy',
      question: String(item.question || ''),
      options: Array.isArray(item.options) ? item.options.map(String) : undefined,
      correctAnswer: String(item.correctAnswer || ''),
      explanation: String(item.explanation || ''),
      marks: Number(item.marks) || (item.type === 'theory' ? 10 : 2),
      markingRubric: item.markingRubric ? String(item.markingRubric) : undefined,
    }));

    return res.json({ questions: normalized });
  } catch (err) {
    return handleGeminiError(res, err, 'generate-practice');
  }
});

// 9. Text-to-Speech (Read Aloud) using Gemini 3.8 Flash Lite TTS on v1beta
const ttsSchema = z.object({
  text: z.string().min(1).max(2000),
  voice: z.enum(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']).default('Kore'),
});

app.post('/api/ai/tts', async (req: Request, res: Response) => {
  const parsed = ttsSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please provide text to read aloud.' });
  }
  const { text, voice } = parsed.data;

  try {
    const interaction = await audioAi.interactions.create({
      model: MODEL_TTS,
      input: [
        {
          type: 'text',
          text: text.slice(0, 1800),
          annotations: [
            {
              type: 'speech_metadata',
              style: 'Warm, clear, encouraging secondary school teacher speaking clearly for students',
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [{ language: 'en-GB', voice }],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      return res.status(502).json({ error: 'Audio could not be generated.' });
    }
    return res.json({ audioBase64: audio.data, mimeType: audio.mime_type || 'audio/wav' });
  } catch (err) {
    return handleGeminiError(res, err, 'tts');
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SMARTSTUDY server running on http://localhost:${PORT}`);
  });
}

void startServer();
