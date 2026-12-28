import { useState } from 'react';
import { Loader2, Plus, Printer, Shield, Sparkles, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_CURRICULUM_TOPICS, SUBJECTS } from '../data/curriculum';
import type { ClassLevel, Term } from '../types';

// ==================== PARENT / GUARDIAN DASHBOARD ====================
export function ParentDashboardView() {
  const { profile, records, assignments, timetable } = useApp();
  const [screenTimeLimit, setScreenTimeLimit] = useState(120);
  const [remindersEnabled, setRemindersEnabled] = useState(true);

  const avg = records.length > 0 ? Math.round(records.reduce((s, r) => s + r.percentage, 0) / records.length) : null;
  const completedSlots = timetable.filter((t) => t.completed).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Parent & Guardian Dashboard</h1>
          <p className="text-sm text-slate-600 mt-1">
            Monitoring {profile.firstName} ({profile.classLevel}) · Privacy-safe summary view.
          </p>
        </div>
        <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#0F3A73] no-print cursor-pointer">
          <Printer className="w-4 h-4" /> Print Report
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Average Score</p>
          <p className="text-2xl font-bold text-[#0B2545] mt-1 tabular-nums">{avg !== null ? `${avg}%` : 'No data yet'}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Reading Streak</p>
          <p className="text-2xl font-bold text-[#EA580C] mt-1 tabular-nums">{profile.streakDays || 0} days</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Assignments Reviewed</p>
          <p className="text-2xl font-bold text-[#0B2545] mt-1 tabular-nums">{assignments.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Timetable Done</p>
          <p className="text-2xl font-bold text-[#15803D] mt-1 tabular-nums">{completedSlots} / {timetable.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Areas Needing Support</h2>
          <p className="text-sm text-slate-700">
            Selected challenging subjects:{' '}
            <strong>
              {(profile.weakSubjects || []).length > 0
                ? (profile.weakSubjects || []).map((id) => SUBJECTS.find((s) => s.id === id)?.name || id).join(', ')
                : 'None marked yet'}
            </strong>
          </p>
          {profile.diagnosticSummary && (
            <p className="text-xs text-slate-600 bg-sky-50 border border-sky-200 rounded-xl p-3.5">{profile.diagnosticSummary}</p>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Parental Controls & Healthy Balance</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 tabular-nums">
              Daily Screen-Time Limit: {screenTimeLimit} min
            </label>
            <input type="range" min={30} max={240} step={15} value={screenTimeLimit} onChange={(e) => setScreenTimeLimit(Number(e.target.value))} className="w-full accent-[#0F3A73]" />
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input type="checkbox" checked={remindersEnabled} onChange={(e) => setRemindersEnabled(e.target.checked)} className="accent-[#15803D]" />
            Enable daily study & healthy break reminders
          </label>
          <p className="text-xs text-slate-500">Child-safety features and adult-support guidance remain always enabled free of charge.</p>
        </div>
      </div>
    </div>
  );
}

// ==================== TEACHER DASHBOARD ====================
export function TeacherDashboardView() {
  const { profile, user, teacherHomework, postTeacherHomework, deleteTeacherHomework, notify } = useApp();
  const [className, setClassName] = useState('');
  const [classLevel, setClassLevel] = useState<ClassLevel>('JSS 1');
  const [subjectName, setSubjectName] = useState('Mathematics');
  const [title, setTitle] = useState('');
  const [instructions, setInstructions] = useState('');
  const [dueDate, setDueDate] = useState(new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10));

  // AI Exam question & marking guide generator
  const [genTopic, setGenTopic] = useState('');
  const [genLoading, setGenLoading] = useState(false);
  const [generatedGuide, setGeneratedGuide] = useState<Array<{ question: string; correctAnswer: string; markingRubric?: string }>>([]);

  const handleAssign = async () => {
    if (!title.trim() || !instructions.trim()) {
      notify('Enter a homework title and instructions.', 'error');
      return;
    }
    await postTeacherHomework({
      teacherName: user?.displayName || profile.firstName || 'Class Teacher',
      className,
      classLevel,
      subjectName,
      title: title.trim(),
      instructions: instructions.trim(),
      dueDate,
    });
    setTitle('');
    setInstructions('');
  };

  const handleGenerateGuide = async () => {
    if (!genTopic.trim()) {
      notify('Enter a topic to generate practice questions and a marking guide.', 'error');
      return;
    }
    setGenLoading(true);
    try {
      const subObj = SUBJECTS.find((s) => s.name === subjectName) || SUBJECTS[0];
      const res = await fetch('/api/ai/generate-practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: subObj.name,
          subjectId: subObj.id,
          classLevel,
          term: 'First Term',
          topic: genTopic,
          count: 3,
          includeTheory: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate guide.');
      setGeneratedGuide(data.questions || []);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Generation failed.', 'error');
    } finally {
      setGenLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Teacher Dashboard</h1>
        <p className="text-sm text-slate-600 mt-1">Assign homework to JSS classes and generate practice questions with marking guides.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Assign Class Homework</h2>
          <div className="grid grid-cols-2 gap-3">
            <input value={className} onChange={(e) => setClassName(e.target.value)} placeholder="Class (e.g., JSS 2A)" className="px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            <select value={classLevel} onChange={(e) => setClassLevel(e.target.value as ClassLevel)} className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
              <option value="JSS 1">JSS 1</option>
              <option value="JSS 2">JSS 2</option>
              <option value="JSS 3">JSS 3</option>
            </select>
            <select value={subjectName} onChange={(e) => setSubjectName(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
              {SUBJECTS.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Homework Title" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          <textarea rows={3} value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Clear instructions & exercises for students..." className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          <button onClick={() => void handleAssign()} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] cursor-pointer">
            <Plus className="w-4 h-4" /> Post Homework
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Exam Question & Marking Guide Generator</h2>
          <div className="flex gap-2">
            <input value={genTopic} onChange={(e) => setGenTopic(e.target.value)} placeholder="Topic (e.g., Photosynthesis)" className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            <button onClick={() => void handleGenerateGuide()} disabled={genLoading} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#EA580C] text-white text-xs font-semibold hover:bg-orange-700 disabled:opacity-50 cursor-pointer">
              {genLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              Generate
            </button>
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {generatedGuide.map((q, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                <p className="font-bold text-[#0B2545]">Q{idx + 1}: {q.question}</p>
                <p className="text-[#15803D]"><strong>Answer:</strong> {q.correctAnswer}</p>
                {q.markingRubric && <p className="text-slate-600"><strong>Marking Guide:</strong> {q.markingRubric}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <h2 className="font-display text-lg font-bold text-[#0B2545]">Posted Homework ({teacherHomework.length})</h2>
        {teacherHomework.length === 0 ? (
          <p className="text-xs text-slate-500">No homework posted yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {teacherHomework.map((hw) => (
              <div key={hw.id} className="py-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">{hw.classLevel} · {hw.subjectName} · Due {hw.dueDate}</p>
                  <p className="text-sm font-bold text-[#0B2545]">{hw.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{hw.instructions}</p>
                </div>
                <button onClick={() => void deleteTeacherHomework(hw.id)} className="text-slate-400 hover:text-red-600 p-1 cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== ADMINISTRATOR PANEL ====================
export function AdminDashboardView() {
  const { isAdmin, customAdminTopics, addCurriculumTopic, notify } = useApp();
  const [subjectId, setSubjectId] = useState('mathematics');
  const [classLevel, setClassLevel] = useState<ClassLevel>('JSS 1');
  const [term, setTerm] = useState<Term>('First Term');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [lessonContent, setLessonContent] = useState('');

  const handlePublish = async () => {
    if (!title.trim() || !summary.trim() || !lessonContent.trim()) {
      notify('Please fill in title, summary, and lesson content.', 'error');
      return;
    }
    await addCurriculumTopic({ subjectId, classLevel, term, title, summary, lessonContent });
    setTitle('');
    setSummary('');
    setLessonContent('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Administrator Panel</h1>
          <p className="text-sm text-slate-600 mt-1">Manage subjects, Nigerian curriculum topics across JSS 1–3, and platform overview.</p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-semibold text-[#0B2545]">
          <Shield className="w-4 h-4 text-[#0F3A73]" />
          {isAdmin ? 'Verified Admin Access' : 'Preview Mode (Admin writes require verified admin sign-in)'}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Total Subjects</p>
          <p className="text-2xl font-bold text-[#0B2545] tabular-nums">{SUBJECTS.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Built-In Lessons</p>
          <p className="text-2xl font-bold text-[#0B2545] tabular-nums">{ALL_CURRICULUM_TOPICS.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Admin Additions</p>
          <p className="text-2xl font-bold text-[#15803D] tabular-nums">{customAdminTopics.length}</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#0B2545]">Add New Curriculum Topic</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
            {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select value={classLevel} onChange={(e) => setClassLevel(e.target.value as ClassLevel)} className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
            <option value="JSS 1">JSS 1</option>
            <option value="JSS 2">JSS 2</option>
            <option value="JSS 3">JSS 3</option>
          </select>
          <select value={term} onChange={(e) => setTerm(e.target.value as Term)} className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
            <option value="First Term">First Term</option>
            <option value="Second Term">Second Term</option>
            <option value="Third Term">Third Term</option>
          </select>
        </div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Topic Title" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        <input value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Short 1-sentence summary" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        <textarea rows={4} value={lessonContent} onChange={(e) => setLessonContent(e.target.value)} placeholder="Full clear lesson explanation for students..." className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        <button onClick={() => void handlePublish()} className="px-5 py-2.5 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] cursor-pointer">
          Publish Topic to Library
        </button>
      </div>
    </div>
  );
}
