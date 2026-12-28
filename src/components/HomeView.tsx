import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppIcon, IMAGE_PATHS, SafeImage } from './VisualAssets';
import type { NavSection } from '../types';

const MOTIVATIONS = [
  'Small daily steps beat rushed last-minute reading. Twenty focused minutes today makes tomorrow easier.',
  'Every top student once struggled with a topic too. Asking questions is how real understanding grows.',
  'Your future A-grades are built quietly during your steady afternoon study hours.',
  'Missed a day? No problem at all—pick up right where you left off today.',
];

const DAILY_CHALLENGES = [
  { id: 'dc-maths', title: 'Solve 5 Mathematics practice questions', subject: 'Maths', xp: 25, target: 'maths' as NavSection },
  { id: 'dc-english', title: 'Learn today’s 5 new English words', subject: 'English', xp: 20, target: 'english' as NavSection },
  { id: 'dc-lesson', title: 'Read 1 curriculum lesson & mark mastered', subject: 'Subjects', xp: 25, target: 'subjects' as NavSection },
  { id: 'dc-quiz', title: 'Complete 1 quick revision quiz or exam drill', subject: 'Exams', xp: 30, target: 'exams' as NavSection },
];

export function HomeView() {
  const {
    profile,
    records,
    masteredTopicIds,
    completedChallengesToday,
    toggleChallengeDone,
    setActiveNav,
    setShowOnboarding,
    teacherHomework,
    updateProfile,
    notify,
  } = useApp();

  const [focusMinutes, setFocusMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          void updateProfile({
            totalStudyMinutes: (profile.totalStudyMinutes || 0) + focusMinutes,
            xpPoints: (profile.xpPoints || 0) + 20,
          });
          notify(`Great focus session (${focusMinutes} min)! Take a 5-minute stretch and drink water.`, 'success');
          return focusMinutes * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, focusMinutes, notify, profile.totalStudyMinutes, profile.xpPoints, updateProfile]);

  const setPreset = (mins: number) => {
    setRunning(false);
    setFocusMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const avgScore =
    records.length > 0
      ? Math.round(records.reduce((sum, r) => sum + r.percentage, 0) / records.length)
      : null;
  const classHomework = teacherHomework.filter((h) => h.classLevel === profile.classLevel);
  const motivation = MOTIVATIONS[new Date().getDay() % MOTIVATIONS.length];

  const totalSeconds = focusMinutes * 60;
  const progress = Math.min(1, Math.max(0, 1 - secondsLeft / totalSeconds));
  const ringRadius = 62;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Split */}
      <section className="card-surface rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <AppIcon size="sm" className="rounded-lg shadow-xs ring-1 ring-slate-200/70" />
              <p className="text-xs font-semibold text-[#0B57D0]">
                {profile.classLevel} · Nigerian Basic Education Curriculum
              </p>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#04276B] tracking-tight leading-[1.15] text-balance">
              Welcome{profile.firstName ? `, ${profile.firstName}` : ''}. Let’s learn smarter today.
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2.5 max-w-xl leading-relaxed">
              Learn smarter. Study better. Achieve excellence. Direct answers, assignments, and BECE prep synced privately to your cloud.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveNav('tutor')}
              className="min-h-[46px] inline-flex items-center gap-2 px-5 rounded-xl bg-[#04276B] text-white text-sm font-semibold hover:bg-[#0B57D0] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer m3-touch shadow-sm shadow-[#04276B]/20"
            >
              Ask AI Tutor
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveNav('assignments')}
              className="min-h-[46px] inline-flex items-center gap-2 px-5 rounded-xl bg-white border border-slate-300/90 text-[#04276B] text-sm font-semibold hover:bg-slate-50 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer m3-touch"
            >
              Assignment Helper
            </button>
            {!profile.onboardingCompleted && (
              <button
                type="button"
                onClick={() => setShowOnboarding(true)}
                className="min-h-[46px] inline-flex items-center gap-1.5 px-4 rounded-xl bg-amber-50 border border-amber-200/80 text-sm font-semibold text-amber-800 hover:bg-amber-100/70 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer m3-touch"
              >
                <UserPlus className="w-4 h-4" />
                Complete Setup
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[210px] lg:min-h-0 bg-[#04276B]">
          <SafeImage
            src={IMAGE_PATHS.hero}
            alt="Nigerian junior secondary school students studying together happily with notebooks and tablet"
            fallbackTitle="SMARTSTUDY Learning Companion"
            className="w-full h-full object-cover"
          />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white/30 to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Real-Data KPI Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="card-surface rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 text-[#EA580C]" />
          </div>
          <div className="min-w-0">
            <p className="text-[11.5px] font-medium text-slate-500">Study Streak</p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#04276B] tabular-nums leading-tight mt-0.5">
              {profile.streakDays || 0}d
            </p>
          </div>
        </div>
        <div className="card-surface rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-[#15803D]" />
          </div>
          <div className="min-w-0">
            <p className="text-[11.5px] font-medium text-slate-500">Mastered</p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#04276B] tabular-nums leading-tight mt-0.5">
              {masteredTopicIds.length}
            </p>
          </div>
        </div>
        <div className="card-surface rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-[#0284C7]" />
          </div>
          <div className="min-w-0">
            <p className="text-[11.5px] font-medium text-slate-500">Study Time</p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#04276B] tabular-nums leading-tight mt-0.5">
              {profile.totalStudyMinutes || 0}m
            </p>
          </div>
        </div>
        <div className="card-surface rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5 text-[#04276B]" />
          </div>
          <div className="min-w-0">
            <p className="text-[11.5px] font-medium text-slate-500 truncate">
              {avgScore !== null ? 'Quiz Average' : 'Points'}
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#04276B] tabular-nums leading-tight mt-0.5">
              {avgScore !== null ? `${avgScore}%` : profile.xpPoints || 0}
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Workspace: Daily Challenges & Focus Timer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        <div className="lg:col-span-7 card-surface rounded-3xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#04276B]">Daily Study Challenges</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {completedChallengesToday.length} of {DAILY_CHALLENGES.length} completed today · Builds steady reading habits
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveNav('progress')}
              className="min-h-[36px] px-3 rounded-lg text-xs font-semibold text-[#0B57D0] hover:bg-blue-50 whitespace-nowrap cursor-pointer transition-colors"
            >
              View Progress
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {DAILY_CHALLENGES.map((ch) => {
              const done = completedChallengesToday.includes(ch.id);
              return (
                <div key={ch.id} className="py-2.5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => void toggleChallengeDone(ch.id, ch.xp)}
                    className="min-h-[44px] flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer rounded-xl px-1.5 -mx-1.5 hover:bg-slate-50 transition-colors"
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className={`text-sm font-medium leading-snug ${done ? 'line-through text-slate-400' : 'text-[#0B2545]'}`}>
                        {ch.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {ch.subject} · +{ch.xp} points
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveNav(ch.target)}
                    className="min-h-[36px] px-3.5 rounded-xl border border-slate-200/90 text-xs font-semibold text-[#04276B] hover:bg-[#04276B] hover:text-white hover:border-[#04276B] whitespace-nowrap shrink-0 cursor-pointer transition-all"
                  >
                    Go
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-[#F3F6FB] border border-slate-200/60 flex items-start gap-3">
            <span className="w-7 h-7 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-[#0B57D0]" />
            </span>
            <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">{motivation}</p>
          </div>
        </div>

        {/* Focus Study Timer */}
        <div className="lg:col-span-5 card-surface rounded-3xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#04276B]">Focus Study Timer</h2>
            <p className="text-xs text-slate-500 mt-0.5">Short, distraction-free sessions for stronger retention.</p>
          </div>

          <div className="relative flex flex-col items-center justify-center py-4 bg-[#F3F6FB] border border-slate-200/60 rounded-2xl">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 144 144" aria-hidden="true">
                <circle
                  cx="72"
                  cy="72"
                  r={ringRadius}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="8"
                />
                <circle
                  cx="72"
                  cy="72"
                  r={ringRadius}
                  fill="none"
                  stroke={running ? '#EA580C' : '#04276B'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-[stroke-dashoffset,stroke] duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-mono text-3xl font-bold text-[#04276B] tabular-nums tracking-tight">
                  {mm}:{ss}
                </p>
                <p className="text-[10.5px] font-medium text-slate-500 mt-1">
                  {running ? 'Focusing' : `${focusMinutes}m preset`}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[20, 25, 30, 45].map((mins) => (
              <button
                type="button"
                key={mins}
                onClick={() => setPreset(mins)}
                className={`min-h-[40px] rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  focusMinutes === mins
                    ? 'bg-[#04276B] border-[#04276B] text-white shadow-xs'
                    : 'bg-white border-slate-200/90 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] text-white text-sm font-semibold hover:bg-orange-700 active:scale-[0.985] transition-all cursor-pointer shadow-xs"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {running ? 'Pause' : 'Start Focus'}
            </button>
            <button
              type="button"
              onClick={() => setPreset(focusMinutes)}
              className="min-h-[46px] min-w-[46px] flex items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50 active:scale-[0.96] transition-all cursor-pointer"
              aria-label="Reset timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {classHomework.length > 0 && (
            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs font-semibold text-[#04276B] mb-1">
                New Teacher Homework ({profile.classLevel})
              </p>
              <p className="text-xs text-slate-600">
                {classHomework[0].subjectName}: {classHomework[0].title} · Due {classHomework[0].dueDate}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Mastery Centres (Using our 3 generated illustrations) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-[#0B2545]">Core Mastery Centres</h2>
          <button
            onClick={() => setActiveNav('subjects')}
            className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap cursor-pointer"
          >
            All 17 Subjects
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'Mathematics Master Centre',
              desc: 'Formulas, step-by-step worked examples, ratio sandbox, and daily Maths challenges.',
              meta: `${profile.classLevel} · Core Subject`,
              img: IMAGE_PATHS.maths,
              nav: 'maths' as NavSection,
            },
            {
              title: 'English Improvement Centre',
              desc: '5 Words of the Day, grammar, spelling, essay coach, comprehension, and oral English.',
              meta: `${profile.classLevel} · Writing & Oral`,
              img: IMAGE_PATHS.english,
              nav: 'english' as NavSection,
            },
            {
              title: 'Basic Science & Technology',
              desc: 'Clear textbook diagrams, everyday Nigerian examples, and hands-on concept reviews.',
              meta: `${profile.classLevel} · Visual Diagrams`,
              img: IMAGE_PATHS.science,
              nav: 'subjects' as NavSection,
            },
          ].map((card) => (
            <button
              type="button"
              key={card.title}
              onClick={() => setActiveNav(card.nav)}
              className="group text-left card-interactive rounded-3xl overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="h-44 w-full overflow-hidden bg-slate-100">
                <SafeImage
                  src={card.img}
                  alt={card.title}
                  fallbackTitle={card.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">{card.meta}</p>
                  <h3 className="font-display text-base font-bold text-[#04276B] group-hover:text-[#0B57D0] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-1.5 leading-relaxed">{card.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B57D0]">
                  Open Centre <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
