import { useState } from 'react';
import { CalendarPlus, CheckCircle2, Circle, Loader2, Sparkles, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/curriculum';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function StudyPlanView() {
  const {
    profile,
    timetable,
    replaceTimetable,
    toggleTimetableEntry,
    addTimetableEntry,
    deleteTimetableEntry,
    notify,
  } = useApp();

  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [closingTime, setClosingTime] = useState('2:30 PM');
  const [availableHours, setAvailableHours] = useState(2.5);
  const [examDate, setExamDate] = useState('');
  const [includeHomework, setIncludeHomework] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [aiTip, setAiTip] = useState('');

  // Manual slot form
  const [newStart, setNewStart] = useState('5:00 PM');
  const [newEnd, setNewEnd] = useState('5:30 PM');
  const [newSubject, setNewSubject] = useState('Mathematics');
  const [newActivity, setNewActivity] = useState('');

  const dayEntries = timetable.filter((e) => e.day === selectedDay);

  const daysUntilExam = examDate
    ? Math.max(0, Math.ceil((new Date(examDate).getTime() - Date.now()) / 86400000))
    : null;

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const coreSubjects = ['Mathematics', 'English Language', 'Basic Science', 'Basic Technology', 'Computer Studies', 'Social Studies', 'Civic Education'];
      const weakNames = (profile.weakSubjects || []).map((id) => SUBJECTS.find((s) => s.id === id)?.name || id);
      const res = await fetch('/api/ai/timetable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classLevel: profile.classLevel,
          closingTime,
          availableHours,
          subjects: coreSubjects,
          weakSubjects: weakNames,
          includeHomework,
          examGoal: examDate ? `Exams starting ${examDate}` : 'Strong term grades',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate timetable.');
      if (Array.isArray(data.entries) && data.entries.length > 0) {
        await replaceTimetable(data.entries);
        setAiTip(data.tip || '');
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Timetable generation failed.', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleAddManual = async () => {
    if (!newActivity.trim()) return;
    await addTimetableEntry({
      day: selectedDay,
      startTime: newStart,
      endTime: newEnd,
      subject: newSubject,
      activity: newActivity.trim(),
      completed: false,
    });
    setNewActivity('');
    notify(`Added to ${selectedDay} schedule!`, 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Personalized Study Timetable</h1>
          <p className="text-sm text-slate-600 mt-1">
            Balance school homework, weak subjects, healthy breaks, and rest for {profile.classLevel}.
          </p>
        </div>
        {daysUntilExam !== null && (
          <div className="px-4 py-2 rounded-xl bg-orange-50 border border-orange-200 text-xs font-semibold text-[#C2410C] tabular-nums">
            Exam Countdown: {daysUntilExam} day(s) remaining
          </div>
        )}
      </div>

      {/* Generator panel */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-[#0B2545]">AI Timetable Generator</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">School Closing Time</label>
            <input
              value={closingTime}
              onChange={(e) => setClosingTime(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Daily Study Hours ({availableHours}h)</label>
            <input
              type="range"
              min={1}
              max={5}
              step={0.5}
              value={availableHours}
              onChange={(e) => setAvailableHours(Number(e.target.value))}
              className="w-full accent-[#0284C7] mt-2"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Next Exam Date (Optional)</label>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div className="flex items-end">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 pb-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={includeHomework}
                onChange={(e) => setIncludeHomework(e.target.checked)}
                className="accent-[#0F3A73]"
              />
              Include daily homework slot
            </label>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => void handleGenerate()}
            disabled={generating}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] disabled:opacity-50 cursor-pointer"
          >
            {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {generating ? 'Building schedule...' : 'Generate Weekly Timetable'}
          </button>
          {aiTip && <p className="text-xs text-[#15803D] font-medium">{aiTip}</p>}
        </div>
      </div>

      {/* Day tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
        {DAYS.map((d) => (
          <button
            key={d}
            onClick={() => setSelectedDay(d)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedDay === d ? 'bg-white text-[#0F3A73] shadow-sm' : 'text-slate-600'
            }`}
          >
            {d.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Day schedule */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">{selectedDay} Schedule</h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {dayEntries.filter((e) => e.completed).length}/{dayEntries.length} completed
          </span>
        </div>

        {dayEntries.length === 0 ? (
          <div className="py-6 text-center rounded-2xl bg-[#F3F6FB] border border-dashed border-slate-300 px-4">
            <p className="text-sm font-semibold text-[#0B2545]">No study plan for {selectedDay} yet</p>
            <p className="text-xs text-slate-600 mt-1">
              Tap <strong>Generate Weekly Timetable</strong> above or add your first custom slot below.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {dayEntries.map((entry) => (
              <div key={entry.id} className="py-3 flex items-center justify-between gap-3">
                <button
                  onClick={() => void toggleTimetableEntry(entry)}
                  className="flex items-start gap-3 text-left flex-1 cursor-pointer"
                >
                  {entry.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-mono text-[#0284C7] font-semibold tabular-nums">
                      {entry.startTime} – {entry.endTime} · {entry.subject}
                    </p>
                    <p className={`text-sm font-medium mt-0.5 ${entry.completed ? 'line-through text-slate-400' : 'text-[#0B2545]'}`}>
                      {entry.activity}
                    </p>
                  </div>
                </button>
                <button
                  onClick={() => void deleteTimetableEntry(entry.id)}
                  className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                  aria-label="Delete slot"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add Custom Slot */}
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-5 gap-2">
          <input value={newStart} onChange={(e) => setNewStart(e.target.value)} placeholder="Start" className="px-3 py-2 rounded-lg border border-slate-300 text-xs" />
          <input value={newEnd} onChange={(e) => setNewEnd(e.target.value)} placeholder="End" className="px-3 py-2 rounded-lg border border-slate-300 text-xs" />
          <input value={newSubject} onChange={(e) => setNewSubject(e.target.value)} placeholder="Subject" className="px-3 py-2 rounded-lg border border-slate-300 text-xs" />
          <input value={newActivity} onChange={(e) => setNewActivity(e.target.value)} placeholder="Activity" className="px-3 py-2 rounded-lg border border-slate-300 text-xs" />
          <button
            onClick={() => void handleAddManual()}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#EA580C] text-white text-xs font-semibold hover:bg-orange-700 cursor-pointer"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            Add Slot
          </button>
        </div>
      </div>
    </div>
  );
}
