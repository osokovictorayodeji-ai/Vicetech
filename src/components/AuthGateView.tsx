import { BookOpen, Cloud, FileText, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppIcon, IMAGE_PATHS } from './VisualAssets';
import { PWAInstallButton } from './PWAInstallButton';
import { OfflineIndicator } from './OfflineIndicator';

export function AuthGateView() {
  const { signInWithGoogle, authReady } = useApp();

  return (
    <div className="min-h-dvh bg-[#F3F6FB] flex flex-col pt-safe pb-safe">
      {/* Crisp native-style top header */}
      <header className="px-4 sm:px-8 h-14 flex items-center justify-between max-w-6xl w-full mx-auto app-chrome">
        <div className="flex items-center gap-2.5">
          <AppIcon size="sm" className="rounded-lg shadow-xs ring-1 ring-slate-200/60" />
          <span className="font-display font-extrabold text-[#04276B] tracking-tight text-base">
            SMARTSTUDY
          </span>
        </div>
        <PWAInstallButton variant="compact" />
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-5 sm:py-10">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Visual Hero Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-3xl overflow-hidden bg-[#04276B] shadow-lg shadow-[#04276B]/12 aspect-[16/10] sm:aspect-[16/9] border border-slate-200/50">
              <img
                src={IMAGE_PATHS.hero}
                alt="Nigerian Junior Secondary School students learning with SmartStudy"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04276B]/90 via-[#04276B]/25 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-200 mb-1.5">
                  JSS 1 · JSS 2 · JSS 3
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold leading-snug text-balance">
                  Learn Smarter. Study Better. Achieve Excellence.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { icon: BookOpen, label: '17 Subjects' },
                { icon: Sparkles, label: 'Direct AI Tutor' },
                { icon: FileText, label: 'OCR Homework' },
                { icon: GraduationCap, label: 'BECE Prep' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="card-surface rounded-2xl px-3 py-3.5 flex flex-col items-center justify-center gap-1.5 text-center"
                >
                  <span className="w-8 h-8 rounded-xl bg-[#0B57D0]/8 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#0B57D0]" />
                  </span>
                  <span className="text-xs font-semibold text-slate-700">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Native Material 3 Sign-In & Registration Card */}
          <div className="lg:col-span-6 space-y-3">
            <div className="card-surface rounded-[28px] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col items-center text-center space-y-3">
                <AppIcon size="xl" className="rounded-[20px] shadow-md shadow-[#04276B]/15 ring-1 ring-slate-200/70" />
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#04276B] tracking-tight">
                    Sign in to SmartStudy
                  </h1>
                  <p className="text-sm text-slate-600 mt-1.5 max-w-sm mx-auto leading-relaxed">
                    Every lesson note, assignment, study plan, and exam score stays privately synced in your own cloud space.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  disabled={!authReady}
                  onClick={() => void signInWithGoogle()}
                  className="w-full min-h-[52px] rounded-2xl bg-[#04276B] hover:bg-[#0B57D0] active:scale-[0.985] disabled:opacity-60 text-white font-semibold text-sm sm:text-[15px] px-6 flex items-center justify-center gap-3 shadow-md shadow-[#04276B]/20 transition-all cursor-pointer app-chrome"
                >
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.84Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.29 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.28a12 12 0 0 0 0 10.78l4.01-3.1Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4.01 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
                      />
                    </svg>
                  </span>
                  Continue with Google
                </button>
                <p className="text-center text-xs text-slate-500">
                  New students complete a quick class &amp; subject setup right after sign-in.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#E8F0FE] text-[#0B57D0] flex items-center justify-center shrink-0">
                    <Cloud className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Private Per-User Cloud Database</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-snug">Your study history, flashcards, and notes stay tied strictly to your account.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Safe for Shared Devices</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-snug">Signing out clears your session cleanly so siblings never mix study records.</p>
                  </div>
                </div>
              </div>
            </div>

            <PWAInstallButton variant="banner" className="sm:hidden" />
          </div>
        </div>
      </main>

      <OfflineIndicator />
    </div>
  );
}
