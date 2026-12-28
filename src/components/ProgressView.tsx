import { useMemo, useState } from 'react';
import { Award, CheckCircle2, Circle, Plus, Printer, Trash2 } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/curriculum';

export function ProgressView() {
  const {
    profile,
    records,
    assignments,
    masteredTopicIds,
    goals,
    addGoal,
    toggleGoal,
    deleteGoal,
  } = useApp();

  const [goalTitle, setGoalTitle] = useState('');
  const [goalTarget, setGoalTarget] = useState(80);
  const [goalSubject, setGoalSubject] = useState('mathematics');

  const avgScore = useMemo(() => {
    if (records.length === 0) return null;
    return Math.round(records.reduce((s, r) => s + r.percentage, 0) / records.length);
  }, [records]);

  const subjectData = useMemo(() => {
    const map: Record<string, { total: number; count: number; name: string }> = {};
    for (const r of records) {
      if (r.recordType === 'diagnostic') continue;
      const key = r.subjectName || SUBJECTS.find((s) => s.id === r.subjectId)?.shortName || r.subjectId;
      if (!map[key]) map[key] = { total: 0, count: 0, name: key };
      map[key].total += r.percentage;
      map[key].count += 1;
    }
    return Object.values(map).map((v) => ({
      subject: v.name.length > 14 ? `${v.name.slice(0, 12)}…` : v.name,
      average: Math.round(v.total / v.count),
    }));
  }, [records]);

  const strongest = [...subjectData].sort((a, b) => b.average - a.average)[0];
  const weakest = [...subjectData].sort((a, b) => a.average - b.average)[0];

  const badges = [
    { id: 'b1', name: '7-Day Reading Streak', earned: (profile.streakDays || 0) >= 7, req: 'Study 7 days in a row' },
    { id: 'b2', name: '30-Day Consistency Champion', earned: (profile.streakDays || 0) >= 30, req: 'Study 30 days in a row' },
    { id: 'b3', name: 'Assignment Explorer', earned: assignments.length >= 3, req: 'Solve 3+ assignments with guidance' },
    { id: 'b4', name: 'Quiz Starter', earned: records.length >= 1, req: 'Complete your first quiz or exam' },
    { id: 'b5', name: 'Topic Master', earned: masteredTopicIds.length >= 3, req: 'Master 3 curriculum topics' },
    { id: 'b6', name: 'Mock Exam Achiever', earned: records.some((r) => r.recordType === 'mock_exam' && r.percentage >= 50), req: 'Pass a mock examination (50%+)' },
  ];

  const handleAddGoal = async () => {
    if (!goalTitle.trim()) return;
    await addGoal({
      title: goalTitle.trim(),
      subjectId: goalSubject,
      targetPercent: goalTarget,
      currentPercent: avgScore || 0,
      deadline: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
      completed: false,
    });
    setGoalTitle('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Academic Performance Tracker</h1>
          <p className="text-sm text-slate-600 mt-1">
            Live progress computed directly from your completed quizzes, exams, assignments, and study sessions.
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#0F3A73] hover:bg-slate-50 no-print cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Print Weekly Report
        </button>
      </div>

      {/* Real KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Overall Average</p>
          <p className="text-2xl font-bold text-[#0B2545] tabular-nums">{avgScore !== null ? `${avgScore}%` : '—'}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Quizzes & Exams Taken</p>
          <p className="text-2xl font-bold text-[#0B2545] tabular-nums">{records.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Assignments Completed</p>
          <p className="text-2xl font-bold text-[#0B2545] tabular-nums">{assignments.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Current Reading Streak</p>
          <p className="text-2xl font-bold text-[#EA580C] tabular-nums">{profile.streakDays || 0} days</p>
        </div>
      </div>

      {/* Subject Performance Chart */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Subject-by-Subject Performance</h2>
          {strongest && weakest && subjectData.length > 1 && (
            <p className="text-xs text-slate-600">
              Strongest: <strong className="text-[#15803D]">{strongest.subject} ({strongest.average}%)</strong> · Focus next:{' '}
              <strong className="text-[#C2410C]">{weakest.subject} ({weakest.average}%)</strong>
            </p>
          )}
        </div>

        {subjectData.length === 0 ? (
          <div className="py-12 text-center bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-sm font-semibold text-[#0B2545]">No quiz or exam scores recorded yet.</p>
            <p className="text-xs text-slate-500 mt-1">
              Complete a practice quiz or mock examination to unlock your real subject performance chart here.
            </p>
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="subject" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip />
                <Bar dataKey="average" fill="#0F3A73" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Academic Goals */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Personal Academic Goals</h2>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              placeholder="e.g., Improve Mathematics to 75%"
              className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <select
              value={goalSubject}
              onChange={(e) => setGoalSubject(e.target.value)}
              className="px-2.5 py-2 rounded-lg border border-slate-300 text-xs bg-white"
            >
              {SUBJECTS.slice(0, 8).map((s) => (
                <option key={s.id} value={s.id}>{s.shortName}</option>
              ))}
            </select>
            <input
              type="number"
              min={10}
              max={100}
              value={goalTarget}
              onChange={(e) => setGoalTarget(Number(e.target.value))}
              className="w-16 px-2 py-2 rounded-lg border border-slate-300 text-xs tabular-nums"
              title="Target %"
            />
            <button
              onClick={() => void handleAddGoal()}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-[#0F3A73] text-white text-xs font-semibold hover:bg-[#0B2E5C] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>

          {goals.length === 0 ? (
            <p className="text-xs text-slate-500 py-3">Set your first academic target above—small clear goals build confidence!</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {goals.map((g) => (
                <div key={g.id} className="py-3 flex items-center justify-between gap-2">
                  <button
                    onClick={() => void toggleGoal(g)}
                    className="flex items-center gap-2.5 text-left cursor-pointer"
                  >
                    {g.completed ? (
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#15803D]" />
                    ) : (
                      <Circle className="w-4.5 h-4.5 text-slate-300" />
                    )}
                    <div>
                      <p className={`text-sm font-medium ${g.completed ? 'line-through text-slate-400' : 'text-[#0B2545]'}`}>
                        {g.title}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">Target: {g.targetPercent}%</p>
                    </div>
                  </button>
                  <button onClick={() => void deleteGoal(g.id)} className="text-slate-400 hover:text-red-600 p-1 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Achievement Badges */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B2545]">Achievement Badges</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`p-3.5 rounded-xl border ${
                  b.earned ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Award className={`w-4 h-4 ${b.earned ? 'text-[#15803D]' : 'text-slate-400'}`} />
                  <p className="text-xs font-bold text-[#0B2545]">{b.name}</p>
                </div>
                <p className="text-[11px] text-slate-600">{b.earned ? 'Unlocked' : b.req}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-[#0B2545] mb-3">Recent Scores & Activity</h2>
        {records.length === 0 ? (
          <p className="text-xs text-slate-500">Your completed quizzes, diagnostic checks, and mock exams will appear here.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2 pr-4 font-semibold">Activity</th>
                  <th className="py-2 pr-4 font-semibold">Subject</th>
                  <th className="py-2 pr-4 font-semibold">Score</th>
                  <th className="py-2 pr-4 font-semibold">Grade</th>
                  <th className="py-2 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {records.slice(0, 12).map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 pr-4 font-medium text-[#0B2545]">{r.topicTitle || r.recordType}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{r.subjectName || r.subjectId}</td>
                    <td className="py-2.5 pr-4 text-slate-700">{r.score}/{r.totalMarks} ({r.percentage}%)</td>
                    <td className="py-2.5 pr-4 font-semibold text-[#0F3A73]">{r.grade || '—'}</td>
                    <td className="py-2.5 text-xs text-slate-500">{r.createdAt.slice(0, 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
