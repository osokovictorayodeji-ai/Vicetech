import { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { AuthGateView } from './components/AuthGateView';
import { OnboardingModal } from './components/OnboardingModal';
import { AppIcon } from './components/VisualAssets';
import { HomeView } from './components/HomeView';
import { SubjectsView } from './components/SubjectsView';
import { AiTutorView } from './components/AiTutorView';
import { AssignmentsView } from './components/AssignmentsView';
import { ExamsView } from './components/ExamsView';
import { StudyPlanView } from './components/StudyPlanView';
import { ProgressView } from './components/ProgressView';
import {
  CounsellorView,
  EnglishCentreView,
  FlashcardsView,
  GamesView,
  MathsCentreView,
  RevisionNotesView,
  StudyLibraryView,
} from './components/LearningHubsView';
import { ProfileView } from './components/ProfileView';
import {
  AdminDashboardView,
  ParentDashboardView,
  TeacherDashboardView,
} from './components/RoleDashboardsView';
import type { NavSection } from './types';

const VALID_SHORTCUT_TABS = new Set<NavSection>([
  'home',
  'subjects',
  'tutor',
  'assignments',
  'exams',
  'study-plan',
  'progress',
  'profile',
  'maths',
  'english',
  'notes',
  'flashcards',
  'library',
  'games',
  'counsellor',
  'parent',
  'teacher',
  'admin',
]);

function SmartStudyRouter() {
  const { user, authReady, cloudLoading, activeNav, setActiveNav, showOnboarding } = useApp();

  // Deep-link support for installed app home-screen shortcuts (e.g., /?tab=tutor)
  useEffect(() => {
    if (!authReady || !user || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const requestedTab = params.get('tab') as NavSection | null;
    if (requestedTab && VALID_SHORTCUT_TABS.has(requestedTab)) {
      setActiveNav(requestedTab);
      params.delete('tab');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }
  }, [authReady, user, setActiveNav]);

  if (!authReady) {
    return (
      <div className="min-h-dvh bg-[#F3F6FB] flex flex-col items-center justify-center gap-5 px-4 pt-safe pb-safe">
        <div className="relative">
          <AppIcon size="xl" className="rounded-[20px] shadow-xl shadow-[#04276B]/15 ring-1 ring-slate-200/70" />
        </div>
        <div className="text-center space-y-2">
          <p className="font-display text-lg font-extrabold tracking-tight text-[#04276B]">
            SMARTSTUDY
          </p>
          <div className="w-28 h-1 rounded-full bg-slate-200 overflow-hidden mx-auto">
            <div className="h-full w-1/2 rounded-full bg-[#04276B] animate-pulse" />
          </div>
          <p className="text-xs font-medium text-slate-500">Opening your study workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthGateView />;
  }

  const renderView = () => {
    switch (activeNav) {
      case 'home': return <HomeView />;
      case 'subjects': return <SubjectsView />;
      case 'tutor': return <AiTutorView />;
      case 'assignments': return <AssignmentsView />;
      case 'exams': return <ExamsView />;
      case 'study-plan': return <StudyPlanView />;
      case 'progress': return <ProgressView />;
      case 'profile': return <ProfileView />;
      case 'maths': return <MathsCentreView />;
      case 'english': return <EnglishCentreView />;
      case 'notes': return <RevisionNotesView />;
      case 'flashcards': return <FlashcardsView />;
      case 'library': return <StudyLibraryView />;
      case 'games': return <GamesView />;
      case 'counsellor': return <CounsellorView />;
      case 'parent': return <ParentDashboardView />;
      case 'teacher': return <TeacherDashboardView />;
      case 'admin': return <AdminDashboardView />;
      default: return <HomeView />;
    }
  };

  return (
    <Layout>
      {cloudLoading ? (
        <div className="py-16 flex flex-col items-center justify-center gap-3 text-center">
          <div className="w-8 h-8 rounded-full border-3 border-[#D3E3FD] border-t-[#0B57D0] animate-spin" />
          <p className="text-sm font-medium text-slate-600">Loading your personal cloud workspace...</p>
        </div>
      ) : (
        renderView()
      )}
      {showOnboarding && <OnboardingModal />}
    </Layout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <SmartStudyRouter />
      </AppProvider>
    </ErrorBoundary>
  );
}
