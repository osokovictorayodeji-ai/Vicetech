import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, Loader2, RefreshCw, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/curriculum';
import type { TutorMessage } from '../types';
import { ReadAloudButton, VoiceInputButton } from './VoiceControls';
import { AppIcon } from './VisualAssets';
import { FormattedText } from './FormattedText';

const STARTER_PROMPTS = [
  'Solve 3(x + 2) = 21',
  'Define photosynthesis',
  'Format of a formal letter',
  'Formula for simple interest',
  'Parts of a plant cell',
  'Calculate 3/5 as a percentage',
];

export function AiTutorView() {
  const { profile, selectedTopicPrompt, setSelectedTopicPrompt, notify, toggleMasteredTopic } = useApp();
  const [subject, setSubject] = useState('Mathematics');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lastTopicTag, setLastTopicTag] = useState<string | null>(null);
  const [errorMsgIds, setErrorMsgIds] = useState<Record<string, string>>({});
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Ask any ${profile.classLevel} question for a direct, precise answer and concise steps.`,
      timestamp: new Date().toISOString(),
    },
  ]);

  const endRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const parseStreamedReply = (raw: string) => {
    const checkMatch = raw.match(/(?:^|\n)\s*\*{0,2}CHECK:\*{0,2}\s*([\s\S]+?)(?=\n\s*\*{0,2}PRACTICE:\*{0,2}|$)/i);
    const practiceMatch = raw.match(/(?:^|\n)\s*\*{0,2}PRACTICE:\*{0,2}\s*([\s\S]+)$/i);
    let explanation = raw;
    const cutIndexes = [checkMatch?.index, practiceMatch?.index].filter((n): n is number => n !== undefined);
    if (cutIndexes.length > 0) {
      explanation = raw.slice(0, Math.min(...cutIndexes));
    }
    return {
      explanation: explanation.trim(),
      checkQuestion: checkMatch ? checkMatch[1].trim() : undefined,
      practiceExercise: practiceMatch ? practiceMatch[1].trim() : undefined,
    };
  };

  const copyAnswer = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      notify('Could not copy text.', 'error');
    }
  };

  const sendMessage = async (textToSend: string, explainDifferently = false) => {
    const clean = textToSend.trim().replace(/^Explain differently:\s*/i, '');
    if (!clean || loading) return;

    const priorHistory = messages
      .filter((m) => m.id !== 'welcome' && m.text.trim())
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    const userMsg: TutorMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: explainDifferently ? `Explain differently: ${clean}` : clean,
      timestamp: new Date().toISOString(),
    };
    const assistantId = `a_${Date.now() + 1}`;
    const placeholderMsg: TutorMessage = {
      id: assistantId,
      role: 'assistant',
      text: '',
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg, placeholderMsg]);
    setInput('');
    setLoading(true);
    setStreamingId(assistantId);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 35000);

    let rawBuffer = '';

    const processSseLine = (line: string) => {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) return;
      const jsonStr = trimmed.slice(5).trim();
      if (!jsonStr) return;

      let event: {
        type: 'delta' | 'done' | 'error';
        text?: string;
        topicTag?: string;
        error?: string;
      };
      try {
        event = JSON.parse(jsonStr);
      } catch {
        return;
      }

      if (event.type === 'error') {
        throw new Error(event.error || 'Could not generate a response.');
      }
      if (event.type === 'done') {
        setLastTopicTag(event.topicTag || subject);
      }
      if (event.type === 'delta' && event.text) {
        rawBuffer += event.text;
        const parsed = parseStreamedReply(rawBuffer);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  text: parsed.explanation,
                  checkQuestion: parsed.checkQuestion,
                  practiceExercise: parsed.practiceExercise,
                }
              : m
          )
        );
      }
    };

    try {
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          question: clean,
          classLevel: profile.classLevel,
          subject,
          learningStyle: profile.learningStyle,
          explainDifferently,
          history: priorHistory,
          stream: true,
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok) {
        const errData = contentType.includes('application/json') ? await res.json() : null;
        throw new Error(errData?.error || 'Could not reach AI tutor.');
      }

      if (contentType.includes('text/event-stream') && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let sseBuffer = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          sseBuffer += decoder.decode(value, { stream: true });

          const lines = sseBuffer.split('\n');
          sseBuffer = lines.pop() ?? '';

          for (const line of lines) {
            processSseLine(line);
          }
        }
        if (sseBuffer.trim()) {
          processSseLine(sseBuffer);
        }
        if (!rawBuffer.trim()) {
          throw new Error('No answer was returned. Please tap Retry.');
        }
      } else {
        // Fallback if server returns JSON
        const data = await res.json();
        if (!data?.explanation) {
          throw new Error('No answer was returned. Please tap Retry.');
        }
        rawBuffer = data.explanation;
        setLastTopicTag(data.topicTag || subject);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  text: data.explanation,
                  checkQuestion: data.checkQuestion,
                  practiceExercise: data.practiceExercise,
                }
              : m
          )
        );
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError' && !timedOut) return;
      const msg = timedOut
        ? 'The AI teacher took too long to respond. Please tap Retry.'
        : err instanceof Error
          ? err.message
          : 'Something went wrong.';
      notify(msg, 'error');
      setErrorMsgIds((prev) => ({ ...prev, [assistantId]: clean }));
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                text: rawBuffer ? parseStreamedReply(rawBuffer).explanation : msg,
              }
            : m
        )
      );
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
      setStreamingId(null);
    }
  };

  useEffect(() => {
    if (selectedTopicPrompt) {
      const prompt = selectedTopicPrompt;
      setSelectedTopicPrompt(null);
      void sendMessage(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTopicPrompt]);

  const lastUserQuestion = [...messages].reverse().find((m) => m.role === 'user')?.text || '';

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B2545]">Direct AI Tutor</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Straight, precise answers for {profile.classLevel}. Type or speak a question.
          </p>
        </div>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="min-h-[44px] px-4 rounded-2xl border border-slate-300 bg-white text-sm font-semibold text-[#0B2545] focus:outline-none focus:ring-2 focus:ring-[#0B57D0]"
        >
          {SUBJECTS.map((s) => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
        </select>
      </div>

      {/* Scrollable Android-style starter chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {STARTER_PROMPTS.map((prompt) => (
          <button
            type="button"
            key={prompt}
            onClick={() => void sendMessage(prompt)}
            className="min-h-[38px] px-3.5 rounded-full bg-white border border-slate-200/90 text-xs font-semibold text-slate-700 hover:bg-[#E8F0FE] hover:border-[#BFD8FC] hover:text-[#0B3B8C] transition-all whitespace-nowrap shrink-0 cursor-pointer m3-touch active:scale-95"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Android Conversation Surface */}
      <div className="bg-white border border-slate-200/80 rounded-[28px] shadow-xs flex flex-col h-[calc(100vh-285px)] min-h-[420px] max-h-[640px] overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[90%] sm:max-w-[78%] rounded-3xl px-4 py-3.5 space-y-2.5 ${
                  m.role === 'user'
                    ? 'bg-[#0B57D0] text-white rounded-br-lg'
                    : 'bg-[#F3F6FB] border border-slate-200/70 text-[#0B2545] rounded-bl-lg'
                }`}
              >
                {m.role === 'assistant' && (
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0B57D0]">
                      <AppIcon size="xs" />
                      <span>Direct Answer</span>
                    </div>
                    {m.id !== 'welcome' && m.text && streamingId !== m.id && (
                      <button
                        type="button"
                        onClick={() => void copyAnswer(m.id, m.text)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#0B57D0] cursor-pointer"
                        aria-label="Copy answer"
                      >
                        {copiedId === m.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedId === m.id ? 'Copied' : 'Copy'}
                      </button>
                    )}
                  </div>
                )}

                {m.text ? (
                  m.role === 'assistant' ? (
                    <FormattedText
                      text={m.text}
                      showLetterCopy={false}
                      trailing={
                        streamingId === m.id ? (
                          <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-[#0B57D0] animate-pulse rounded-xs" />
                        ) : undefined
                      }
                    />
                  ) : (
                    <p className="text-sm leading-relaxed whitespace-pre-line">{m.text}</p>
                  )
                ) : streamingId === m.id ? (
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0B57D0]" />
                    <span>Answering...</span>
                  </div>
                ) : null}

                {m.checkQuestion && (
                  <div className="p-3 rounded-2xl bg-white border border-slate-200/80 text-xs sm:text-sm">
                    <span className="font-bold text-[#0B3B8C]">Check: </span>
                    {m.checkQuestion}
                  </div>
                )}

                {m.practiceExercise && (
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-xs sm:text-sm">
                    <span className="font-bold text-[#15803D]">Practice: </span>
                    {m.practiceExercise}
                  </div>
                )}

                {m.role === 'assistant' && m.id !== 'welcome' && m.text && streamingId !== m.id && (
                  errorMsgIds[m.id] ? (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          const retryPrompt = errorMsgIds[m.id];
                          setErrorMsgIds((prev) => {
                            const next = { ...prev };
                            delete next[m.id];
                            return next;
                          });
                          void sendMessage(retryPrompt);
                        }}
                        className="min-h-[34px] inline-flex items-center gap-1.5 px-3 rounded-full border border-[#0B57D0]/30 bg-white text-xs font-semibold text-[#0B57D0] hover:bg-[#E8F0FE] cursor-pointer m3-touch active:scale-95"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Retry
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <ReadAloudButton text={m.text} label="Read" />
                      {lastUserQuestion && (
                        <button
                          type="button"
                          onClick={() => void sendMessage(lastUserQuestion, true)}
                          className="min-h-[34px] inline-flex items-center gap-1.5 px-3 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-orange-50 hover:text-[#C2410C] cursor-pointer m3-touch active:scale-95"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Other method
                        </button>
                      )}
                      {lastTopicTag && (
                        <button
                          type="button"
                          onClick={() => toggleMasteredTopic(`tutor-${lastTopicTag.toLowerCase().replace(/\s+/g, '-')}`)}
                          className="min-h-[34px] inline-flex items-center gap-1.5 px-3 rounded-full border border-emerald-200 bg-white text-xs font-semibold text-[#15803D] hover:bg-emerald-50 cursor-pointer m3-touch active:scale-95"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Mastered
                        </button>
                      )}
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="p-3 border-t border-slate-200/80 bg-[#F8FAFD] flex items-center gap-2"
        >
          <VoiceInputButton onTranscript={(spoken) => setInput((prev) => (prev ? `${prev} ${spoken}` : spoken))} />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask a ${subject} question...`}
            className="flex-1 min-h-[44px] px-4 rounded-full border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0B57D0]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="min-h-[44px] min-w-[44px] px-4 rounded-full bg-[#0B57D0] text-white text-sm font-semibold hover:bg-[#0842A0] disabled:opacity-50 inline-flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer m3-touch"
            aria-label="Send question"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
