import React, { useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Calculator,
  CalendarClock,
  ClipboardCheck,
  Cloud,
  FileText,
  Gamepad2,
  GraduationCap,
  HeartHandshake,
  Home,
  Layers,
  Library,
  LogOut,
  Menu,
  Shield,
  Sparkles,
  User,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { NavSection } from '../types';
import { AppIcon } from './VisualAssets';
import { OfflineIndicator } from './OfflineIndicator';
import { PWAInstallButton } from './PWAInstallButton';

const PRIMARY_NAV: Array<{ id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'tutor', label: 'AI Tutor', icon: Bot },
  { id: 'assignments', label: 'Assignments', icon: ClipboardCheck },
  { id: 'exams', label: 'Exams', icon: GraduationCap },
  { id: 'study-plan', label: 'Study Plan', icon: CalendarClock },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
  { id: 'profile', label: 'Profile', icon: User },
];

const HUB_NAV: Array<{ id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'maths', label: 'Maths Centre', icon: Calculator },
  { id: 'english', label: 'English Centre', icon: Sparkles },
  { id: 'notes', label: 'Revision Notes', icon: FileText },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'library', label: 'Study Library', icon: Library },
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'counsellor', label: 'Counsellor', icon: HeartHandshake },
];

const ROLE_NAV: Array<{ id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'parent', label: 'Parent View', icon: Users },
  { id: 'teacher', label: 'Teacher View', icon: GraduationCap },
  { id: 'admin', label: 'Admin Panel', icon: Shield },
];

const VIEW_TITLES: Record<NavSection, string> = {
  home: 'SMARTSTUDY',
  subjects: 'Subjects',
  tutor: 'AI Tutor',
  assignments: 'Assignments',
  exams: 'Exams & BECE',
  'study-plan': 'Study Plan',
  progress: 'My Progress',
  profile: 'Profile',
  maths: 'Maths Centre',
  english: 'English Centre',
  notes: 'Revision Notes',
  flashcards: 'Flashcards',
  library: 'Study Library',
  games: 'Learning Games',
  counsellor: 'Counsellor',
  parent: 'Parent View',
  teacher: 'Teacher View',
  admin: 'Admin Panel',
};

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    user,
    activeNav,
    setActiveNav,
    profile,
    isOnline,
    pendingSyncCount,
    notifications,
    markAllNotificationsRead,
    signOutUser,
    toasts,
  } = useApp();

  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const pageTitle = VIEW_TITLES[activeNav] || 'SMARTSTUDY';
  const initials = (profile.firstName || user?.displayName || 'S').slice(0, 1).toUpperCase();

  const goTo = (id: NavSection) => {
    setActiveNav(id);
    setMobileSheetOpen(false);
    setNotifOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-[#F3F6FB] text-[#0B2545] flex">
      {/* Desktop Material 3 Navigation Drawer */}
      <aside className="hidden lg:flex flex-col w-68 shrink-0 bg-white border-r border-slate-200/75 sticky top-0 h-dvh overflow-y-auto no-print px-3 py-4 app-chrome">
        <div className="px-3 pb-4 mb-2 border-b border-slate-200/70">
          <button
            type="button"
            onClick={() => goTo('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer m3-touch active:scale-[0.98] transition-transform"
          >
            <AppIcon size="md" className="rounded-xl shadow-xs ring-1 ring-slate-200/70" />
            <div className="min-w-0">
              <span className="font-display text-lg font-extrabold tracking-tight text-[#0B2545] block leading-none">
                SMARTSTUDY
              </span>
              <span className="text-[11px] font-medium text-slate-500 block mt-1">
                {profile.classLevel} · Personal Cloud
              </span>
            </div>
          </button>
        </div>

        <nav className="flex-1 space-y-5">
          <div>
            <p className="px-3.5 mb-1.5 text-[11px] font-semibold text-slate-500">Main</p>
            <div className="space-y-0.5">
              {PRIMARY_NAV.map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => goTo(item.id)}
                    className={`w-full min-h-[42px] flex items-center gap-3 px-3.5 rounded-full text-sm transition-all cursor-pointer m3-touch active:scale-[0.98] ${
                      active
                        ? 'bg-[#D3E3FD] text-[#0B3B8C] font-semibold'
                        : 'text-slate-700 hover:bg-slate-200/60 font-medium'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="px-3.5 mb-1.5 text-[11px] font-semibold text-slate-500">Learning Hubs</p>
            <div className="space-y-0.5">
              {HUB_NAV.map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => goTo(item.id)}
                    className={`w-full min-h-[40px] flex items-center gap-3 px-3.5 rounded-full text-sm transition-all cursor-pointer m3-touch active:scale-[0.98] ${
                      active
                        ? 'bg-[#C2E7FF] text-[#004A77] font-semibold'
                        : 'text-slate-700 hover:bg-slate-200/60 font-medium'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="px-3.5 mb-1.5 text-[11px] font-semibold text-slate-500">Portals</p>
            <div className="space-y-0.5">
              {ROLE_NAV.map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => goTo(item.id)}
                    className={`w-full min-h-[40px] flex items-center gap-3 px-3.5 rounded-full text-sm transition-all cursor-pointer m3-touch active:scale-[0.98] ${
                      active
                        ? 'bg-[#FFDBC9] text-[#7A2E0B] font-semibold'
                        : 'text-slate-700 hover:bg-slate-200/60 font-medium'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="mt-4 pt-3 border-t border-slate-200/70 px-2 space-y-2">
          <div className="px-2.5 py-2 rounded-2xl bg-white border border-slate-200/70 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-[#0B2545]">
              {isOnline ? (
                <Cloud className="w-3.5 h-3.5 text-[#15803D]" />
              ) : (
                <WifiOff className="w-3.5 h-3.5 text-[#EA580C]" />
              )}
              <span>{isOnline ? 'Personal Cloud Synced' : 'Offline Mode'}</span>
              {pendingSyncCount > 0 && <span className="tabular-nums">· {pendingSyncCount} queued</span>}
            </div>
            <p className="text-[11px] text-slate-500 truncate mt-0.5">{user?.email}</p>
          </div>

          <button
            type="button"
            onClick={() => void signOutUser()}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3.5 rounded-full text-xs font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer m3-touch"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Android Top App Bar with safe-area support */}
        <header className="sticky top-0 z-30 pt-safe bg-white/92 backdrop-blur-lg border-b border-slate-200/75 no-print app-chrome">
          <div className="h-[54px] lg:h-[60px] px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => goTo('home')}
              className="lg:hidden shrink-0 m3-touch active:scale-95 transition-transform cursor-pointer"
              aria-label="Go to Home"
            >
              <AppIcon size="sm" className="rounded-lg shadow-xs ring-1 ring-slate-200/60" />
            </button>
            <h1 className="font-display font-bold text-[17px] lg:text-lg tracking-tight text-[#04276B] truncate">
              {pageTitle}
            </h1>
            {!isOnline && (
              <span className="text-[11px] font-semibold text-[#C2410C] whitespace-nowrap">Offline</span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton variant="compact" className="hidden sm:inline-flex" />
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-200/70 active:scale-95 transition-all cursor-pointer m3-touch"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EA580C]" />
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white border border-slate-200 rounded-3xl shadow-xl p-4 z-40">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-[#0B2545]">Reminders</h3>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs text-[#0B57D0] font-semibold hover:underline cursor-pointer"
                    >
                      Mark read
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3">All caught up for today.</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <div key={n.id} className="p-3 rounded-2xl bg-[#F3F6FB]">
                          <p className="text-xs font-semibold text-[#0B2545]">{n.title}</p>
                          <p className="text-xs text-slate-600 mt-0.5">{n.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => goTo('profile')}
              className="w-9 h-9 rounded-full bg-[#0B57D0] text-white text-xs font-bold flex items-center justify-center hover:bg-[#0842A0] active:scale-95 transition-all cursor-pointer m3-touch"
              aria-label="Open profile"
              title={profile.firstName || 'Profile'}
            >
              {initials}
            </button>
          </div>
          </div>
        </header>

        {/* Page Content */}
        <main
          key={activeNav}
          className="flex-1 w-full max-w-[1280px] mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 pb-[calc(88px+env(safe-area-inset-bottom))] lg:pb-10 animate-page-enter"
        >
          {children}
        </main>
      </div>

      {/* Contextual Android Floating Action Button */}
      {activeNav !== 'tutor' && activeNav !== 'counsellor' && (
        <button
          type="button"
          onClick={() => goTo('tutor')}
          className="fixed bottom-[calc(74px+env(safe-area-inset-bottom))] right-4 lg:bottom-6 lg:right-6 z-20 h-12 px-4 rounded-2xl bg-[#04276B] hover:bg-[#0B57D0] text-white shadow-lg shadow-[#04276B]/25 flex items-center gap-2 text-sm font-semibold active:scale-95 transition-all cursor-pointer m3-touch no-print app-chrome"
          aria-label="Ask AI Tutor"
        >
          <Bot className="w-5 h-5" />
          <span className="hidden sm:inline">Ask Tutor</span>
        </button>
      )}

      {/* Android Material 3 Bottom Navigation Bar with safe-area padding */}
      <nav
        aria-label="Bottom Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 pb-safe bg-white/95 backdrop-blur-lg border-t border-slate-200/80 shadow-[0_-2px_12px_rgba(15,23,42,0.04)] z-30 no-print app-chrome"
      >
        <div className="h-[60px] grid grid-cols-5">
        {[
          { id: 'home' as NavSection, label: 'Home', icon: Home },
          { id: 'subjects' as NavSection, label: 'Subjects', icon: BookOpen },
          { id: 'tutor' as NavSection, label: 'Tutor', icon: Bot },
          { id: 'exams' as NavSection, label: 'Exams', icon: GraduationCap },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => goTo(item.id)}
              className="flex flex-col items-center justify-center gap-0.5 cursor-pointer m3-touch active:scale-95 transition-transform"
            >
              <span
                className={`flex items-center justify-center w-14 h-7 rounded-full transition-colors ${
                  active ? 'bg-[#D3E3FD] text-[#041E49]' : 'text-slate-600'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" />
              </span>
              <span
                className={`text-[11px] leading-none ${
                  active ? 'text-[#041E49] font-bold' : 'text-slate-600 font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 cursor-pointer m3-touch active:scale-95 transition-transform"
        >
          <span
            className={`flex items-center justify-center w-14 h-7 rounded-full transition-colors ${
              mobileSheetOpen ? 'bg-[#D3E3FD] text-[#041E49]' : 'text-slate-600'
            }`}
          >
            <Menu className="w-[18px] h-[18px]" />
          </span>
          <span className="text-[11px] leading-none font-medium text-slate-600">More</span>
        </button>
        </div>
      </nav>

      {/* Android Material 3 Bottom Sheet Drawer */}
      {mobileSheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] lg:hidden flex items-end app-chrome"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            className="w-full max-h-[85dvh] bg-white rounded-t-[28px] overflow-y-auto px-4 pt-3 pb-[calc(1.75rem+env(safe-area-inset-bottom))] shadow-2xl animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle */}
            <div className="w-10 h-1.5 rounded-full bg-slate-300 mx-auto mb-4" />

            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <AppIcon size="sm" className="rounded-xl" />
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-[#0B2545] truncate">
                    {profile.firstName || 'Student'} · {profile.classLevel}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 text-slate-700 cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="space-y-5">
              <PWAInstallButton variant="banner" />
              <div>
                <p className="text-[11px] font-semibold text-slate-500 mb-2 px-1">Quick Tools</p>
                <div className="grid grid-cols-2 gap-2">
                  {PRIMARY_NAV.filter((i) => !['home', 'subjects', 'tutor', 'exams'].includes(i.id)).map((item) => {
                    const Icon = item.icon;
                    const active = activeNav === item.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => goTo(item.id)}
                        className={`min-h-[48px] flex items-center gap-2.5 px-3.5 rounded-2xl text-sm font-semibold transition-all cursor-pointer m3-touch active:scale-[0.97] ${
                          active ? 'bg-[#D3E3FD] text-[#041E49]' : 'bg-[#F3F6FB] text-slate-800'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold text-slate-500 mb-2 px-1">Learning Hubs</p>
                <div className="grid grid-cols-2 gap-2">
                  {HUB_NAV.map((item) => {
                    const Icon = item.icon;
                    const active = activeNav === item.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => goTo(item.id)}
                        className={`min-h-[46px] flex items-center gap-2.5 px-3.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer m3-touch active:scale-[0.97] ${
                          active ? 'bg-[#C2E7FF] text-[#004A77]' : 'bg-[#F3F6FB] text-slate-800'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold text-slate-500 mb-2 px-1">Portals</p>
                <div className="grid grid-cols-3 gap-2">
                  {ROLE_NAV.map((item) => {
                    const Icon = item.icon;
                    const active = activeNav === item.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => goTo(item.id)}
                        className={`min-h-[54px] flex flex-col items-center justify-center gap-1 px-2 rounded-2xl text-[11px] font-semibold transition-all cursor-pointer m3-touch active:scale-[0.97] ${
                          active ? 'bg-[#FFDBC9] text-[#7A2E0B]' : 'bg-[#F3F6FB] text-slate-800'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="truncate max-w-full">{item.label.replace(' View', '').replace(' Panel', '')}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileSheetOpen(false);
                  void signOutUser();
                }}
                className="w-full min-h-[48px] rounded-full border border-red-200 bg-red-50 text-red-700 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer m3-touch active:scale-[0.98]"
              >
                <LogOut className="w-4 h-4" />
                Sign out / Switch Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Offline & reconnection indicator */}
      <OfflineIndicator hasBottomNav />

      {/* Android Snackbar / Toast Stack */}
      <div className="fixed bottom-[calc(76px+env(safe-area-inset-bottom))] lg:bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:right-6 lg:translate-x-0 z-50 space-y-2 pointer-events-none w-[92vw] max-w-sm no-print">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-3 rounded-2xl text-xs font-semibold shadow-xl border ${
              t.tone === 'success'
                ? 'bg-[#15803D] text-white border-emerald-700'
                : t.tone === 'error'
                ? 'bg-[#B91C1C] text-white border-red-800'
                : 'bg-[#1F2937] text-white border-slate-700'
            }`}
          >
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}
