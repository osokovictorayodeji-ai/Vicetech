import { useEffect, useMemo, useState } from 'react';
import { Award, Clock, Loader2, Play, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/curriculum';
import { PRACTICE_QUESTIONS } from '../data/questions';
import { getNigerianGrade } from '../lib/storage';
import type { ClassLevel, PracticeQuestion, Term } from '../types';

interface TheoryMarkResult {
  score: number;
  maxMarks: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
  modelAnswer: string;
}

export function ExamsView() {
  const { profile, addStudyRecord, notify } = useApp();
  const [tab, setTab] = useState<'bank' | 'quiz' | 'mock'>('bank');
  const [classLevel, setClassLevel] = useState<ClassLevel>(profile.classLevel);
  const [subjectId, setSubjectId] = useState<string>('all');
  const [term, setTerm] = useState<Term | 'All Terms'>('All Terms');

  const [generatedQuestions, setGeneratedQuestions] = useState<PracticeQuestion[]>([]);
  const [generating, setGenerating] = useState(false);

  // Active exam/quiz runner
  const [activeQuestions, setActiveQuestions] = useState<PracticeQuestion[]>([]);
  const [isMockMode, setIsMockMode] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [marking, setMarking] = useState(false);
  const [results, setResults] = useState<{
    score: number;
    total: number;
    pct: number;
    grade: string;
    remark: string;
    weakTopics: string[];
    theoryMarks: Record<string, TheoryMarkResult>;
  } | null>(null);

  useEffect(() => {
    if (!isMockMode || activeQuestions.length === 0 || results) return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void submitAssessment();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMockMode, activeQuestions.length, results]);

  const allQuestions = useMemo(() => [...generatedQuestions, ...PRACTICE_QUESTIONS], [generatedQuestions]);

  const filteredBank = useMemo(() => {
    return allQuestions.filter((q) => {
      if (q.classLevel !== classLevel) return false;
      if (subjectId !== 'all' && q.subjectId !== subjectId) return false;
      if (term !== 'All Terms' && q.term !== term) return false;
      return true;
    });
  }, [allQuestions, classLevel, subjectId, term]);

  const handleGenerateAiPractice = async () => {
    const targetSub = SUBJECTS.find((s) => s.id === (subjectId === 'all' ? 'mathematics' : subjectId)) || SUBJECTS[0];
    setGenerating(true);
    try {
      const res = await fetch('/api/ai/generate-practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: targetSub.name,
          subjectId: targetSub.id,
          classLevel,
          term: term === 'All Terms' ? 'First Term' : term,
          topic: `${targetSub.shortName} Core Curriculum`,
          count: 4,
          includeTheory: tab === 'mock',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate practice questions.');
      const fresh = (data.questions || []) as PracticeQuestion[];
      setGeneratedQuestions((prev) => [...fresh, ...prev]);
      notify(`Added ${fresh.length} AI-generated practice question(s)!`, 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Generation failed.', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const startSession = (questions: PracticeQuestion[], mock: boolean) => {
    if (questions.length === 0) {
      notify('No questions match this filter yet. Try generating AI practice questions!', 'info');
      return;
    }
    setActiveQuestions(questions);
    setAnswers({});
    setResults(null);
    setIsMockMode(mock);
    setSecondsLeft(mock ? Math.max(300, questions.length * 120) : 0);
  };

  const submitAssessment = async () => {
    setMarking(true);
    let score = 0;
    let total = 0;
    const weakSet = new Set<string>();
    const theoryMarks: Record<string, TheoryMarkResult> = {};

    for (const q of activeQuestions) {
      total += q.marks;
      const studentAns = (answers[q.id] || '').trim();
      if (q.type === 'theory') {
        if (studentAns) {
          try {
            const res = await fetch('/api/ai/mark-theory', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                question: q.question,
                studentAnswer: studentAns,
                expectedGuide: q.correctAnswer,
                rubric: q.markingRubric,
                maxMarks: q.marks,
                classLevel: q.classLevel,
                subject: SUBJECTS.find((s) => s.id === q.subjectId)?.name || q.subjectId,
              }),
            });
            const data = (await res.json()) as TheoryMarkResult;
            if (res.ok) {
              theoryMarks[q.id] = data;
              score += data.score;
              if (data.score < q.marks * 0.6) weakSet.add(q.topic);
            }
          } catch {
            weakSet.add(q.topic);
          }
        } else {
          weakSet.add(q.topic);
        }
      } else {
        const correct = studentAns.toLowerCase() === q.correctAnswer.trim().toLowerCase();
        if (correct) score += q.marks;
        else weakSet.add(q.topic);
      }
    }

    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const { grade, remark } = getNigerianGrade(pct);
    const weakTopics = Array.from(weakSet);

    setResults({ score, total, pct, grade, remark, weakTopics, theoryMarks });
    setMarking(false);

    const subName = subjectId === 'all' ? 'Mixed Subjects' : SUBJECTS.find((s) => s.id === subjectId)?.name || 'General';
    await addStudyRecord({
      recordType: isMockMode ? 'mock_exam' : 'quiz',
      subjectId: subjectId === 'all' ? 'mixed' : subjectId,
      subjectName: subName,
      classLevel,
      topicTitle: isMockMode ? `${classLevel} Timed Mock Exam` : `${subName} Practice Quiz`,
      score,
      totalMarks: total,
      percentage: pct,
      grade,
      durationMinutes: isMockMode ? 15 : 8,
      weakTopics,
      summary: `${grade} (${remark}) · ${score}/${total} marks`,
    });
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  if (activeQuestions.length > 0) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl px-5 py-3.5">
          <div>
            <p className="text-xs font-semibold text-[#0284C7]">
              {isMockMode ? 'Timed Mock Examination' : 'Smart Practice Quiz'} · {classLevel}
            </p>
            <h2 className="font-display text-lg font-bold text-[#0B2545]">
              {activeQuestions.length} Question(s)
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {isMockMode && !results && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-50 text-[#C2410C] font-mono text-sm font-bold tabular-nums">
                <Clock className="w-4 h-4" />
                {mm}:{ss}
              </div>
            )}
            <button
              onClick={() => {
                setActiveQuestions([]);
                setResults(null);
              }}
              className="text-xs font-semibold text-slate-600 hover:text-[#0B2545] cursor-pointer"
            >
              Exit
            </button>
          </div>
        </div>

        {results && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#15803D] flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Final Examination Result</p>
                  <p className="text-2xl font-bold text-[#0B2545] tabular-nums">
                    {results.score}/{results.total} ({results.pct}%) · Grade {results.grade}
                  </p>
                </div>
              </div>
              <p className="text-sm font-semibold text-[#15803D]">{results.remark}</p>
            </div>
            {results.weakTopics.length > 0 ? (
              <p className="text-sm text-slate-700">
                <span className="font-bold text-[#C2410C]">Topics to revise next:</span>{' '}
                {results.weakTopics.join(', ')}. Review these lessons in My Subjects or ask your AI Tutor for extra examples!
              </p>
            ) : (
              <p className="text-sm text-[#15803D] font-medium">
                Excellent work across every topic! Try generating harder practice questions next.
              </p>
            )}
          </div>
        )}

        <div className="space-y-4">
          {activeQuestions.map((q, idx) => {
            const studentAns = answers[q.id] || '';
            const isCorrect = q.type !== 'theory' && studentAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
            const theoryEval = results?.theoryMarks[q.id];

            return (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <p className="text-xs text-slate-500">
                  Q{idx + 1} · {q.topic} · {q.sourceLabel} · {q.difficulty} · {q.marks} mark(s)
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#0B2545]">{q.question}</p>

                {q.options ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(results)}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                          studentAns === opt
                            ? 'bg-[#0F3A73] border-[#0F3A73] text-white font-medium'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-sky-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : q.type === 'theory' ? (
                  <textarea
                    rows={4}
                    disabled={Boolean(results)}
                    value={studentAns}
                    onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder="Write your clear theory answer here (AI marking rubric will score and explain)..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                ) : (
                  <input
                    disabled={Boolean(results)}
                    value={studentAns}
                    onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder="Type your answer..."
                    className="w-full max-w-md px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                )}

                {results && (
                  <div className="pt-3 border-t border-slate-100 text-xs sm:text-sm space-y-1.5">
                    {q.type === 'theory' && theoryEval ? (
                      <div className="p-3.5 rounded-lg bg-sky-50 border border-sky-200 space-y-1">
                        <p className="font-bold text-[#0F3A73]">
                          AI Rubric Score: {theoryEval.score}/{theoryEval.maxMarks}
                        </p>
                        <p className="text-slate-700">{theoryEval.feedback}</p>
                        <p className="text-xs text-slate-600">
                          <strong>Model answer:</strong> {theoryEval.modelAnswer}
                        </p>
                      </div>
                    ) : (
                      <p className={`font-semibold ${isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'}`}>
                        {isCorrect ? 'Correct!' : `Correct answer: ${q.correctAnswer}`}
                      </p>
                    )}
                    <p className="text-slate-600">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!results && (
          <button
            onClick={() => void submitAssessment()}
            disabled={marking}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-orange-700 disabled:opacity-50 cursor-pointer"
          >
            {marking && <Loader2 className="w-4 h-4 animate-spin" />}
            {marking ? 'Marking your answers...' : 'Submit & Mark Exam'}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Examination Preparation Centre</h1>
          <p className="text-sm text-slate-600 mt-1">
            Practice tests, BECE preparation, and timed mock exams with automatic objective & AI theory marking.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
          {[
            { id: 'bank' as const, label: 'Practice Bank' },
            { id: 'quiz' as const, label: 'Smart Quiz' },
            { id: 'mock' as const, label: 'Mock Exam' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id ? 'bg-white text-[#0F3A73] shadow-sm' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transparency notice on past questions vs practice */}
      <div className="px-4 py-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-[#0B2545]">
        <strong>Source Integrity Notice:</strong> Questions below are clearly labeled as <strong>Curriculum Practice</strong> or <strong>AI-Generated Practice</strong>. We never label generated questions as official past examination papers.
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center gap-3">
        <select
          value={classLevel}
          onChange={(e) => setClassLevel(e.target.value as ClassLevel)}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
        >
          {(['JSS 1', 'JSS 2', 'JSS 3'] as ClassLevel[]).map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <select
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
        >
          <option value="all">All Subjects</option>
          {SUBJECTS.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select
          value={term}
          onChange={(e) => setTerm(e.target.value as Term | 'All Terms')}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
        >
          <option value="All Terms">All Terms</option>
          <option value="First Term">First Term</option>
          <option value="Second Term">Second Term</option>
          <option value="Third Term">Third Term</option>
        </select>

        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
          <button
            onClick={() => void handleGenerateAiPractice()}
            disabled={generating}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-sky-300 bg-sky-50 text-[#0F3A73] text-xs font-semibold hover:bg-sky-100 disabled:opacity-50 cursor-pointer"
          >
            {generating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            Generate AI Questions
          </button>
          <button
            onClick={() => startSession(filteredBank, tab === 'mock')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F3A73] text-white text-xs font-semibold hover:bg-[#0B2E5C] cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            {tab === 'mock' ? 'Start Timed Mock' : 'Start Practice Quiz'}
          </button>
        </div>
      </div>

      {/* Preview List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredBank.length === 0 ? (
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <p className="text-sm font-semibold text-[#0B2545]">No questions match this filter yet.</p>
            <p className="text-xs text-slate-500 mt-1">Click “Generate AI Questions” above to create fresh practice questions immediately.</p>
          </div>
        ) : (
          filteredBank.map((q) => (
            <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <p className="text-xs text-slate-500">
                {q.classLevel} · {q.term} · {q.sourceLabel} · {q.type === 'theory' ? 'Theory' : q.type.toUpperCase()}
              </p>
              <p className="text-sm font-semibold text-[#0B2545]">{q.question}</p>
              <p className="text-xs text-slate-500">{q.topic} · {q.difficulty} · {q.marks} mark(s)</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
