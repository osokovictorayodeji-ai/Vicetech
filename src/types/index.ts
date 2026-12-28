export type ClassLevel = 'JSS 1' | 'JSS 2' | 'JSS 3';
export type Term = 'First Term' | 'Second Term' | 'Third Term';
export type UserRole = 'student' | 'parent' | 'teacher' | 'admin';
export type LearningStyle = 'Visual' | 'Auditory' | 'Reading/Writing' | 'Hands-on Practice';
export type SubscriptionPlan = 'Free' | 'Premium' | 'Family' | 'School';

export type NavSection =
  | 'home'
  | 'subjects'
  | 'tutor'
  | 'assignments'
  | 'exams'
  | 'study-plan'
  | 'progress'
  | 'profile'
  | 'maths'
  | 'english'
  | 'notes'
  | 'flashcards'
  | 'library'
  | 'games'
  | 'counsellor'
  | 'parent'
  | 'teacher'
  | 'admin';

export interface UserProfile {
  uid: string;
  role: UserRole;
  firstName: string;
  classLevel: ClassLevel;
  schoolName?: string;
  state?: string;
  learningStyle?: LearningStyle;
  strengths?: string[];
  weakSubjects?: string[];
  dailyStudyMinutes: number;
  streakDays?: number;
  lastStudyDate?: string;
  totalStudyMinutes?: number;
  xpPoints?: number;
  lowDataMode?: boolean;
  plan?: SubscriptionPlan;
  onboardingCompleted?: boolean;
  parentEmail?: string;
  diagnosticSummary?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserPrivateInfo {
  uid: string;
  email: string;
  screenTimeLimitMinutes?: number;
  remindersEnabled?: boolean;
  linkedStudentCodes?: string[];
  updatedAt: string;
}

export interface TopicDiagramType {
  kind: 'plant-cell' | 'pulley' | 'fractions' | 'circuit' | 'photosynthesis' | 'angles';
}

export interface CurriculumTopicItem {
  id: string;
  subjectId: string;
  classLevel: ClassLevel;
  term: Term;
  title: string;
  summary: string;
  objectives: string[];
  definitions: { term: string; meaning: string }[];
  formulas?: { name: string; expression: string }[];
  explanation: string;
  workedExamples: { question: string; steps: string[]; answer: string }[];
  classwork: string[];
  homework: string[];
  revisionQuestions: string[];
  diagram?: TopicDiagramType['kind'];
  isCustomAdmin?: boolean;
}

export interface SubjectDefinition {
  id: string;
  name: string;
  shortName: string;
  category: 'Core' | 'Science & Tech' | 'Humanities & Values' | 'Business & Vocational' | 'Languages & Arts';
  color: string;
  bgTint: string;
  description: string;
  iconName: string;
  optionalNote?: string;
}

export interface PracticeQuestion {
  id: string;
  subjectId: string;
  classLevel: ClassLevel;
  term: Term;
  topic: string;
  type: 'mcq' | 'true_false' | 'fill_gap' | 'short_answer' | 'theory';
  examType: 'School Exam' | 'Continuous Assessment' | 'BECE Prep' | 'First Term' | 'Second Term' | 'Third Term';
  sourceLabel: 'Curriculum Practice' | 'AI-Generated Practice';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  marks: number;
  markingRubric?: string;
}

export interface StudyRecord {
  id: string;
  ownerId: string;
  recordType: 'quiz' | 'mock_exam' | 'study_session' | 'diagnostic' | 'game';
  subjectId: string;
  subjectName?: string;
  classLevel: ClassLevel;
  topicTitle?: string;
  score: number;
  totalMarks: number;
  percentage: number;
  grade?: string;
  durationMinutes?: number;
  weakTopics?: string[];
  summary?: string;
  createdAt: string;
}

export interface SavedNote {
  id: string;
  ownerId: string;
  subjectId: string;
  classLevel: ClassLevel;
  topicTitle: string;
  mode?: 'short' | 'detailed' | 'lesson';
  content: string;
  createdAt: string;
}

export interface AssignmentLog {
  id: string;
  ownerId: string;
  subjectName: string;
  classLevel: ClassLevel;
  mode: 'learn' | 'answer';
  questionText: string;
  solutionSummary: string;
  createdAt: string;
}

export interface FlashcardItem {
  id: string;
  ownerId: string;
  subjectId: string;
  classLevel?: ClassLevel;
  topicTitle?: string;
  front: string;
  back: string;
  explanation?: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string;
  updatedAt: string;
}

export interface StudyGoal {
  id: string;
  ownerId: string;
  title: string;
  subjectId?: string;
  targetPercent: number;
  currentPercent?: number;
  deadline?: string;
  completed: boolean;
  createdAt: string;
}

export interface TimetableEntry {
  id: string;
  ownerId: string;
  day: string;
  startTime: string;
  endTime: string;
  subject: string;
  activity: string;
  completed: boolean;
  updatedAt: string;
}

export interface TeacherHomework {
  id: string;
  teacherId: string;
  teacherName?: string;
  className?: string;
  classLevel: ClassLevel;
  subjectName: string;
  title: string;
  instructions: string;
  dueDate: string;
  createdAt: string;
}

export interface CustomCurriculumTopicDoc {
  id: string;
  subjectId: string;
  classLevel: ClassLevel;
  term: Term;
  title: string;
  summary: string;
  lessonContent: string;
  createdBy: string;
  createdAt: string;
}

export interface DailyChallenge {
  id: string;
  title: string;
  subject: string;
  xp: number;
  completed: boolean;
  targetSection: NavSection;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  checkQuestion?: string;
  practiceExercise?: string;
}

export interface AssignmentResult {
  interpretation: string;
  requirement: string;
  steps: string[];
  finalAnswer: string;
  examples: string[];
  underlyingConcept: string;
  practiceQuestions: string[];
  encouragement: string;
  isLearnMode: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: 'study' | 'assignment' | 'exam' | 'goal' | 'report';
  read: boolean;
  createdAt: string;
}

export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja',
  'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers',
  'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];

export const ADMIN_EMAIL = 'osokovictorayodeji@gmail.com';
