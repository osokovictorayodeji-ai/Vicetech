import React, { useRef, useState } from 'react';
import { BookOpen, CheckCircle2, FileUp, Loader2, Paperclip, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/curriculum';
import type { AssignmentResult } from '../types';
import { ReadAloudButton, VoiceInputButton } from './VoiceControls';
import { FormattedText } from './FormattedText';

export function AssignmentsView() {
  const { profile, assignments, logAssignment, notify } = useApp();
  const [subject, setSubject] = useState('Mathematics');
  const [mode, setMode] = useState<'learn' | 'answer'>('learn');
  const [questionText, setQuestionText] = useState('');
  const [attachment, setAttachment] = useState<{ name: string; mimeType: string; data: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AssignmentResult | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 7 * 1024 * 1024) {
      notify('Please choose an image or PDF smaller than 7 MB.', 'error');
      return;
    }
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type)) {
      notify('Supported formats: JPG, PNG, WebP photos, or PDF documents.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const full = String(reader.result || '');
      const base64 = full.split(',')[1] || '';
      if (base64) {
        setAttachment({ name: file.name, mimeType: file.type, data: base64 });
        notify(`Attached: ${file.name}`, 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSolve = async (overrideMode?: 'learn' | 'answer') => {
    const activeMode = overrideMode || mode;
    if (!questionText.trim() && !attachment) {
      notify('Type your assignment question or upload a photo/PDF first.', 'error');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/ai/assignment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText,
          subject,
          classLevel: profile.classLevel,
          mode: activeMode,
          attachment: attachment ? { mimeType: attachment.mimeType, data: attachment.data } : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not process assignment.');
      setResult(data as AssignmentResult);
      setMode(activeMode);

      await logAssignment({
        subjectName: subject,
        classLevel: profile.classLevel,
        mode: activeMode,
        questionText: questionText.trim() || `Uploaded file: ${attachment?.name || 'Assignment'}`,
        solutionSummary: `${data.interpretation} — ${data.finalAnswer}`,
      });
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Assignment helper failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">AI Assignment Helper</h1>
        <p className="text-sm text-slate-600 mt-1">
          Type a question, speak it, or upload a photo / PDF of your schoolwork for clear {profile.classLevel} guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Submission Form */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 block">Learning Mode</label>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setMode('learn')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'learn' ? 'bg-white text-[#0F3A73] shadow-sm' : 'text-slate-600'
                }`}
              >
                Learn Mode (Guided)
              </button>
              <button
                type="button"
                onClick={() => setMode('answer')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'answer' ? 'bg-white text-[#EA580C] shadow-sm' : 'text-slate-600'
                }`}
              >
                Answer Mode (Full)
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              {mode === 'learn'
                ? 'Teaches you how to solve it step by step without giving away the final answer right away.'
                : 'Shows the full worked solution, final answer, examples, and concept explanation.'}
            </p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700">Question(s)</label>
              <VoiceInputButton onTranscript={(spoken) => setQuestionText((prev) => (prev ? `${prev} ${spoken}` : spoken))} />
            </div>
            <textarea
              rows={5}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Type one or more questions (e.g., Solve 3/4 + 2/5 and show every step, or paste an English sentence to correct)..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
            />
          </div>

          <div>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            {attachment ? (
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-sky-50 border border-sky-200 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Paperclip className="w-4 h-4 text-[#0284C7] shrink-0" />
                  <span className="font-medium text-[#0B2545] truncate">{attachment.name}</span>
                </div>
                <button
                  onClick={() => setAttachment(null)}
                  className="text-slate-500 hover:text-red-600 cursor-pointer"
                  aria-label="Remove attachment"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full py-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 text-xs font-semibold text-slate-700 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FileUp className="w-4 h-4 text-[#0284C7]" />
                Upload photo (OCR) or PDF document
              </button>
            )}
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => void handleSolve()}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? 'Reading & preparing explanation...' : mode === 'learn' ? 'Guide Me Step by Step' : 'Show Full Worked Solution'}
          </button>
        </div>

        {/* Result Pane */}
        <div className="lg:col-span-7 space-y-5">
          {result ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#0284C7]">
                    {result.isLearnMode ? 'Learn Mode · Guided Understanding' : 'Answer Mode · Complete Worked Solution'}
                  </p>
                  <h2 className="font-display text-lg font-bold text-[#0B2545] mt-0.5">{subject}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <ReadAloudButton
                    text={`${result.requirement}. ${result.steps.join('. ')}. ${result.finalAnswer}`}
                    label="Listen"
                  />
                  {result.isLearnMode && (
                    <button
                      onClick={() => void handleSolve('answer')}
                      className="px-3 py-1.5 rounded-lg bg-[#EA580C] text-white text-xs font-semibold hover:bg-orange-700 cursor-pointer"
                    >
                      Check Full Answer
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="text-xs font-bold text-slate-500 mb-1">1. Question Interpretation</h3>
                  <p className="text-[#0B2545] font-medium whitespace-pre-line leading-relaxed">{result.interpretation}</p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-500 mb-1">2. What the Question Requires</h3>
                  <p className="text-slate-700 whitespace-pre-line leading-relaxed">{result.requirement}</p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-500 mb-1.5">3. Step-by-Step Solution</h3>
                  <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
                    {result.steps.map((s, i) => (
                      <li key={i} className="whitespace-pre-line leading-relaxed">{s}</li>
                    ))}
                  </ol>
                </div>
                <div className={`p-4 rounded-xl border ${result.isLearnMode ? 'bg-sky-50 border-sky-200' : 'bg-emerald-50 border-emerald-200'}`}>
                  <h3 className={`text-xs font-bold mb-2 ${result.isLearnMode ? 'text-[#0F3A73]' : 'text-[#15803D]'}`}>
                    {result.isLearnMode ? '4. Your Turn Next' : '4. Correct Final Answer'}
                  </h3>
                  <FormattedText text={result.finalAnswer} boldShort={!result.isLearnMode} />
                </div>
                {result.examples.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold text-slate-500 mb-1">5. Related Examples</h3>
                    <ul className="space-y-1.5 text-slate-700">
                      {result.examples.map((ex, i) => (
                        <li key={i} className="whitespace-pre-line leading-relaxed">• {ex}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <h3 className="text-xs font-bold text-slate-500 mb-1">6. Underlying Concept</h3>
                  <p className="text-slate-700 whitespace-pre-line leading-relaxed">{result.underlyingConcept}</p>
                </div>
                {result.practiceQuestions.length > 0 && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 className="text-xs font-bold text-[#0F3A73] mb-1.5">7. Extra Practice Questions</h3>
                    <ul className="space-y-1.5 text-slate-700">
                      {result.practiceQuestions.map((pq, i) => (
                        <li key={i} className="whitespace-pre-line leading-relaxed">• {pq}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <p className="text-xs font-semibold text-[#15803D] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {result.encouragement}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center mx-auto">
                <BookOpen className="w-6 h-6" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#0B2545]">Ready to solve and understand together</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Snap a clear photo of your notebook or type a question on the left. Start in Learn Mode to build confidence before checking the full answer!
              </p>
            </div>
          )}

          {assignments.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <h3 className="text-sm font-bold text-[#0B2545] mb-3">Recent Assignment History</h3>
              <div className="divide-y divide-slate-100">
                {assignments.slice(0, 5).map((a) => (
                  <div key={a.id} className="py-2.5 text-xs">
                    <p className="text-slate-500">
                      {a.subjectName} · {a.classLevel} · {a.mode === 'learn' ? 'Learn Mode' : 'Answer Mode'}
                    </p>
                    <p className="font-medium text-[#0B2545] mt-0.5 line-clamp-2">{a.questionText}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
