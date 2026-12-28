import { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/curriculum';
import { DIAGNOSTIC_QUESTIONS } from '../data/questions';
import { NIGERIAN_STATES, type ClassLevel, type LearningStyle } from '../types';
import { AppIcon } from './VisualAssets';

export function OnboardingModal() {
  const { profile, updateProfile, addStudyRecord, setShowOnboarding, notify } = useApp();
  const [step, setStep] = useState<'profile' | 'diagnostic' | 'summary'>('profile');

  const [firstName, setFirstName] = useState(profile.firstName || '');
  const [classLevel, setClassLevel] = useState<ClassLevel>(profile.classLevel);
  const [schoolName, setSchoolName] = useState(profile.schoolName || '');
  const [stateName, setStateName] = useState(profile.state || 'Lagos');
  const [learningStyle, setLearningStyle] = useState<LearningStyle>(profile.learningStyle || 'Visual');
  const [dailyMinutes, setDailyMinutes] = useState(profile.dailyStudyMinutes || 60);
  const [strengths, setStrengths] = useState<string[]>(profile.strengths || []);
  const [weakSubjects, setWeakSubjects] = useState<string[]>(profile.weakSubjects || []);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [diagResult, setDiagResult] = useState<{
    score: number;
    total: number;
    summary: string;
    strongAreas: string[];
    weakAreas: string[];
  } | null>(null);

  const toggleItem = (id: string, list: string[], setter: (v: string[]) => void) => {
    if (list.includes(id)) setter(list.filter((x) => x !== id));
    else if (list.length < 6) setter([...list, id]);
  };

  const handleSaveProfile = async (goDiagnostic: boolean) => {
    if (!firstName.trim()) {
      notify('Please enter your first name to personalize SMARTSTUDY.', 'error');
      return;
    }
    await updateProfile({
      firstName: firstName.trim(),
      classLevel,
      schoolName: schoolName.trim(),
      state: stateName,
      learningStyle,
      dailyStudyMinutes: dailyMinutes,
      strengths,
      weakSubjects,
      onboardingCompleted: !goDiagnostic,
    });
    if (goDiagnostic) setStep('diagnostic');
    else {
      notify(`Welcome, ${firstName.trim()}! Your ${classLevel} learning space is ready.`, 'success');
      setShowOnboarding(false);
    }
  };

  const handleFinishDiagnostic = async () => {
    let correct = 0;
    const perSubject: Record<string, { ok: number; total: number }> = {};
    for (const q of DIAGNOSTIC_QUESTIONS) {
      if (!perSubject[q.subject]) perSubject[q.subject] = { ok: 0, total: 0 };
      perSubject[q.subject].total += 1;
      if (answers[q.id] === q.correct) {
        correct += 1;
        perSubject[q.subject].ok += 1;
      }
    }
    const strongAreas = Object.entries(perSubject).filter(([, v]) => v.ok === v.total).map(([k]) => k);
    const weakAreas = Object.entries(perSubject).filter(([, v]) => v.ok < v.total).map(([k]) => k);
    const pct = Math.round((correct / DIAGNOSTIC_QUESTIONS.length) * 100);
    const summary = `Diagnostic check complete (${correct}/${DIAGNOSTIC_QUESTIONS.length}, ${pct}%). ${
      strongAreas.length ? `Strong start in ${strongAreas.join(', ')}. ` : ''
    }${weakAreas.length ? `Recommended extra focus on ${weakAreas.join(', ')} with ${dailyMinutes} min/day.` : 'Great balanced foundation across core subjects!'}`;

    setDiagResult({ score: correct, total: DIAGNOSTIC_QUESTIONS.length, summary, strongAreas, weakAreas });
    await updateProfile({
      onboardingCompleted: true,
      diagnosticSummary: summary,
    });
    await addStudyRecord({
      recordType: 'diagnostic',
      subjectId: 'general',
      subjectName: 'Diagnostic Check',
      classLevel,
      topicTitle: 'Initial Academic Assessment',
      score: correct,
      totalMarks: DIAGNOSTIC_QUESTIONS.length,
      percentage: pct,
      grade: pct >= 80 ? 'A1' : pct >= 60 ? 'B3' : 'C6',
      durationMinutes: 5,
      weakTopics: weakAreas,
      summary,
    });
    setStep('summary');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B2545]/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-start gap-3">
            <AppIcon size="lg" className="shadow-xs ring-1 ring-slate-200/70 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-[#0284C7] mb-1">
                {step === 'profile' ? 'Step 1 of 2 · Personalize Your Companion' : step === 'diagnostic' ? 'Step 2 of 2 · Quick Diagnostic Check' : 'Your Personalized Plan is Ready'}
              </p>
              <h2 className="text-2xl font-bold text-[#0B2545]">
                {step === 'profile' ? 'Tell us about your learning goals' : step === 'diagnostic' ? 'Let’s find your strengths' : `Welcome, ${firstName || profile.firstName}!`}
              </h2>
            </div>
          </div>
          <button
            onClick={() => setShowOnboarding(false)}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Close setup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'profile' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">First Name *</label>
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="e.g., Zainab, Chidi, Tunde"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Your Class *</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['JSS 1', 'JSS 2', 'JSS 3'] as ClassLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setClassLevel(lvl)}
                      className={`py-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        classLevel === lvl
                          ? 'bg-[#0F3A73] border-[#0F3A73] text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">School Name (Optional)</label>
                <input
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="e.g., Unity Secondary School"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">State</label>
                <select
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Preferred Learning Style</label>
                <select
                  value={learningStyle}
                  onChange={(e) => setLearningStyle(e.target.value as LearningStyle)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {(['Visual', 'Auditory', 'Reading/Writing', 'Hands-on Practice'] as LearningStyle[]).map((ls) => (
                    <option key={ls} value={ls}>{ls}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Daily Study Time: <span className="text-[#0F3A73] tabular-nums">{dailyMinutes} mins</span>
                </label>
                <input
                  type="range"
                  min={20}
                  max={180}
                  step={10}
                  value={dailyMinutes}
                  onChange={(e) => setDailyMinutes(Number(e.target.value))}
                  className="w-full accent-[#0284C7] mt-2"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">Your Strongest Subjects (select up to 6)</label>
              <div className="flex flex-wrap gap-1.5">
                {SUBJECTS.slice(0, 12).map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => toggleItem(sub.id, strengths, setStrengths)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      strengths.includes(sub.id)
                        ? 'bg-emerald-50 border-emerald-400 text-[#15803D]'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {sub.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">Subjects You Find Difficult (we’ll give extra support)</label>
              <div className="flex flex-wrap gap-1.5">
                {SUBJECTS.slice(0, 12).map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => toggleItem(sub.id, weakSubjects, setWeakSubjects)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      weakSubjects.includes(sub.id)
                        ? 'bg-orange-50 border-orange-400 text-[#C2410C]'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {sub.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => void handleSaveProfile(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] transition-colors cursor-pointer"
              >
                Continue to Quick Diagnostic
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => void handleSaveProfile(false)}
                className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Skip for now
              </button>
            </div>
          </div>
        )}

        {step === 'diagnostic' && (
          <div className="space-y-5">
            <p className="text-sm text-slate-600">
              Answer 6 quick questions so SMARTSTUDY can identify your strong areas, knowledge gaps, and best starting lessons. No pressure—this helps us teach you better!
            </p>
            <div className="space-y-4">
              {DIAGNOSTIC_QUESTIONS.map((q, idx) => (
                <div key={q.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-semibold text-[#0284C7] mb-1">{q.subject} · Question {idx + 1}</p>
                  <p className="text-sm font-semibold text-[#0B2545] mb-3">{q.prompt}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                        className={`text-left px-3.5 py-2 rounded-lg text-sm border transition-colors cursor-pointer ${
                          answers[q.id] === opt
                            ? 'bg-[#0F3A73] border-[#0F3A73] text-white font-medium'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-sky-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep('profile')}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#0B2545] cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => void handleFinishDiagnostic()}
                disabled={Object.keys(answers).length < DIAGNOSTIC_QUESTIONS.length}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-orange-700 disabled:opacity-50 transition-colors cursor-pointer"
              >
                See My Personalized Plan
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 'summary' && diagResult && (
          <div className="space-y-5 text-center py-2">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#15803D] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-3xl font-bold text-[#0B2545] tabular-nums">
              {diagResult.score} / {diagResult.total}
            </p>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">{diagResult.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-lg mx-auto pt-2">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-xs font-semibold text-[#15803D] mb-1">Strong Areas</p>
                <p className="text-sm text-[#0B2545]">
                  {diagResult.strongAreas.length ? diagResult.strongAreas.join(', ') : 'Building steadily across subjects!'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-orange-50 border border-orange-200">
                <p className="text-xs font-semibold text-[#C2410C] mb-1">Focus Priority</p>
                <p className="text-sm text-[#0B2545]">
                  {diagResult.weakAreas.length ? diagResult.weakAreas.join(', ') : 'Ready for challenging practice!'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowOnboarding(false)}
              className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] transition-colors cursor-pointer"
            >
              Start Learning Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
