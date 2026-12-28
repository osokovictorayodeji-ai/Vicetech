import type {
  AssignmentLog,
  CurriculumTopicItem,
  FlashcardItem,
  SavedNote,
  StudyGoal,
  StudyRecord,
  TeacherHomework,
  TimetableEntry,
  UserProfile,
} from '../types';

const LEGACY_KEYS = [
  'smartstudy_profile_v1',
  'smartstudy_records_v1',
  'smartstudy_notes_v1',
  'smartstudy_assignments_v1',
  'smartstudy_flashcards_v1',
  'smartstudy_goals_v1',
  'smartstudy_timetable_v1',
  'smartstudy_offline_topics_v1',
  'smartstudy_mastered_topics_v1',
  'smartstudy_pending_quiz_sync_v1',
  'smartstudy_library_bookmarks_v1',
  'smartstudy_daily_challenges_v1',
  'smartstudy_local_homework_v1',
];

function userKey(uid: string, name: string): string {
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '');
  return `smartstudy_${safeUid}_${name}_v2`;
}

export function clearLegacySharedStorage(): void {
  try {
    for (const key of LEGACY_KEYS) {
      localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage errors gracefully
  }
}

export function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/**
 * Strictly UID-scoped local cache used ONLY to back up the authenticated
 * user's own cloud data for offline resilience. Accounts never share keys.
 */
export const localStore = {
  getProfile: (uid: string) => safeRead<UserProfile | null>(userKey(uid, 'profile'), null),
  setProfile: (uid: string, p: UserProfile | null) => safeWrite(userKey(uid, 'profile'), p),

  getRecords: (uid: string) => safeRead<StudyRecord[]>(userKey(uid, 'records'), []),
  setRecords: (uid: string, r: StudyRecord[]) => safeWrite(userKey(uid, 'records'), r),

  getNotes: (uid: string) => safeRead<SavedNote[]>(userKey(uid, 'notes'), []),
  setNotes: (uid: string, n: SavedNote[]) => safeWrite(userKey(uid, 'notes'), n),

  getAssignments: (uid: string) => safeRead<AssignmentLog[]>(userKey(uid, 'assignments'), []),
  setAssignments: (uid: string, a: AssignmentLog[]) => safeWrite(userKey(uid, 'assignments'), a),

  getFlashcards: (uid: string) => safeRead<FlashcardItem[]>(userKey(uid, 'flashcards'), []),
  setFlashcards: (uid: string, f: FlashcardItem[]) => safeWrite(userKey(uid, 'flashcards'), f),

  getGoals: (uid: string) => safeRead<StudyGoal[]>(userKey(uid, 'goals'), []),
  setGoals: (uid: string, g: StudyGoal[]) => safeWrite(userKey(uid, 'goals'), g),

  getTimetable: (uid: string) => safeRead<TimetableEntry[]>(userKey(uid, 'timetable'), []),
  setTimetable: (uid: string, t: TimetableEntry[]) => safeWrite(userKey(uid, 'timetable'), t),

  getOfflineTopics: (uid: string) => safeRead<CurriculumTopicItem[]>(userKey(uid, 'offline_topics'), []),
  setOfflineTopics: (uid: string, topics: CurriculumTopicItem[]) => safeWrite(userKey(uid, 'offline_topics'), topics),

  getMasteredTopics: (uid: string) => safeRead<string[]>(userKey(uid, 'mastered_topics'), []),
  setMasteredTopics: (uid: string, ids: string[]) => safeWrite(userKey(uid, 'mastered_topics'), ids),

  getPendingSync: (uid: string) => safeRead<StudyRecord[]>(userKey(uid, 'pending_sync'), []),
  setPendingSync: (uid: string, items: StudyRecord[]) => safeWrite(userKey(uid, 'pending_sync'), items),

  getBookmarks: (uid: string) => safeRead<string[]>(userKey(uid, 'bookmarks'), []),
  setBookmarks: (uid: string, ids: string[]) => safeWrite(userKey(uid, 'bookmarks'), ids),

  getCompletedChallenges: (uid: string) => safeRead<Record<string, string[]>>(userKey(uid, 'challenges'), {}),
  setCompletedChallenges: (uid: string, map: Record<string, string[]>) => safeWrite(userKey(uid, 'challenges'), map),

  getLocalHomework: (uid: string) => safeRead<TeacherHomework[]>(userKey(uid, 'homework'), []),
  setLocalHomework: (uid: string, hw: TeacherHomework[]) => safeWrite(userKey(uid, 'homework'), hw),
};

export function createSafeId(prefix: string): string {
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 20) || 'item';
  const rand = Math.random().toString(36).slice(2, 10);
  return `${cleanPrefix}_${Date.now()}_${rand}`.slice(0, 128);
}

export function getNigerianGrade(percentage: number): { grade: string; remark: string } {
  if (percentage >= 80) return { grade: 'A1', remark: 'Excellent' };
  if (percentage >= 70) return { grade: 'B2', remark: 'Very Good' };
  if (percentage >= 65) return { grade: 'B3', remark: 'Good' };
  if (percentage >= 60) return { grade: 'C4', remark: 'Credit' };
  if (percentage >= 55) return { grade: 'C5', remark: 'Credit' };
  if (percentage >= 50) return { grade: 'C6', remark: 'Credit' };
  if (percentage >= 45) return { grade: 'D7', remark: 'Pass' };
  if (percentage >= 40) return { grade: 'E8', remark: 'Fair Pass' };
  return { grade: 'F9', remark: 'Needs Revision' };
}

export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}
