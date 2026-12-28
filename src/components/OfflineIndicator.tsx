import { Wifi, WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface OfflineIndicatorProps {
  /** Use true inside main layout where a mobile bottom navigation bar is present. */
  hasBottomNav?: boolean;
}

export function OfflineIndicator({ hasBottomNav = false }: OfflineIndicatorProps) {
  const { isOnline, justReconnected } = useOnlineStatus();

  if (isOnline && !justReconnected) return null;

  const bottomClass = hasBottomNav
    ? 'bottom-[calc(72px+env(safe-area-inset-bottom))] lg:bottom-5'
    : 'bottom-[calc(20px+env(safe-area-inset-bottom))]';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed left-1/2 -translate-x-1/2 z-[75] pointer-events-none px-4 w-full max-w-sm flex justify-center ${bottomClass}`}
    >
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold shadow-lg border backdrop-blur-md transition-all ${
          isOnline
            ? 'bg-emerald-600 text-white border-emerald-500/40'
            : 'bg-slate-900 text-white border-slate-700/80'
        }`}
      >
        {isOnline ? (
          <>
            <Wifi className="w-3.5 h-3.5 shrink-0" />
            <span>Back online · Syncing with cloud</span>
          </>
        ) : (
          <>
            <WifiOff className="w-3.5 h-3.5 shrink-0 text-amber-300" />
            <span>Offline · Saved lessons still work</span>
          </>
        )}
      </div>
    </div>
  );
}
