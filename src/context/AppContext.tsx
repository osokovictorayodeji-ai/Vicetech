import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  type AppNotification,
  type AssignmentLog,
  type ClassLevel,
  type CurriculumTopicItem,
  type CustomCurriculumTopicDoc,
  type FlashcardItem,
  type NavSection,
  type SavedNote,
  type StudyGoal,
  type StudyRecord,
  type TeacherHomework,
  type TimetableEntry,
  type UserProfile,
} from '../types';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { clearLegacySharedStorage, createSafeId, getTodayKey, localStore } from '../lib/storage';
import { clampNumber, clampText, VALIDATION_LIMITS } from '../lib/validation';

interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface AppContextValue {
  user: User | null;
  authReady: boolean;
  isOnline: boolean;
  isAdmin: boolean;
  cloudLoading: boolean;
  profile: UserProfile;
  showOnboarding: boolean;
  setShowOnboarding: (open: boolean) => void;
  activeNav: NavSection;
  setActiveNav: (nav: NavSection) => void;
  selectedSubjectId: string | null;
  setSelectedSubjectId: (id: string | null) => void;
  selectedTopicPrompt: string | null;
  setSelectedTopicPrompt: (prompt: string | null) => void;

  // Data collections (strictly scoped to the signed-in user's cloud path)
  records: StudyRecord[];
  notes: SavedNote[];
  assignments: AssignmentLog[];
  flashcards: FlashcardItem[];
  goals: StudyGoal[];
  timetable: TimetableEntry[];
  offlineTopics: CurriculumTopicItem[];
  masteredTopicIds: string[];
  bookmarkedResourceIds: string[];
  completedChallengesToday: string[];
  teacherHomework: TeacherHomework[];
  customAdminTopics: CurriculumTopicItem[];
  notifications: AppNotification[];
  pendingSyncCount: number;
  toasts: ToastMessage[];

  // Actions
  notify: (text: string, tone?: ToastMessage['tone']) => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  addStudyRecord: (record: Omit<StudyRecord, 'id' | 'ownerId' | 'createdAt'>) => Promise<void>;
  saveNote: (note: Omit<SavedNote, 'id' | 'ownerId' | 'createdAt'>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  logAssignment: (entry: Omit<AssignmentLog, 'id' | 'ownerId' | 'createdAt'>) => Promise<void>;
  saveFlashcard: (card: Omit<FlashcardItem, 'id' | 'ownerId' | 'updatedAt'>) => Promise<void>;
  reviewFlashcard: (card: FlashcardItem, rating: 'again' | 'hard' | 'good' | 'easy') => Promise<void>;
  deleteFlashcard: (id: string) => Promise<void>;
  addGoal: (goal: Omit<StudyGoal, 'id' | 'ownerId' | 'createdAt'>) => Promise<void>;
  toggleGoal: (goal: StudyGoal) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
  replaceTimetable: (entries: Array<Omit<TimetableEntry, 'id' | 'ownerId' | 'updatedAt' | 'completed'>>) => Promise<void>;
  toggleTimetableEntry: (entry: TimetableEntry) => Promise<void>;
  addTimetableEntry: (entry: Omit<TimetableEntry, 'id' | 'ownerId' | 'updatedAt'>) => Promise<void>;
  deleteTimetableEntry: (id: string) => Promise<void>;
  toggleOfflineTopic: (topic: CurriculumTopicItem) => void;
  toggleMasteredTopic: (topicId: string) => void;
  toggleBookmark: (resourceId: string) => void;
  toggleChallengeDone: (challengeId: string, xp: number) => Promise<void>;
  postTeacherHomework: (hw: Omit<TeacherHomework, 'id' | 'teacherId' | 'createdAt'>) => Promise<void>;
  deleteTeacherHomework: (id: string) => Promise<void>;
  addCurriculumTopic: (topic: {
    subjectId: string;
    classLevel: ClassLevel;
    term: 'First Term' | 'Second Term' | 'Third Term';
    title: string;
    summary: string;
    lessonContent: string;
  }) => Promise<void>;
  markAllNotificationsRead: () => void;
}

function createEmptyProfile(uid = ''): UserProfile {
  const now = new Date().toISOString();
  return {
    uid,
    role: 'student',
    firstName: '',
    classLevel: 'JSS 1',
    schoolName: '',
    state: '',
    learningStyle: 'Visual',
    strengths: [],
    weakSubjects: [],
    dailyStudyMinutes: 60,
    streakDays: 0,
    lastStudyDate: '',
    totalStudyMinutes: 0,
    xpPoints: 0,
    lowDataMode: false,
    plan: 'Free',
    onboardingCompleted: false,
    createdAt: now,
    updatedAt: now,
  };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [profile, setProfile] = useState<UserProfile>(() => createEmptyProfile());
  const [showOnboarding, setShowOnboarding] = useState(false);

  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedTopicPrompt, setSelectedTopicPrompt] = useState<string | null>(null);

  const [records, setRecords] = useState<StudyRecord[]>([]);
  const [notes, setNotes] = useState<SavedNote[]>([]);
  const [assignments, setAssignments] = useState<AssignmentLog[]>([]);
  const [flashcards, setFlashcards] = useState<FlashcardItem[]>([]);
  const [goals, setGoals] = useState<StudyGoal[]>([]);
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [offlineTopics, setOfflineTopics] = useState<CurriculumTopicItem[]>([]);
  const [masteredTopicIds, setMasteredTopicIds] = useState<string[]>([]);
  const [bookmarkedResourceIds, setBookmarkedResourceIds] = useState<string[]>([]);
  const [challengeMap, setChallengeMap] = useState<Record<string, string[]>>({});
  const [teacherHomework, setTeacherHomework] = useState<TeacherHomework[]>([]);
  const [customAdminTopics, setCustomAdminTopics] = useState<CurriculumTopicItem[]>([]);
  const [pendingSyncCount, setPendingSyncCount] = useState<number>(0);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>([]);

  const todayKey = getTodayKey();
  const completedChallengesToday = challengeMap[todayKey] || [];
  const isAdmin = Boolean(user?.email && user.emailVerified && user.email.toLowerCase() === ADMIN_EMAIL);

  const notify = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = createSafeId('toast');
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  // Purge any legacy shared non-UID v1 localStorage keys on boot
  useEffect(() => {
    clearLegacySharedStorage();
  }, []);

  const resetInMemoryState = useCallback(() => {
    setProfile(createEmptyProfile());
    setRecords([]);
    setNotes([]);
    setAssignments([]);
    setFlashcards([]);
    setGoals([]);
    setTimetable([]);
    setOfflineTopics([]);
    setMasteredTopicIds([]);
    setBookmarkedResourceIds([]);
    setChallengeMap({});
    setTeacherHomework([]);
    setCustomAdminTopics([]);
    setPendingSyncCount(0);
    setReadNotificationIds([]);
    setShowOnboarding(false);
    setActiveNav('home');
    setSelectedSubjectId(null);
    setSelectedTopicPrompt(null);
  }, []);

  // Online / offline listeners
  useEffect(() => {
    const onOnline = () => {
      setIsOnline(true);
      notify('Back online. Syncing saved study activity.', 'success');
    };
    const onOffline = () => {
      setIsOnline(false);
      notify('Offline mode active. Downloaded lessons remain available.', 'info');
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [notify]);

  // Sync queued offline quiz/study records strictly under the signed-in user's UID
  useEffect(() => {
    if (!isOnline || !user) return;
    const uid = user.uid;
    const pending = localStore.getPendingSync(uid);
    if (pending.length === 0) return;

    let cancelled = false;
    (async () => {
      const remaining: StudyRecord[] = [];
      for (const rec of pending) {
        try {
          const payload = { ...rec, ownerId: uid };
          await setDoc(doc(db, 'users', uid, 'records', rec.id), payload);
        } catch {
          remaining.push(rec);
        }
      }
      if (!cancelled) {
        localStore.setPendingSync(uid, remaining);
        setPendingSyncCount(remaining.length);
        if (remaining.length < pending.length) {
          notify(`Synced ${pending.length - remaining.length} offline record(s) to your cloud.`, 'success');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isOnline, user, notify]);

  // Load strictly isolated user data from Firestore when authenticated
  const loadCloudData = useCallback(async (fbUser: User) => {
    const uid = fbUser.uid;
    setCloudLoading(true);

    // Hydrate user's own offline-safe cache first (strictly scoped by UID)
    setOfflineTopics(localStore.getOfflineTopics(uid));
    setMasteredTopicIds(localStore.getMasteredTopics(uid));
    setBookmarkedResourceIds(localStore.getBookmarks(uid));
    setChallengeMap(localStore.getCompletedChallenges(uid));
    setPendingSyncCount(localStore.getPendingSync(uid).length);

    try {
      const profileRef = doc(db, 'users', uid);
      const profileSnap = await getDoc(profileRef);
      if (profileSnap.exists()) {
        const cloudProfile = profileSnap.data() as UserProfile;
        setProfile(cloudProfile);
        localStore.setProfile(uid, cloudProfile);
        setShowOnboarding(!cloudProfile.onboardingCompleted);
      } else {
        const now = new Date().toISOString();
        const authFirstName = fbUser.displayName?.split(' ')[0] || '';
        const newProfile: UserProfile = {
          uid,
          role: fbUser.email?.toLowerCase() === ADMIN_EMAIL && fbUser.emailVerified ? 'admin' : 'student',
          firstName: clampText(authFirstName, VALIDATION_LIMITS.firstNameMax),
          classLevel: 'JSS 1',
          schoolName: '',
          state: '',
          learningStyle: 'Visual',
          strengths: [],
          weakSubjects: [],
          dailyStudyMinutes: 60,
          streakDays: 0,
          lastStudyDate: '',
          totalStudyMinutes: 0,
          xpPoints: 0,
          lowDataMode: false,
          plan: 'Free',
          onboardingCompleted: false,
          parentEmail: '',
          diagnosticSummary: '',
          createdAt: now,
          updatedAt: now,
        };
        await setDoc(profileRef, newProfile);
        await setDoc(doc(db, 'users', uid, 'private', 'info'), {
          uid,
          email: clampText(fbUser.email || '', 160),
          screenTimeLimitMinutes: 120,
          remindersEnabled: true,
          linkedStudentCodes: [],
          updatedAt: now,
        });
        setProfile(newProfile);
        localStore.setProfile(uid, newProfile);
        setShowOnboarding(true);
      }

      // Bounded one-time reads per subcollection strictly scoped to uid
      const [recSnap, noteSnap, assSnap, cardSnap, goalSnap, ttSnap, hwSnap, topicSnap] = await Promise.all([
        getDocs(query(collection(db, 'users', uid, 'records'), where('ownerId', '==', uid), limit(100))),
        getDocs(query(collection(db, 'users', uid, 'notes'), where('ownerId', '==', uid), limit(50))),
        getDocs(query(collection(db, 'users', uid, 'assignments'), where('ownerId', '==', uid), limit(50))),
        getDocs(query(collection(db, 'users', uid, 'flashcards'), where('ownerId', '==', uid), limit(100))),
        getDocs(query(collection(db, 'users', uid, 'goals'), where('ownerId', '==', uid), limit(40))),
        getDocs(query(collection(db, 'users', uid, 'timetable'), where('ownerId', '==', uid), limit(60))),
        getDocs(query(collection(db, 'teacherHomework'), where('classLevel', 'in', ['JSS 1', 'JSS 2', 'JSS 3']), limit(40))),
        getDocs(query(collection(db, 'curriculumTopics'), where('classLevel', 'in', ['JSS 1', 'JSS 2', 'JSS 3']), limit(50))),
      ]);

      const cloudRecs = recSnap.docs.map((d) => d.data() as StudyRecord).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      setRecords(cloudRecs);
      localStore.setRecords(uid, cloudRecs);

      const cloudNotes = noteSnap.docs.map((d) => d.data() as SavedNote).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      setNotes(cloudNotes);
      localStore.setNotes(uid, cloudNotes);

      const cloudAss = assSnap.docs.map((d) => d.data() as AssignmentLog).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      setAssignments(cloudAss);
      localStore.setAssignments(uid, cloudAss);

      const cloudCards = cardSnap.docs.map((d) => d.data() as FlashcardItem);
      setFlashcards(cloudCards);
      localStore.setFlashcards(uid, cloudCards);

      const cloudGoals = goalSnap.docs.map((d) => d.data() as StudyGoal);
      setGoals(cloudGoals);
      localStore.setGoals(uid, cloudGoals);

      const cloudTT = ttSnap.docs.map((d) => d.data() as TimetableEntry);
      setTimetable(cloudTT);
      localStore.setTimetable(uid, cloudTT);

      const cloudHw = hwSnap.docs.map((d) => d.data() as TeacherHomework).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      setTeacherHomework(cloudHw);
      localStore.setLocalHomework(uid, cloudHw);

      const adminTopics: CurriculumTopicItem[] = topicSnap.docs.map((d) => {
        const raw = d.data() as CustomCurriculumTopicDoc;
        return {
          id: raw.id,
          subjectId: raw.subjectId,
          classLevel: raw.classLevel,
          term: raw.term,
          title: raw.title,
          summary: raw.summary,
          objectives: [`Understand ${raw.title}`],
          definitions: [],
          explanation: raw.lessonContent,
          workedExamples: [],
          classwork: ['Summarize this lesson in 3 points.'],
          homework: ['Revise key ideas in your notebook.'],
          revisionQuestions: [`What is the main idea of ${raw.title}?`],
          isCustomAdmin: true,
        };
      });
      setCustomAdminTopics(adminTopics);
    } catch (error) {
      // Fall back strictly to this UID's own cached records if offline
      const cachedProfile = localStore.getProfile(uid);
      if (cachedProfile) setProfile(cachedProfile);
      setRecords(localStore.getRecords(uid));
      setNotes(localStore.getNotes(uid));
      setAssignments(localStore.getAssignments(uid));
      setFlashcards(localStore.getFlashcards(uid));
      setGoals(localStore.getGoals(uid));
      setTimetable(localStore.getTimetable(uid));
      setTeacherHomework(localStore.getLocalHomework(uid));
      handleFirestoreError(error, OperationType.GET, `users/${uid}`);
    } finally {
      setCloudLoading(false);
    }
  }, []);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setUser(fbUser);
      setAuthReady(true);
      if (fbUser) {
        void loadCloudData(fbUser).catch((err) => {
          console.error('Cloud load issue:', err);
          notify('Could not reach cloud storage right now. Your offline cache is loaded.', 'error');
        });
      } else {
        resetInMemoryState();
      }
    });
    return unsubscribe;
  }, [loadCloudData, notify, resetInMemoryState]);

  const signInWithGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      notify('Signed in to your personal cloud workspace.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in was cancelled.';
      if (!msg.includes('popup-closed-by-user')) {
        notify('Could not complete Google sign-in. Please try again.', 'error');
      }
    }
  }, [notify]);

  const signOutUser = useCallback(async () => {
    try {
      await signOut(auth);
      resetInMemoryState();
      notify('Signed out. Your personal data remains safely stored in your cloud.', 'info');
    } catch {
      notify('Could not sign out right now.', 'error');
    }
  }, [notify, resetInMemoryState]);

  const requireSignedIn = useCallback((): string | null => {
    if (!user?.uid) {
      notify('Please sign in to save to your personal cloud.', 'info');
      return null;
    }
    return user.uid;
  }, [user, notify]);

  const updateProfile = useCallback(
    async (updates: Partial<UserProfile>) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const now = new Date().toISOString();
      const merged: UserProfile = {
        ...profile,
        ...updates,
        uid,
        firstName: clampText(updates.firstName ?? profile.firstName, VALIDATION_LIMITS.firstNameMax),
        schoolName: clampText(updates.schoolName ?? profile.schoolName ?? '', VALIDATION_LIMITS.schoolNameMax),
        state: clampText(updates.state ?? profile.state ?? '', VALIDATION_LIMITS.stateMax),
        parentEmail: clampText(updates.parentEmail ?? profile.parentEmail ?? '', VALIDATION_LIMITS.parentEmailMax),
        diagnosticSummary: clampText(updates.diagnosticSummary ?? profile.diagnosticSummary ?? '', VALIDATION_LIMITS.diagnosticSummaryMax),
        strengths: (updates.strengths ?? profile.strengths ?? []).slice(0, VALIDATION_LIMITS.listMax),
        weakSubjects: (updates.weakSubjects ?? profile.weakSubjects ?? []).slice(0, VALIDATION_LIMITS.listMax),
        dailyStudyMinutes: clampNumber(updates.dailyStudyMinutes ?? profile.dailyStudyMinutes ?? 60, 10, 600),
        updatedAt: now,
      };
      setProfile(merged);
      localStore.setProfile(uid, merged);

      if (isOnline) {
        try {
          const allowedUpdate = {
            firstName: merged.firstName,
            classLevel: merged.classLevel,
            schoolName: merged.schoolName || '',
            state: merged.state || '',
            learningStyle: merged.learningStyle || 'Visual',
            strengths: merged.strengths || [],
            weakSubjects: merged.weakSubjects || [],
            dailyStudyMinutes: merged.dailyStudyMinutes,
            streakDays: merged.streakDays || 0,
            lastStudyDate: merged.lastStudyDate || '',
            totalStudyMinutes: merged.totalStudyMinutes || 0,
            xpPoints: merged.xpPoints || 0,
            lowDataMode: Boolean(merged.lowDataMode),
            plan: merged.plan || 'Free',
            onboardingCompleted: Boolean(merged.onboardingCompleted),
            parentEmail: merged.parentEmail || '',
            diagnosticSummary: merged.diagnosticSummary || '',
            updatedAt: now,
          };
          await updateDoc(doc(db, 'users', uid), allowedUpdate);
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
        }
      }
    },
    [profile, isOnline, requireSignedIn]
  );

  // Streak helper on active study completion
  const bumpStreakAndXp = useCallback(
    async (xpGain: number, studyMinutesGain = 0) => {
      if (!user) return;
      const today = getTodayKey();
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      let nextStreak = profile.streakDays || 0;
      if (profile.lastStudyDate === today) {
        nextStreak = Math.max(1, nextStreak);
      } else if (profile.lastStudyDate === yesterday) {
        nextStreak = nextStreak + 1;
      } else {
        nextStreak = 1;
      }
      await updateProfile({
        streakDays: nextStreak,
        lastStudyDate: today,
        xpPoints: (profile.xpPoints || 0) + xpGain,
        totalStudyMinutes: (profile.totalStudyMinutes || 0) + studyMinutesGain,
      });
    },
    [user, profile, updateProfile]
  );

  const addStudyRecord = useCallback(
    async (record: Omit<StudyRecord, 'id' | 'ownerId' | 'createdAt'>) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = createSafeId('rec');
      const now = new Date().toISOString();
      const fullRecord: StudyRecord = {
        ...record,
        id,
        ownerId: uid,
        topicTitle: clampText(record.topicTitle || '', VALIDATION_LIMITS.topicTitleMax),
        summary: clampText(record.summary || '', 1000),
        weakTopics: (record.weakTopics || []).slice(0, VALIDATION_LIMITS.weakTopicsMax),
        score: clampNumber(record.score, 0, 1000),
        totalMarks: clampNumber(record.totalMarks, 1, 1000),
        percentage: clampNumber(record.percentage, 0, 100),
        durationMinutes: clampNumber(record.durationMinutes || 0, 0, 600),
        createdAt: now,
      };
      const next = [fullRecord, ...records];
      setRecords(next);
      localStore.setRecords(uid, next);

      const xp = record.recordType === 'mock_exam' ? 60 : record.recordType === 'diagnostic' ? 40 : record.recordType === 'game' ? 20 : 30;
      await bumpStreakAndXp(xp, record.durationMinutes || 5);

      if (isOnline) {
        try {
          await setDoc(doc(db, 'users', uid, 'records', id), fullRecord);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${uid}/records/${id}`);
        }
      } else {
        const pending = [...localStore.getPendingSync(uid), fullRecord];
        localStore.setPendingSync(uid, pending);
        setPendingSyncCount(pending.length);
      }
    },
    [records, isOnline, bumpStreakAndXp, requireSignedIn]
  );

  const saveNote = useCallback(
    async (note: Omit<SavedNote, 'id' | 'ownerId' | 'createdAt'>) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = createSafeId('note');
      const now = new Date().toISOString();
      const fullNote: SavedNote = {
        ...note,
        id,
        ownerId: uid,
        topicTitle: clampText(note.topicTitle, VALIDATION_LIMITS.topicTitleMax),
        content: clampText(note.content, VALIDATION_LIMITS.noteContentMax),
        createdAt: now,
      };
      const next = [fullNote, ...notes];
      setNotes(next);
      localStore.setNotes(uid, next);
      notify('Revision note saved to your cloud.', 'success');

      if (isOnline) {
        try {
          await setDoc(doc(db, 'users', uid, 'notes', id), fullNote);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${uid}/notes/${id}`);
        }
      }
    },
    [notes, isOnline, notify, requireSignedIn]
  );

  const deleteNote = useCallback(
    async (id: string) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const next = notes.filter((n) => n.id !== id);
      setNotes(next);
      localStore.setNotes(uid, next);
      if (isOnline) {
        try {
          await deleteDoc(doc(db, 'users', uid, 'notes', id));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, `users/${uid}/notes/${id}`);
        }
      }
    },
    [notes, isOnline, requireSignedIn]
  );

  const logAssignment = useCallback(
    async (entry: Omit<AssignmentLog, 'id' | 'ownerId' | 'createdAt'>) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = createSafeId('asgn');
      const now = new Date().toISOString();
      const full: AssignmentLog = {
        ...entry,
        id,
        ownerId: uid,
        questionText: clampText(entry.questionText, VALIDATION_LIMITS.assignmentQuestionMax),
        solutionSummary: clampText(entry.solutionSummary, VALIDATION_LIMITS.assignmentSummaryMax),
        createdAt: now,
      };
      const next = [full, ...assignments].slice(0, 50);
      setAssignments(next);
      localStore.setAssignments(uid, next);
      await bumpStreakAndXp(20, 5);

      if (isOnline) {
        try {
          await setDoc(doc(db, 'users', uid, 'assignments', id), full);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${uid}/assignments/${id}`);
        }
      }
    },
    [assignments, isOnline, bumpStreakAndXp, requireSignedIn]
  );

  const saveFlashcard = useCallback(
    async (card: Omit<FlashcardItem, 'id' | 'ownerId' | 'updatedAt'>) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = createSafeId('card');
      const now = new Date().toISOString();
      const full: FlashcardItem = {
        ...card,
        id,
        ownerId: uid,
        front: clampText(card.front, VALIDATION_LIMITS.flashcardFrontMax),
        back: clampText(card.back, VALIDATION_LIMITS.flashcardBackMax),
        explanation: clampText(card.explanation || '', VALIDATION_LIMITS.flashcardExplanationMax),
        updatedAt: now,
      };
      const next = [full, ...flashcards];
      setFlashcards(next);
      localStore.setFlashcards(uid, next);

      if (isOnline) {
        try {
          await setDoc(doc(db, 'users', uid, 'flashcards', id), full);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${uid}/flashcards/${id}`);
        }
      }
    },
    [flashcards, isOnline, requireSignedIn]
  );

  const reviewFlashcard = useCallback(
    async (card: FlashcardItem, rating: 'again' | 'hard' | 'good' | 'easy') => {
      const uid = requireSignedIn();
      if (!uid) return;
      let intervalDays = card.intervalDays;
      let easeFactor = card.easeFactor;
      let repetitions = card.repetitions;

      if (rating === 'again') {
        repetitions = 0;
        intervalDays = 0;
        easeFactor = Math.max(1.3, easeFactor - 0.2);
      } else if (rating === 'hard') {
        repetitions = repetitions + 1;
        intervalDays = Math.max(1, Math.round((intervalDays || 1) * 1.2));
        easeFactor = Math.max(1.3, easeFactor - 0.1);
      } else if (rating === 'good') {
        repetitions = repetitions + 1;
        intervalDays = repetitions === 1 ? 1 : repetitions === 2 ? 3 : Math.round(intervalDays * easeFactor);
      } else {
        repetitions = repetitions + 1;
        intervalDays = repetitions === 1 ? 4 : Math.round(intervalDays * easeFactor * 1.3);
        easeFactor = Math.min(3.0, easeFactor + 0.15);
      }

      const nextReviewDate = new Date(Date.now() + intervalDays * 86400000).toISOString().slice(0, 10);
      const updatedAt = new Date().toISOString();
      const updated: FlashcardItem = { ...card, intervalDays, easeFactor, repetitions, nextReviewDate, updatedAt };
      const next = flashcards.map((c) => (c.id === card.id ? updated : c));
      setFlashcards(next);
      localStore.setFlashcards(uid, next);

      if (isOnline) {
        try {
          await updateDoc(doc(db, 'users', uid, 'flashcards', card.id), {
            front: updated.front,
            back: updated.back,
            explanation: updated.explanation || '',
            intervalDays,
            easeFactor,
            repetitions,
            nextReviewDate,
            updatedAt,
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/flashcards/${card.id}`);
        }
      }
    },
    [flashcards, isOnline, requireSignedIn]
  );

  const deleteFlashcard = useCallback(
    async (id: string) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const next = flashcards.filter((c) => c.id !== id);
      setFlashcards(next);
      localStore.setFlashcards(uid, next);
      if (isOnline) {
        try {
          await deleteDoc(doc(db, 'users', uid, 'flashcards', id));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, `users/${uid}/flashcards/${id}`);
        }
      }
    },
    [flashcards, isOnline, requireSignedIn]
  );

  const addGoal = useCallback(
    async (goal: Omit<StudyGoal, 'id' | 'ownerId' | 'createdAt'>) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = createSafeId('goal');
      const now = new Date().toISOString();
      const full: StudyGoal = {
        ...goal,
        id,
        ownerId: uid,
        title: clampText(goal.title, VALIDATION_LIMITS.goalTitleMax),
        targetPercent: clampNumber(goal.targetPercent, 1, 100),
        currentPercent: clampNumber(goal.currentPercent || 0, 0, 100),
        createdAt: now,
      };
      const next = [full, ...goals];
      setGoals(next);
      localStore.setGoals(uid, next);
      notify('Academic goal saved.', 'success');

      if (isOnline) {
        try {
          await setDoc(doc(db, 'users', uid, 'goals', id), full);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${uid}/goals/${id}`);
        }
      }
    },
    [goals, isOnline, notify, requireSignedIn]
  );

  const toggleGoal = useCallback(
    async (goal: StudyGoal) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const updated = { ...goal, completed: !goal.completed, currentPercent: !goal.completed ? goal.targetPercent : goal.currentPercent };
      const next = goals.map((g) => (g.id === goal.id ? updated : g));
      setGoals(next);
      localStore.setGoals(uid, next);
      if (isOnline) {
        try {
          await updateDoc(doc(db, 'users', uid, 'goals', goal.id), {
            title: updated.title,
            targetPercent: updated.targetPercent,
            currentPercent: updated.currentPercent || 0,
            deadline: updated.deadline || '',
            completed: updated.completed,
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/goals/${goal.id}`);
        }
      }
    },
    [goals, isOnline, requireSignedIn]
  );

  const deleteGoal = useCallback(
    async (id: string) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const next = goals.filter((g) => g.id !== id);
      setGoals(next);
      localStore.setGoals(uid, next);
      if (isOnline) {
        try {
          await deleteDoc(doc(db, 'users', uid, 'goals', id));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, `users/${uid}/goals/${id}`);
        }
      }
    },
    [goals, isOnline, requireSignedIn]
  );

  const replaceTimetable = useCallback(
    async (entries: Array<Omit<TimetableEntry, 'id' | 'ownerId' | 'updatedAt' | 'completed'>>) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const now = new Date().toISOString();
      const created: TimetableEntry[] = entries.slice(0, 50).map((e, idx) => ({
        ...e,
        id: createSafeId(`tt${idx}`),
        ownerId: uid,
        completed: false,
        updatedAt: now,
      }));
      const old = timetable;
      setTimetable(created);
      localStore.setTimetable(uid, created);
      notify('Study timetable saved to your cloud.', 'success');

      if (isOnline) {
        try {
          for (const prev of old.slice(0, 40)) {
            await deleteDoc(doc(db, 'users', uid, 'timetable', prev.id)).catch(() => undefined);
          }
          for (const item of created) {
            await setDoc(doc(db, 'users', uid, 'timetable', item.id), item);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `users/${uid}/timetable`);
        }
      }
    },
    [timetable, isOnline, notify, requireSignedIn]
  );

  const addTimetableEntry = useCallback(
    async (entry: Omit<TimetableEntry, 'id' | 'ownerId' | 'updatedAt'>) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = createSafeId('tt');
      const now = new Date().toISOString();
      const full: TimetableEntry = { ...entry, id, ownerId: uid, updatedAt: now };
      const next = [...timetable, full];
      setTimetable(next);
      localStore.setTimetable(uid, next);
      if (isOnline) {
        try {
          await setDoc(doc(db, 'users', uid, 'timetable', id), full);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${uid}/timetable/${id}`);
        }
      }
    },
    [timetable, isOnline, requireSignedIn]
  );

  const toggleTimetableEntry = useCallback(
    async (entry: TimetableEntry) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const now = new Date().toISOString();
      const updated = { ...entry, completed: !entry.completed, updatedAt: now };
      const next = timetable.map((e) => (e.id === entry.id ? updated : e));
      setTimetable(next);
      localStore.setTimetable(uid, next);
      if (updated.completed) await bumpStreakAndXp(10, 15);
      if (isOnline) {
        try {
          await updateDoc(doc(db, 'users', uid, 'timetable', entry.id), {
            day: updated.day,
            startTime: updated.startTime,
            endTime: updated.endTime,
            subject: updated.subject,
            activity: updated.activity,
            completed: updated.completed,
            updatedAt: now,
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/timetable/${entry.id}`);
        }
      }
    },
    [timetable, isOnline, bumpStreakAndXp, requireSignedIn]
  );

  const deleteTimetableEntry = useCallback(
    async (id: string) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const next = timetable.filter((e) => e.id !== id);
      setTimetable(next);
      localStore.setTimetable(uid, next);
      if (isOnline) {
        try {
          await deleteDoc(doc(db, 'users', uid, 'timetable', id));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, `users/${uid}/timetable/${id}`);
        }
      }
    },
    [timetable, isOnline, requireSignedIn]
  );

  const toggleOfflineTopic = useCallback(
    (topic: CurriculumTopicItem) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const exists = offlineTopics.some((t) => t.id === topic.id);
      const next = exists ? offlineTopics.filter((t) => t.id !== topic.id) : [topic, ...offlineTopics];
      setOfflineTopics(next);
      localStore.setOfflineTopics(uid, next);
      notify(exists ? 'Removed from offline downloads.' : 'Saved for offline reading.', 'success');
    },
    [offlineTopics, notify, requireSignedIn]
  );

  const toggleMasteredTopic = useCallback(
    (topicId: string) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const exists = masteredTopicIds.includes(topicId);
      const next = exists ? masteredTopicIds.filter((id) => id !== topicId) : [...masteredTopicIds, topicId];
      setMasteredTopicIds(next);
      localStore.setMasteredTopics(uid, next);
      if (!exists) {
        void bumpStreakAndXp(25, 10);
        notify('Topic marked as mastered (+25 pts).', 'success');
      }
    },
    [masteredTopicIds, bumpStreakAndXp, notify, requireSignedIn]
  );

  const toggleBookmark = useCallback(
    (resourceId: string) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const exists = bookmarkedResourceIds.includes(resourceId);
      const next = exists ? bookmarkedResourceIds.filter((id) => id !== resourceId) : [...bookmarkedResourceIds, resourceId];
      setBookmarkedResourceIds(next);
      localStore.setBookmarks(uid, next);
      notify(exists ? 'Bookmark removed.' : 'Bookmarked in your Study Library.', 'success');
    },
    [bookmarkedResourceIds, notify, requireSignedIn]
  );

  const toggleChallengeDone = useCallback(
    async (challengeId: string, xp: number) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const current = challengeMap[todayKey] || [];
      const exists = current.includes(challengeId);
      const nextList = exists ? current.filter((id) => id !== challengeId) : [...current, challengeId];
      const nextMap = { ...challengeMap, [todayKey]: nextList };
      setChallengeMap(nextMap);
      localStore.setCompletedChallenges(uid, nextMap);
      if (!exists) {
        await bumpStreakAndXp(xp, 10);
        notify(`Daily challenge completed (+${xp} pts).`, 'success');
      }
    },
    [challengeMap, todayKey, bumpStreakAndXp, notify, requireSignedIn]
  );

  const postTeacherHomework = useCallback(
    async (hw: Omit<TeacherHomework, 'id' | 'teacherId' | 'createdAt'>) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = createSafeId('hw');
      const now = new Date().toISOString();
      const full: TeacherHomework = {
        ...hw,
        id,
        teacherId: uid,
        instructions: clampText(hw.instructions, VALIDATION_LIMITS.homeworkInstructionsMax),
        createdAt: now,
      };
      const next = [full, ...teacherHomework];
      setTeacherHomework(next);
      localStore.setLocalHomework(uid, next);
      notify('Homework assigned to class.', 'success');

      if (isOnline) {
        try {
          await setDoc(doc(db, 'teacherHomework', id), full);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `teacherHomework/${id}`);
        }
      }
    },
    [teacherHomework, isOnline, notify, requireSignedIn]
  );

  const deleteTeacherHomework = useCallback(
    async (id: string) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const next = teacherHomework.filter((h) => h.id !== id);
      setTeacherHomework(next);
      localStore.setLocalHomework(uid, next);
      if (isOnline) {
        try {
          await deleteDoc(doc(db, 'teacherHomework', id));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, `teacherHomework/${id}`);
        }
      }
    },
    [teacherHomework, isOnline, requireSignedIn]
  );

  const addCurriculumTopic = useCallback(
    async (topic: {
      subjectId: string;
      classLevel: ClassLevel;
      term: 'First Term' | 'Second Term' | 'Third Term';
      title: string;
      summary: string;
      lessonContent: string;
    }) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = createSafeId('topic');
      const now = new Date().toISOString();
      const newLocal: CurriculumTopicItem = {
        id,
        subjectId: topic.subjectId,
        classLevel: topic.classLevel,
        term: topic.term,
        title: clampText(topic.title, 180),
        summary: clampText(topic.summary, VALIDATION_LIMITS.curriculumSummaryMax),
        objectives: [`Understand key points of ${topic.title}`],
        definitions: [],
        explanation: clampText(topic.lessonContent, VALIDATION_LIMITS.curriculumContentMax),
        workedExamples: [],
        classwork: ['Write 3 key facts from this lesson.'],
        homework: ['Review this topic and ask the AI Tutor one follow-up question.'],
        revisionQuestions: [`Summarize ${topic.title} in your own words.`],
        isCustomAdmin: true,
      };
      setCustomAdminTopics((prev) => [newLocal, ...prev]);

      if (isAdmin && isOnline) {
        const docPayload: CustomCurriculumTopicDoc = {
          id,
          subjectId: topic.subjectId,
          classLevel: topic.classLevel,
          term: topic.term,
          title: newLocal.title,
          summary: newLocal.summary,
          lessonContent: newLocal.explanation,
          createdBy: uid,
          createdAt: now,
        };
        try {
          await setDoc(doc(db, 'curriculumTopics', id), docPayload);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `curriculumTopics/${id}`);
        }
      }
      notify('Curriculum topic published.', 'success');
    },
    [isAdmin, isOnline, notify, requireSignedIn]
  );

  // Derived real notifications scoped strictly to user's own records
  const notifications = useMemo<AppNotification[]>(() => {
    const items: AppNotification[] = [];
    const dueCards = flashcards.filter((c) => c.nextReviewDate <= todayKey).length;
    if (dueCards > 0) {
      items.push({
        id: 'notif-cards',
        title: 'Flashcards ready to review',
        message: `You have ${dueCards} card(s) due today.`,
        category: 'study',
        read: readNotificationIds.includes('notif-cards'),
        createdAt: todayKey,
      });
    }
    const pendingHw = teacherHomework.filter((h) => h.classLevel === profile.classLevel).length;
    if (pendingHw > 0) {
      items.push({
        id: 'notif-hw',
        title: 'Class homework posted',
        message: `${pendingHw} assignment(s) posted for ${profile.classLevel}.`,
        category: 'assignment',
        read: readNotificationIds.includes('notif-hw'),
        createdAt: todayKey,
      });
    }
    if (user && completedChallengesToday.length < 4) {
      items.push({
        id: 'notif-daily',
        title: 'Daily study habit',
        message: `${4 - completedChallengesToday.length} small challenge(s) left today.`,
        category: 'goal',
        read: readNotificationIds.includes('notif-daily'),
        createdAt: todayKey,
      });
    }
    return items;
  }, [flashcards, todayKey, teacherHomework, profile.classLevel, completedChallengesToday.length, readNotificationIds, user]);

  const markAllNotificationsRead = useCallback(() => {
    setReadNotificationIds(notifications.map((n) => n.id));
  }, [notifications]);

  const value: AppContextValue = {
    user,
    authReady,
    isOnline,
    isAdmin,
    cloudLoading,
    profile,
    showOnboarding,
    setShowOnboarding,
    activeNav,
    setActiveNav,
    selectedSubjectId,
    setSelectedSubjectId,
    selectedTopicPrompt,
    setSelectedTopicPrompt,
    records,
    notes,
    assignments,
    flashcards,
    goals,
    timetable,
    offlineTopics,
    masteredTopicIds,
    bookmarkedResourceIds,
    completedChallengesToday,
    teacherHomework,
    customAdminTopics,
    notifications,
    pendingSyncCount,
    toasts,
    notify,
    signInWithGoogle,
    signOutUser,
    updateProfile,
    addStudyRecord,
    saveNote,
    deleteNote,
    logAssignment,
    saveFlashcard,
    reviewFlashcard,
    deleteFlashcard,
    addGoal,
    toggleGoal,
    deleteGoal,
    replaceTimetable,
    toggleTimetableEntry,
    addTimetableEntry,
    deleteTimetableEntry,
    toggleOfflineTopic,
    toggleMasteredTopic,
    toggleBookmark,
    toggleChallengeDone,
    postTeacherHomework,
    deleteTeacherHomework,
    addCurriculumTopic,
    markAllNotificationsRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
