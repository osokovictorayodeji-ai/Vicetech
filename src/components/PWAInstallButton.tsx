import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'banner' | 'card';
  className?: string;
}

export function PWAInstallButton({
  variant = 'compact',
  className = '',
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  const handlePress = async () => {
    const outcome = await install();
    if (outcome === 'manual') {
      setShowGuide(true);
    }
  };

  if (isInstalled && variant !== 'card') {
    return null;
  }

  return (
    <>
      {variant === 'compact' && (
        <button
          type="button"
          onClick={handlePress}
          aria-label="Install SmartStudy app"
          className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl bg-[#04276B] text-white text-xs font-semibold tracking-tight hover:bg-[#0B57D0] active:scale-[0.98] transition-all cursor-pointer shadow-xs ${className}`}
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{isInstallable ? 'Install App' : 'Get App'}</span>
        </button>
      )}

      {variant === 'banner' && (
        <button
          type="button"
          onClick={handlePress}
          className={`w-full flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-[#04276B] to-[#0B57D0] text-white text-left shadow-sm hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer ${className}`}
        >
          <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold leading-tight">Install SmartStudy App</p>
            <p className="text-[11.5px] text-blue-100 leading-snug mt-0.5 truncate">
              Full-screen app experience with offline access
            </p>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white text-[#04276B] text-xs font-bold">
            <Download className="w-3.5 h-3.5" />
            Install
          </span>
        </button>
      )}

      {variant === 'card' && (
        <div
          className={`card-surface rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 ${className}`}
        >
          <div className="flex items-center gap-3.5 flex-1 min-w-0">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                isInstalled
                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/70'
                  : 'bg-[#04276B]/8 text-[#04276B] border border-[#04276B]/15'
              }`}
            >
              {isInstalled ? (
                <CheckCircle2 className="w-6 h-6" />
              ) : (
                <Smartphone className="w-6 h-6" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-[15px] font-bold text-slate-900 leading-tight">
                {isInstalled ? 'Installed as an App' : 'Install SmartStudy on This Device'}
              </h3>
              <p className="text-[13px] text-slate-500 mt-0.5 leading-snug">
                {isInstalled
                  ? 'SmartStudy is running in full-screen app mode with offline caching enabled.'
                  : 'Launch directly from your home screen in full-screen mode without browser bars.'}
              </p>
            </div>
          </div>
          {!isInstalled && (
            <button
              type="button"
              onClick={handlePress}
              className="shrink-0 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#04276B] text-white text-sm font-semibold hover:bg-[#0B57D0] active:scale-[0.98] transition-all cursor-pointer shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Install App</span>
            </button>
          )}
        </div>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-0 sm:p-4"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
        >
          <div
            className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200/80 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-4 sm:hidden" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="install-guide-title"
                  className="text-lg font-bold text-slate-900 tracking-tight"
                >
                  Install SmartStudy App
                </h2>
                <p className="text-[13px] text-slate-500 mt-1 leading-snug">
                  Add SmartStudy to your home screen so it opens full-screen like a native app.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install guide"
                className="w-9 h-9 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200/80 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {isIOS ? (
                <>
                  <StepRow
                    number={1}
                    icon={<Share className="w-4 h-4 text-[#0B57D0]" />}
                    title="Tap the Share button"
                    detail="Find the square with an upward arrow in Safari's bottom bar."
                  />
                  <StepRow
                    number={2}
                    icon={<PlusSquare className="w-4 h-4 text-[#0B57D0]" />}
                    title='Choose "Add to Home Screen"'
                    detail="Scroll down the share sheet and tap Add to Home Screen."
                  />
                  <StepRow
                    number={3}
                    icon={<CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    title='Tap "Add" to finish'
                    detail="Open SmartStudy from your home screen for full-screen study mode."
                  />
                </>
              ) : (
                <>
                  <StepRow
                    number={1}
                    icon={<MoreVertical className="w-4 h-4 text-[#0B57D0]" />}
                    title="Open your browser menu"
                    detail="Tap the three-dot menu icon in the top-right corner of Chrome or Edge."
                  />
                  <StepRow
                    number={2}
                    icon={<Download className="w-4 h-4 text-[#0B57D0]" />}
                    title='Tap "Install app" or "Add to Home screen"'
                    detail="Confirm when prompted to place the SmartStudy icon on your device."
                  />
                  <StepRow
                    number={3}
                    icon={<Smartphone className="w-4 h-4 text-emerald-600" />}
                    title="Launch from your home screen"
                    detail="Enjoy full-screen navigation, faster startup, and offline study notes."
                  />
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full min-h-[46px] rounded-xl bg-[#04276B] text-white text-sm font-semibold hover:bg-[#0B57D0] active:scale-[0.99] transition-all cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function StepRow({
  number,
  icon,
  title,
  detail,
}: {
  number: number;
  icon: React.ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
      <div className="w-7 h-7 rounded-lg bg-white border border-slate-200/90 flex items-center justify-center text-xs font-bold text-slate-700 shrink-0 mt-0.5">
        {number}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          {icon}
          <p className="text-[13.5px] font-semibold text-slate-900 leading-tight">{title}</p>
        </div>
        <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">{detail}</p>
      </div>
    </div>
  );
}
