import { useState } from 'react';
import { Check, LogOut, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NIGERIAN_STATES, type ClassLevel, type LearningStyle, type SubscriptionPlan } from '../types';
import { AppIcon } from './VisualAssets';
import { PWAInstallButton } from './PWAInstallButton';

const PLANS: Array<{ name: SubscriptionPlan; price: string; cycle: string; features: string[] }> = [
  {
    name: 'Free',
    price: '₦0',
    cycle: 'Forever',
    features: ['All JSS 1–3 core lessons', 'Daily quizzes & word builder', 'Standard AI tutoring', 'Basic timetable & progress'],
  },
  {
    name: 'Premium',
    price: '₦2,500',
    cycle: 'per month',
    features: ['Extended AI tutoring & photo OCR', 'Unlimited revision notes & PDF export', 'Voice read-aloud lessons', 'Advanced mock exam analytics'],
  },
  {
    name: 'Family',
    price: '₦5,000',
    cycle: 'per month · up to 4 learners',
    features: ['Multiple student profiles', 'Parent dashboard & reports', 'Screen-time & schedule controls', 'Offline lesson bundles'],
  },
  {
    name: 'School',
    price: 'Custom',
    cycle: 'per term / school license',
    features: ['Multiple JSS classrooms', 'Teacher homework & exam tools', 'School-wide analytics', 'Curriculum topic updates'],
  },
];

export function ProfileView() {
  const {
    user,
    profile,
    isAdmin,
    signOutUser,
    updateProfile,
    setShowOnboarding,
    setActiveNav,
    notify,
  } = useApp();

  const [firstName, setFirstName] = useState(profile.firstName);
  const [schoolName, setSchoolName] = useState(profile.schoolName || '');
  const [stateName, setStateName] = useState(profile.state || 'Lagos');
  const [classLevel, setClassLevel] = useState<ClassLevel>(profile.classLevel);
  const [learningStyle, setLearningStyle] = useState<LearningStyle>(profile.learningStyle || 'Visual');
  const [dailyMinutes, setDailyMinutes] = useState(profile.dailyStudyMinutes || 60);
  const [parentEmail, setParentEmail] = useState(profile.parentEmail || '');

  const handleSave = async () => {
    await updateProfile({
      firstName,
      schoolName,
      state: stateName,
      classLevel,
      learningStyle,
      dailyStudyMinutes: dailyMinutes,
      parentEmail,
    });
    notify('Profile updated successfully!', 'success');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <AppIcon size="lg" className="shadow-xs ring-1 ring-slate-200/70" />
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B2545]">Profile & Personal Cloud</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {user?.email} · Private isolated cloud storage{isAdmin ? ' · Administrator' : ''}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void signOutUser()}
          className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full border border-red-200 bg-red-50 text-xs font-semibold text-red-700 hover:bg-red-100 active:scale-95 transition-all cursor-pointer m3-touch"
        >
          <LogOut className="w-4 h-4" /> Sign Out / Switch Account
        </button>
      </div>

      {/* Install as Native App */}
      <PWAInstallButton variant="card" />

      {/* Personalization & Class Promotion */}
      <div className="card-surface rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[#04276B]">Academic Profile & Class Promotion</h2>
          <button
            type="button"
            onClick={() => setShowOnboarding(true)}
            className="text-xs font-semibold text-[#0B57D0] hover:underline cursor-pointer"
          >
            Retake Diagnostic Check
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">First Name</label>
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300/90 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B57D0]/25 focus:border-[#0B57D0]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Current Class (Promote Anytime)</label>
            <select
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value as ClassLevel)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300/90 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B57D0]/25 focus:border-[#0B57D0]"
            >
              <option value="JSS 1">JSS 1</option>
              <option value="JSS 2">JSS 2</option>
              <option value="JSS 3">JSS 3</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">School Name (Optional)</label>
            <input
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300/90 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B57D0]/25 focus:border-[#0B57D0]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">State</label>
            <select
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300/90 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B57D0]/25 focus:border-[#0B57D0]"
            >
              {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Preferred Learning Style</label>
            <select
              value={learningStyle}
              onChange={(e) => setLearningStyle(e.target.value as LearningStyle)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300/90 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B57D0]/25 focus:border-[#0B57D0]"
            >
              {(['Visual', 'Auditory', 'Reading/Writing', 'Hands-on Practice'] as LearningStyle[]).map((ls) => (
                <option key={ls} value={ls}>{ls}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Parent/Guardian Email (Optional)</label>
            <input
              value={parentEmail}
              onChange={(e) => setParentEmail(e.target.value)}
              placeholder="parent@example.com"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300/90 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B57D0]/25 focus:border-[#0B57D0]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <label className="inline-flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(profile.lowDataMode)}
              onChange={(e) => void updateProfile({ lowDataMode: e.target.checked })}
              className="w-4 h-4 accent-[#15803D] rounded"
            />
            Low-data mode (saves internet data when reading offline notes)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-500 tabular-nums">Daily Goal: {dailyMinutes} min</span>
            <input
              type="range"
              min={20}
              max={180}
              step={10}
              value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Number(e.target.value))}
              className="w-28 accent-[#0B57D0]"
            />
            <button
              type="button"
              onClick={() => void handleSave()}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-xl bg-[#04276B] text-white text-xs font-semibold hover:bg-[#0B57D0] active:scale-[0.98] transition-all cursor-pointer shadow-xs"
            >
              <UserCheck className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Role Dashboards Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Parent / Guardian Dashboard', desc: 'Review study consistency, screen-time limits, and weekly reports.', nav: 'parent' as const },
          { label: 'Teacher Dashboard', desc: 'Post class homework and generate AI exam questions & marking guides.', nav: 'teacher' as const },
          { label: 'Administrator Panel', desc: 'Manage curriculum topics across JSS 1–3 and inspect content.', nav: 'admin' as const },
        ].map((item) => (
          <button
            type="button"
            key={item.nav}
            onClick={() => setActiveNav(item.nav)}
            className="text-left card-interactive rounded-2xl p-5 cursor-pointer"
          >
            <h3 className="font-display text-sm font-bold text-[#04276B]">{item.label}</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
          </button>
        ))}
      </div>

      {/* Transparent Subscription Plans (Informational Preview) */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#0B2545]">Plans & Pricing (Nigerian Naira)</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Online payment checkout is not yet enabled in this release. All core learning and child-safety features remain available.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLANS.map((pl) => (
            <div key={pl.name} className={`bg-white border rounded-xl p-5 space-y-3 ${profile.plan === pl.name ? 'border-[#0F3A73]' : 'border-slate-200'}`}>
              <div>
                <p className="text-xs font-bold text-[#0284C7]">{pl.name}</p>
                <p className="text-2xl font-extrabold text-[#0B2545] mt-1 tabular-nums">{pl.price}</p>
                <p className="text-[11px] text-slate-500">{pl.cycle}</p>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {pl.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
