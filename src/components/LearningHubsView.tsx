import { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Plus,
  Printer,
  RotateCw,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { FormattedText } from './FormattedText';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/curriculum';
import { COMPREHENSION_PASSAGES, DAILY_WORDS, ORAL_ENGLISH_PAIRS, SPELLING_LIST } from '../data/englishData';
import { BRAIN_TEASERS, GENERAL_KNOWLEDGE_QUIZ, MEMORY_PAIRS, SCRAMBLE_WORDS } from '../data/gamesData';
import { LIBRARY_RESOURCES } from '../data/libraryData';
import { MATHS_DAILY_CHALLENGES, MATHS_FORMULAS } from '../data/mathsData';
import type { ClassLevel } from '../types';
import { ReadAloudButton } from './VoiceControls';

// ==================== 1. MATHEMATICS MASTER CENTRE ====================
export function MathsCentreView() {
  const { profile } = useApp();
  const [levelFilter, setLevelFilter] = useState<'All' | ClassLevel>('All');
  const [ratioA, setRatioA] = useState(2);
  const [ratioB, setRatioB] = useState(3);
  const [totalShare, setTotalShare] = useState(1500);
  const [revealed, setRevealed] = useState<string[]>([]);

  const formulas = MATHS_FORMULAS.filter((f) => levelFilter === 'All' || f.level === levelFilter);
  const shareA = Math.round((ratioA / (ratioA + ratioB)) * totalShare);
  const shareB = totalShare - shareA;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Mathematics Master Centre</h1>
        <p className="text-sm text-slate-600 mt-1">
          Interactive ratio explorer, JSS 1–3 formula library, and step-by-step daily challenges.
        </p>
      </div>

      {/* Interactive Ratio Sandbox */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Interactive Ratio Sharing Explorer</h2>
          <p className="text-xs text-slate-500 mt-0.5">Slide the values to see how sharing Naira in a ratio works in real time.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 tabular-nums">First Part: {ratioA}</label>
            <input type="range" min={1} max={9} value={ratioA} onChange={(e) => setRatioA(Number(e.target.value))} className="w-full accent-[#0F3A73]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 tabular-nums">Second Part: {ratioB}</label>
            <input type="range" min={1} max={9} value={ratioB} onChange={(e) => setRatioB(Number(e.target.value))} className="w-full accent-[#EA580C]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 tabular-nums">Total Amount: ₦{totalShare.toLocaleString()}</label>
            <input type="range" min={500} max={10000} step={500} value={totalShare} onChange={(e) => setTotalShare(Number(e.target.value))} className="w-full accent-[#0284C7]" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-9 rounded-lg overflow-hidden flex text-xs font-bold text-white">
            <div style={{ width: `${(ratioA / (ratioA + ratioB)) * 100}%` }} className="bg-[#0F3A73] flex items-center justify-center tabular-nums">
              ₦{shareA.toLocaleString()}
            </div>
            <div style={{ width: `${(ratioB / (ratioA + ratioB)) * 100}%` }} className="bg-[#EA580C] flex items-center justify-center tabular-nums">
              ₦{shareB.toLocaleString()}
            </div>
          </div>
          <p className="text-xs font-mono text-slate-600 tabular-nums">
            Total parts = {ratioA} + {ratioB} = {ratioA + ratioB} · First share = ({ratioA}/{ratioA + ratioB}) × ₦{totalShare.toLocaleString()} = ₦{shareA.toLocaleString()}
          </p>
        </div>
      </section>

      {/* Daily Maths Challenges */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#0B2545]">Daily Mathematics Challenges</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MATHS_DAILY_CHALLENGES.map((ch) => {
            const show = revealed.includes(ch.id);
            return (
              <div key={ch.id} className={`bg-white border rounded-xl p-5 space-y-3 ${ch.level === profile.classLevel ? 'border-sky-300' : 'border-slate-200'}`}>
                <p className="text-xs font-semibold text-[#0284C7]">{ch.level} Challenge</p>
                <p className="text-sm font-semibold text-[#0B2545]">{ch.question}</p>
                <p className="text-xs text-slate-500">Hint: {ch.hint}</p>
                <button
                  onClick={() => setRevealed((p) => (show ? p.filter((x) => x !== ch.id) : [...p, ch.id]))}
                  className="text-xs font-semibold text-[#0F3A73] hover:underline cursor-pointer"
                >
                  {show ? 'Hide solution' : 'Show step-by-step solution'}
                </button>
                {show && (
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs space-y-1">
                    {ch.steps.map((st, i) => <p key={i}>• {st}</p>)}
                    <p className="font-bold text-[#15803D] pt-1">Answer: {ch.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Formula Library */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Formula Library</h2>
          <div className="inline-flex gap-1 p-1 bg-slate-100 rounded-lg">
            {(['All', 'JSS 1', 'JSS 2', 'JSS 3'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${levelFilter === lvl ? 'bg-white text-[#0F3A73] shadow-sm' : 'text-slate-600'}`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {formulas.map((f, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
              <p className="text-xs text-slate-500">{f.level} · {f.topic}</p>
              <p className="text-sm font-bold text-[#0B2545]">{f.name}</p>
              <p className="font-mono text-sm font-bold text-[#0F3A73] bg-[#EBF2FC] px-3 py-2 rounded-lg">{f.formula}</p>
              <p className="text-xs text-slate-600">{f.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ==================== 2. ENGLISH LANGUAGE IMPROVEMENT CENTRE ====================
export function EnglishCentreView() {
  const { profile, notify } = useApp();
  const [tab, setTab] = useState<'words' | 'coach' | 'spelling' | 'oral'>('words');
  const [writing, setWriting] = useState('');
  const [taskType, setTaskType] = useState<'essay' | 'formal_letter' | 'informal_letter' | 'grammar' | 'summary'>('essay');
  const [loading, setLoading] = useState(false);
  const [coachResult, setCoachResult] = useState<{
    overallFeedback: string;
    correctedVersion: string;
    mistakesExplained: Array<{ original: string; correction: string; why: string }>;
    vocabularyUpgrades: string[];
  } | null>(null);

  const [spellIdx, setSpellIdx] = useState(0);
  const [spellInput, setSpellInput] = useState('');
  const [spellMsg, setSpellMsg] = useState('');

  const handleCoach = async () => {
    if (writing.trim().length < 5) {
      notify('Write a sentence or short paragraph first.', 'error');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/ai/english-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: writing, taskType, classLevel: profile.classLevel }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not review writing.');
      setCoachResult(data);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Review failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const currentSpell = SPELLING_LIST[spellIdx % SPELLING_LIST.length];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">English Improvement Centre</h1>
          <p className="text-sm text-slate-600 mt-1">Daily vocabulary, spelling, oral pronunciation, comprehension, and AI writing feedback.</p>
        </div>
        <div className="inline-flex gap-1 p-1 bg-slate-100 rounded-lg self-start flex-wrap">
          {[
            { id: 'words' as const, label: '5 Daily Words' },
            { id: 'coach' as const, label: 'Writing Coach' },
            { id: 'spelling' as const, label: 'Spelling & Reading' },
            { id: 'oral' as const, label: 'Oral English' },
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${tab === t.id ? 'bg-white text-[#0F3A73] shadow-sm' : 'text-slate-600'}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'words' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DAILY_WORDS.map((w) => (
            <div key={w.word} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <p className="text-xs text-[#0284C7] font-semibold">{w.partOfSpeech} · /{w.pronunciation}/</p>
                <h3 className="font-display text-xl font-bold text-[#0B2545]">{w.word}</h3>
                <p className="text-sm text-slate-700">{w.meaning}</p>
                <p className="text-xs italic text-slate-600 bg-slate-50 p-2.5 rounded-lg">“{w.example}”</p>
                <p className="text-xs text-slate-500"><strong>Similar:</strong> {w.synonyms.join(', ')} · <strong>Opposite:</strong> {w.antonyms.join(', ')}</p>
              </div>
              <ReadAloudButton text={`${w.word}. ${w.meaning}. Example: ${w.example}`} label="Hear word" className="self-start" />
            </div>
          ))}
        </div>
      )}

      {tab === 'coach' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <select value={taskType} onChange={(e) => setTaskType(e.target.value as typeof taskType)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
              <option value="essay">Essay Writing</option>
              <option value="formal_letter">Formal Letter</option>
              <option value="informal_letter">Informal Letter</option>
              <option value="grammar">Grammar & Sentences</option>
              <option value="summary">Summary Practice</option>
            </select>
            <textarea
              rows={8}
              value={writing}
              onChange={(e) => setWriting(e.target.value)}
              placeholder="Write your essay paragraph, letter, or sentence here to receive gentle grammar, spelling, and vocabulary improvements..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button onClick={() => void handleCoach()} disabled={loading} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] disabled:opacity-50 cursor-pointer">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Review My Writing
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            {!coachResult ? (
              <p className="text-sm text-slate-500">Your grammar corrections, explanations, and stronger vocabulary suggestions will appear here.</p>
            ) : (
              <>
                <p className="text-sm font-medium text-[#0B2545]">{coachResult.overallFeedback}</p>
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="text-xs font-bold text-[#15803D] mb-2">Improved Version</p>
                  <FormattedText text={coachResult.correctedVersion} />
                </div>
                {coachResult.mistakesExplained.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-600">What We Improved</p>
                    {coachResult.mistakesExplained.map((m, i) => (
                      <div key={i} className="text-xs p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                        <span className="line-through text-red-600">{m.original}</span> → <strong className="text-[#15803D]">{m.correction}</strong>
                        <p className="text-slate-600 mt-0.5">{m.why}</p>
                      </div>
                    ))}
                  </div>
                )}
                {coachResult.vocabularyUpgrades.length > 0 && (
                  <p className="text-xs text-slate-600"><strong>Vocabulary upgrades:</strong> {coachResult.vocabularyUpgrades.join(' · ')}</p>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {tab === 'spelling' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0B2545]">Spelling Practice</h2>
            <p className="text-xs text-slate-500">Listen to the word and hint, then type the correct spelling.</p>
            <ReadAloudButton text={`${currentSpell.word}. ${currentSpell.hint}`} label="Hear spelling word" />
            <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg">Hint: {currentSpell.hint}</p>
            <div className="flex gap-2">
              <input value={spellInput} onChange={(e) => setSpellInput(e.target.value)} placeholder="Type spelling..." className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              <button
                onClick={() => {
                  const ok = spellInput.trim().toLowerCase() === currentSpell.word.toLowerCase();
                  setSpellMsg(ok ? 'Correct spelling!' : `Close! Correct spelling: ${currentSpell.word}`);
                }}
                className="px-4 py-2 rounded-lg bg-[#0F3A73] text-white text-xs font-semibold cursor-pointer"
              >
                Check
              </button>
              <button
                onClick={() => {
                  setSpellIdx((i) => i + 1);
                  setSpellInput('');
                  setSpellMsg('');
                }}
                className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold cursor-pointer"
              >
                Next
              </button>
            </div>
            {spellMsg && <p className="text-xs font-semibold text-[#0F3A73]">{spellMsg}</p>}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#0B2545]">{COMPREHENSION_PASSAGES[0].title}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{COMPREHENSION_PASSAGES[0].passage}</p>
            <ReadAloudButton text={COMPREHENSION_PASSAGES[0].passage} label="Read passage aloud" />
            <div className="pt-2 space-y-2 border-t border-slate-100 text-xs">
              {COMPREHENSION_PASSAGES[0].questions.map((item, i) => (
                <div key={i}>
                  <p className="font-bold text-[#0B2545]">Q{i + 1}: {item.q}</p>
                  <p className="text-[#15803D] mt-0.5">Sample answer: {item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'oral' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ORAL_ENGLISH_PAIRS.map((item) => (
            <div key={item.pair} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <p className="text-xs font-semibold text-[#0284C7]">{item.focus}</p>
              <h3 className="font-display text-lg font-bold text-[#0B2545]">{item.pair}</h3>
              <p className="text-xs sm:text-sm text-slate-600">{item.tip}</p>
              <ReadAloudButton text={`Listen carefully: ${item.pair.replace('/', ' versus ')}. ${item.tip}`} label="Listen & repeat" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ==================== 3. SMART REVISION NOTES GENERATOR ====================
export function RevisionNotesView() {
  const { profile, notes, saveNote, deleteNote, saveFlashcard, notify } = useApp();
  const [subjectId, setSubjectId] = useState('basic-science');
  const [topic, setTopic] = useState('');
  const [depth, setDepth] = useState<'short' | 'detailed'>('short');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState<{
    summary: string;
    keyPoints: string[];
    definitions: Array<{ term: string; meaning: string }>;
    formulas: string[];
    detailedNotes: string;
    likelyExamQuestions: string[];
    flashcards: Array<{ front: string; back: string }>;
  } | null>(null);

  const handleGenerate = async () => {
    const sub = SUBJECTS.find((s) => s.id === subjectId);
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ai/revision-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: sub?.name || subjectId, classLevel: profile.classLevel, topic, depth }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate notes.');
      setGenerated(data);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Generation failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!generated) return;
    const text = `${generated.summary}\n\nKey Points:\n${generated.keyPoints.map((p) => `- ${p}`).join('\n')}\n\n${generated.detailedNotes}`;
    await saveNote({
      subjectId,
      classLevel: profile.classLevel,
      topicTitle: topic,
      mode: depth,
      content: text,
    });
  };

  const handleCreateFlashcards = async () => {
    if (!generated?.flashcards?.length) return;
    for (const c of generated.flashcards.slice(0, 5)) {
      await saveFlashcard({
        subjectId,
        classLevel: profile.classLevel,
        topicTitle: topic,
        front: c.front,
        back: c.back,
        explanation: generated.summary.slice(0, 300),
        intervalDays: 0,
        easeFactor: 2.5,
        repetitions: 0,
        nextReviewDate: new Date().toISOString().slice(0, 10),
      });
    }
    notify(`Added ${Math.min(5, generated.flashcards.length)} flashcard(s) to your deck!`, 'success');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Smart Revision Notes</h1>
        <p className="text-sm text-slate-600 mt-1">Generate concise or detailed {profile.classLevel} notes, save them, print to PDF, or turn them into flashcards.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap gap-3 items-center no-print">
        <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
          {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic name..." className="flex-1 min-w-[180px] px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
        <select value={depth} onChange={(e) => setDepth(e.target.value as 'short' | 'detailed')} className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
          <option value="short">Short Notes</option>
          <option value="detailed">Detailed Notes</option>
        </select>
        <button onClick={() => void handleGenerate()} disabled={loading} className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] disabled:opacity-50 cursor-pointer">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          Generate Notes
        </button>
      </div>

      {generated && (
        <article className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h2 className="font-display text-xl font-bold text-[#0B2545]">{topic} · {profile.classLevel}</h2>
            <div className="flex flex-wrap gap-2 no-print">
              <ReadAloudButton text={`${generated.summary}. ${generated.keyPoints.join('. ')}`} label="Listen" />
              <button onClick={() => void handleSave()} className="px-3 py-1.5 rounded-lg bg-[#15803D] text-white text-xs font-semibold cursor-pointer">Save Note</button>
              <button onClick={() => void handleCreateFlashcards()} className="px-3 py-1.5 rounded-lg border border-sky-200 bg-sky-50 text-[#0F3A73] text-xs font-semibold cursor-pointer">Add Flashcards</button>
              <button onClick={() => window.print()} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold cursor-pointer">
                <Printer className="w-3.5 h-3.5" /> Print / PDF
              </button>
            </div>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{generated.summary}</p>
          <div>
            <h3 className="text-xs font-bold text-[#0F3A73] mb-2">Key Points</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              {generated.keyPoints.map((kp, i) => <li key={i}>{kp}</li>)}
            </ul>
          </div>
          {generated.definitions.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {generated.definitions.map((d, i) => (
                <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                  <strong className="text-[#0B2545]">{d.term}:</strong> {d.meaning}
                </div>
              ))}
            </div>
          )}
          <p className="text-sm text-slate-700 whitespace-pre-line">{generated.detailedNotes}</p>
          {generated.likelyExamQuestions.length > 0 && (
            <div className="p-4 rounded-xl bg-sky-50 border border-sky-200">
              <h3 className="text-xs font-bold text-[#0F3A73] mb-1.5">Practice Revision Questions (AI-Generated)</h3>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                {generated.likelyExamQuestions.map((q, i) => <li key={i}>• {q}</li>)}
              </ul>
            </div>
          )}
        </article>
      )}

      {notes.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 no-print">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Saved Notes ({notes.length})</h2>
          <div className="divide-y divide-slate-100">
            {notes.map((n) => (
              <div key={n.id} className="py-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">{n.classLevel} · {n.createdAt.slice(0, 10)}</p>
                  <p className="text-sm font-bold text-[#0B2545]">{n.topicTitle}</p>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{n.content}</p>
                </div>
                <button onClick={() => void deleteNote(n.id)} className="text-slate-400 hover:text-red-600 p-1 cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== 4. SPACED-REPETITION FLASHCARDS ====================
export function FlashcardsView() {
  const { profile, flashcards, saveFlashcard, reviewFlashcard, deleteFlashcard, notify } = useApp();
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [subjectId, setSubjectId] = useState('mathematics');
  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);

  const activeDeck = flashcards;
  const current = activeDeck.length > 0 ? activeDeck[idx % activeDeck.length] : null;

  const handleCreate = async () => {
    if (!front.trim() || !back.trim()) return;
    await saveFlashcard({
      subjectId,
      classLevel: profile.classLevel,
      topicTitle: 'Personal Card',
      front: front.trim(),
      back: back.trim(),
      intervalDays: 0,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: new Date().toISOString().slice(0, 10),
    });
    setFront('');
    setBack('');
    notify('Flashcard added!', 'success');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Spaced-Repetition Flashcards</h1>
        <p className="text-sm text-slate-600 mt-1">Cards you find hard appear sooner; cards you know well space out automatically.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 text-center">
          {!current ? (
            <div className="py-12">
              <p className="text-sm font-semibold text-[#0B2545]">Your deck is empty.</p>
              <p className="text-xs text-slate-500 mt-1">Create a card on the right or generate flashcards from Revision Notes.</p>
            </div>
          ) : (
            <>
              <p className="text-xs text-slate-500">
                Card {(idx % activeDeck.length) + 1} of {activeDeck.length} · Next review: {current.nextReviewDate}
              </p>
              <button
                onClick={() => setFlipped((f) => !f)}
                className="w-full min-h-[210px] rounded-2xl border-2 border-sky-200 bg-[#F7F9FC] hover:bg-sky-50/50 transition-colors p-8 flex flex-col items-center justify-center gap-3 cursor-pointer"
              >
                <p className="text-xs font-semibold text-[#0284C7]">{flipped ? 'Answer' : 'Question · Tap to reveal'}</p>
                <p className="font-display text-xl font-bold text-[#0B2545]">{flipped ? current.back : current.front}</p>
                <RotateCw className="w-4 h-4 text-slate-400 mt-2" />
              </button>

              {flipped && (
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { key: 'again' as const, label: 'Again', sub: 'Today', cls: 'bg-red-50 text-red-700 border-red-200' },
                    { key: 'hard' as const, label: 'Hard', sub: 'Soon', cls: 'bg-orange-50 text-[#C2410C] border-orange-200' },
                    { key: 'good' as const, label: 'Good', sub: 'Later', cls: 'bg-sky-50 text-[#0F3A73] border-sky-200' },
                    { key: 'easy' as const, label: 'Easy', sub: 'Much later', cls: 'bg-emerald-50 text-[#15803D] border-emerald-200' },
                  ].map((btn) => (
                    <button
                      key={btn.key}
                      onClick={() => {
                        void reviewFlashcard(current, btn.key);
                        setFlipped(false);
                        setIdx((i) => i + 1);
                      }}
                      className={`py-2.5 rounded-lg border text-xs font-semibold cursor-pointer ${btn.cls}`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex justify-end">
                <button onClick={() => void deleteFlashcard(current.id)} className="text-xs text-slate-400 hover:text-red-600 cursor-pointer">
                  Delete card
                </button>
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#0B2545]">Add New Flashcard</h2>
          <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
            {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <input value={front} onChange={(e) => setFront(e.target.value)} placeholder="Front: Question or term" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          <textarea rows={3} value={back} onChange={(e) => setBack(e.target.value)} placeholder="Back: Answer & brief explanation" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          <button onClick={() => void handleCreate()} className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] cursor-pointer">
            <Plus className="w-4 h-4" /> Save Flashcard
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== 5. DIGITAL STUDY LIBRARY ====================
export function StudyLibraryView() {
  const { bookmarkedResourceIds, toggleBookmark } = useApp();
  const [cat, setCat] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>(null);

  const items = LIBRARY_RESOURCES.filter((r) => cat === 'All' || r.category === cat);
  const openItem = LIBRARY_RESOURCES.find((r) => r.id === openId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Study Library</h1>
          <p className="text-sm text-slate-600 mt-1">Revision guides, reading passages, general knowledge, and recommended JSS literature.</p>
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm">
          <option value="All">All Materials</option>
          <option value="Teacher Guide PDF">Teacher’s Guides (PDF)</option>
          <option value="Study Guide">Study Guides</option>
          <option value="Revision Material">Revision Materials</option>
          <option value="Reading Passage">Reading Passages</option>
          <option value="Recommended Book">Recommended Books</option>
          <option value="General Knowledge">General Knowledge</option>
        </select>
      </div>

      {openItem && (
        <div className="bg-white border border-sky-300 rounded-2xl p-6 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-[#0284C7] font-semibold">
                {openItem.category} · {openItem.classLevel} · {openItem.readMinutes} min read
                {openItem.fileLabel ? ` · ${openItem.fileLabel}` : ''}
              </p>
              <h2 className="font-display text-xl font-bold text-[#0B2545] mt-1">{openItem.title}</h2>
            </div>
            <button onClick={() => setOpenId(null)} className="text-xs font-semibold text-slate-500 hover:text-[#0B2545] cursor-pointer">Close</button>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{openItem.content}</p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <ReadAloudButton text={openItem.content} label="Read aloud" />
            {openItem.pdfUrl && (
              <>
                <a
                  href={openItem.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#0F3A73] text-white text-xs font-semibold hover:bg-[#0B2545] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open PDF
                </a>
                <a
                  href={openItem.pdfUrl}
                  download
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white text-[#0B2545] text-xs font-semibold hover:bg-slate-50 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </a>
              </>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((r) => {
          const saved = bookmarkedResourceIds.includes(r.id);
          return (
            <div key={r.id} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs text-slate-500 mb-1 flex items-center gap-1.5">
                  {r.pdfUrl && <FileText className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />}
                  <span>
                    {r.category} · {r.classLevel}
                  </span>
                </p>
                <h3 className="font-display text-base font-bold text-[#0B2545]">{r.title}</h3>
                {r.fileLabel && <p className="text-xs font-medium text-[#0284C7] mt-1">{r.fileLabel}</p>}
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5">{r.summary}</p>
              </div>
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                {r.pdfUrl && (
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={r.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#0F3A73] text-white text-xs font-semibold hover:bg-[#0B2545] transition-colors flex-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open PDF
                    </a>
                    <a
                      href={r.pdfUrl}
                      download
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-[#0B2545] text-xs font-semibold hover:bg-slate-50 transition-colors flex-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </a>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <button onClick={() => setOpenId(r.id)} className="text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer">
                    {r.pdfUrl ? 'Read overview' : 'Read material'}
                  </button>
                  <button onClick={() => toggleBookmark(r.id)} className={`inline-flex items-center gap-1 text-xs font-semibold cursor-pointer ${saved ? 'text-[#EA580C]' : 'text-slate-500'}`}>
                    <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                    {saved ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==================== 6. EDUCATIONAL GAMES ====================
export function GamesView() {
  const { profile, addStudyRecord, notify } = useApp();
  const [game, setGame] = useState<'scramble' | 'gk' | 'memory' | 'teasers'>('scramble');

  // Word Scramble
  const [wIdx, setWIdx] = useState(0);
  const [wGuess, setWGuess] = useState('');
  const [wMsg, setWMsg] = useState('');
  const currWord = SCRAMBLE_WORDS[wIdx % SCRAMBLE_WORDS.length];

  // General Knowledge
  const [gkIdx, setGkIdx] = useState(0);
  const [gkScore, setGkScore] = useState(0);
  const [gkDone, setGkDone] = useState(false);

  // Memory Match
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  // Brain Teasers
  const [openTeasers, setOpenTeasers] = useState<number[]>([]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Fun Learning & Games</h1>
          <p className="text-sm text-slate-600 mt-1">Earn points and keep your mind sharp with positive, age-appropriate challenges.</p>
        </div>
        <div className="inline-flex gap-1 p-1 bg-slate-100 rounded-lg flex-wrap">
          {[
            { id: 'scramble' as const, label: 'Word Builder' },
            { id: 'gk' as const, label: 'Nigeria & World GK' },
            { id: 'memory' as const, label: 'Memory Match' },
            { id: 'teasers' as const, label: 'Brain Teasers' },
          ].map((g) => (
            <button key={g.id} onClick={() => setGame(g.id)} className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${game === g.id ? 'bg-white text-[#0F3A73] shadow-sm' : 'text-slate-600'}`}>
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {game === 'scramble' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-xl space-y-4">
          <p className="text-xs font-semibold text-[#0284C7]">Unscramble the school word</p>
          <p className="font-mono text-3xl font-bold tracking-widest text-[#0B2545]">{currWord.scrambled}</p>
          <p className="text-xs text-slate-500">Hint: {currWord.hint}</p>
          <div className="flex gap-2">
            <input value={wGuess} onChange={(e) => setWGuess(e.target.value)} placeholder="Type your answer..." className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm uppercase" />
            <button
              onClick={() => {
                if (wGuess.trim().toUpperCase() === currWord.answer) {
                  setWMsg('Correct! +10 pts');
                  void addStudyRecord({ recordType: 'game', subjectId: 'english', subjectName: 'Word Game', classLevel: profile.classLevel, topicTitle: currWord.answer, score: 1, totalMarks: 1, percentage: 100, grade: 'A1' });
                } else {
                  setWMsg(`Try again! Hint: starts with "${currWord.answer[0]}"`);
                }
              }}
              className="px-4 py-2 rounded-lg bg-[#EA580C] text-white text-xs font-semibold cursor-pointer"
            >
              Check
            </button>
            <button
              onClick={() => {
                setWIdx((i) => i + 1);
                setWGuess('');
                setWMsg('');
              }}
              className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold cursor-pointer"
            >
              Next
            </button>
          </div>
          {wMsg && <p className="text-sm font-semibold text-[#15803D]">{wMsg}</p>}
        </div>
      )}

      {game === 'gk' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-xl space-y-4">
          {gkDone ? (
            <div className="text-center space-y-3 py-4">
              <p className="text-2xl font-bold text-[#0B2545] tabular-nums">Score: {gkScore} / {GENERAL_KNOWLEDGE_QUIZ.length}</p>
              <button
                onClick={() => {
                  setGkIdx(0);
                  setGkScore(0);
                  setGkDone(false);
                }}
                className="px-5 py-2 rounded-lg bg-[#0F3A73] text-white text-xs font-semibold cursor-pointer"
              >
                Play Again
              </button>
            </div>
          ) : (
            <>
              <p className="text-xs text-slate-500">Question {gkIdx + 1} of {GENERAL_KNOWLEDGE_QUIZ.length}</p>
              <p className="text-base font-bold text-[#0B2545]">{GENERAL_KNOWLEDGE_QUIZ[gkIdx].q}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {GENERAL_KNOWLEDGE_QUIZ[gkIdx].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      const right = opt === GENERAL_KNOWLEDGE_QUIZ[gkIdx].answer;
                      const nextScore = right ? gkScore + 1 : gkScore;
                      setGkScore(nextScore);
                      notify(right ? 'Spot on!' : `Good try! Answer: ${GENERAL_KNOWLEDGE_QUIZ[gkIdx].answer}`, right ? 'success' : 'info');
                      if (gkIdx + 1 >= GENERAL_KNOWLEDGE_QUIZ.length) {
                        setGkDone(true);
                        void addStudyRecord({
                          recordType: 'game',
                          subjectId: 'general',
                          subjectName: 'General Knowledge',
                          classLevel: profile.classLevel,
                          topicTitle: 'GK Challenge',
                          score: nextScore,
                          totalMarks: GENERAL_KNOWLEDGE_QUIZ.length,
                          percentage: Math.round((nextScore / GENERAL_KNOWLEDGE_QUIZ.length) * 100),
                        });
                      } else {
                        setGkIdx((i) => i + 1);
                      }
                    }}
                    className="text-left px-4 py-2.5 rounded-lg border border-slate-200 hover:bg-sky-50 text-sm font-medium cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {game === 'memory' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-[#0B2545]">Match each formula or term with its meaning ({matchedIds.length}/{MEMORY_PAIRS.length})</p>
            <button onClick={() => { setMatchedIds([]); setSelectedLeft(null); }} className="text-xs font-semibold text-[#0284C7] cursor-pointer">Reset</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              {MEMORY_PAIRS.map((p) => {
                const done = matchedIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    disabled={done}
                    onClick={() => setSelectedLeft(p.id)}
                    className={`w-full py-2.5 px-4 rounded-lg border text-sm font-mono font-semibold text-left cursor-pointer ${
                      done ? 'bg-emerald-50 border-emerald-200 text-[#15803D]' : selectedLeft === p.id ? 'bg-[#0F3A73] border-[#0F3A73] text-white' : 'bg-white border-slate-200'
                    }`}
                  >
                    {p.term}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              {[...MEMORY_PAIRS].reverse().map((p) => {
                const done = matchedIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    disabled={done || !selectedLeft}
                    onClick={() => {
                      if (selectedLeft === p.id) {
                        setMatchedIds((prev) => [...prev, p.id]);
                        setSelectedLeft(null);
                        notify('Matched!', 'success');
                      } else {
                        setSelectedLeft(null);
                        notify('Not a match—try another pair!', 'info');
                      }
                    }}
                    className={`w-full py-2.5 px-4 rounded-lg border text-sm font-medium text-left cursor-pointer ${
                      done ? 'bg-emerald-50 border-emerald-200 text-[#15803D]' : 'bg-white border-slate-200 hover:bg-sky-50'
                    }`}
                  >
                    {p.match}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {game === 'teasers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BRAIN_TEASERS.map((bt, idx) => {
            const open = openTeasers.includes(idx);
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <p className="text-sm font-semibold text-[#0B2545]">{bt.q}</p>
                <button
                  onClick={() => setOpenTeasers((p) => (open ? p.filter((x) => x !== idx) : [...p, idx]))}
                  className="text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer"
                >
                  {open ? 'Hide answer' : 'Reveal answer'}
                </button>
                {open && <p className="text-xs font-bold text-[#15803D]">{bt.a}</p>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ==================== 7. AI ACADEMIC COUNSELLOR ====================
export function CounsellorView() {
  const { profile, notify } = useApp();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [thread, setThread] = useState<Array<{ role: 'user' | 'assistant'; text: string; steps?: string[]; supportAlert?: boolean }>>([
    {
      role: 'assistant',
      text: `Hi ${profile.firstName}, this is a safe, encouraging space to talk about study stress, exam worries, procrastination, or building better reading habits. What is on your mind today?`,
    },
  ]);

  const ask = async (msg: string) => {
    if (!msg.trim() || loading) return;
    setThread((t) => [...t, { role: 'user', text: msg }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/counsellor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, classLevel: profile.classLevel, firstName: profile.firstName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not respond.');
      setThread((t) => [
        ...t,
        { role: 'assistant', text: data.reply, steps: data.actionSteps, supportAlert: Boolean(data.needsAdultSupport) },
      ]);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Something went wrong.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">AI Academic Counsellor</h1>
        <p className="text-sm text-slate-600 mt-1">Encouraging help for exam anxiety, focus, laziness, time management, and confidence.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          'I feel lazy whenever it is time to read.',
          'I am nervous about my Mathematics exam.',
          'How can I stop getting distracted by my phone?',
          'How do I build confidence in weak subjects?',
        ].map((prompt) => (
          <button key={prompt} onClick={() => void ask(prompt)} className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-sky-300 cursor-pointer">
            {prompt}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl flex flex-col h-[460px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {thread.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl p-4 text-sm space-y-2 ${m.role === 'user' ? 'bg-[#0F3A73] text-white' : 'bg-slate-50 border border-slate-200 text-[#0B2545]'}`}>
                <p className="leading-relaxed">{m.text}</p>
                {m.steps && m.steps.length > 0 && (
                  <ul className="space-y-1 text-xs pt-1 text-[#15803D]">
                    {m.steps.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {s}</li>
                    ))}
                  </ul>
                )}
                {m.supportAlert && (
                  <p className="text-xs font-semibold text-[#C2410C] bg-orange-50 border border-orange-200 p-2.5 rounded-lg">
                    Please also talk to a trusted parent, guardian, school counsellor, or teacher right away—you never have to carry heavy feelings alone.
                  </p>
                )}
              </div>
            </div>
          ))}
          {loading && <p className="text-xs text-slate-500">Thinking kindly...</p>}
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); void ask(input); }}
          className="p-3 border-t border-slate-200 flex gap-2"
        >
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Share how you are feeling about studying..." className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
          <button type="submit" disabled={loading || !input.trim()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold cursor-pointer">
            <Send className="w-4 h-4" /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
