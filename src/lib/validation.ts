// Validation constants synchronized with firebase-blueprint.json & firestore.rules
export const VALIDATION_LIMITS = {
  idMaxLength: 128,
  idPattern: /^[a-zA-Z0-9_-]+$/,
  firstNameMax: 80,
  schoolNameMax: 120,
  stateMax: 60,
  parentEmailMax: 120,
  diagnosticSummaryMax: 1500,
  topicTitleMax: 160,
  noteContentMax: 12000,
  assignmentQuestionMax: 2500,
  assignmentSummaryMax: 8000,
  flashcardFrontMax: 600,
  flashcardBackMax: 1000,
  flashcardExplanationMax: 1200,
  goalTitleMax: 160,
  listMax: 10,
  weakTopicsMax: 12,
  homeworkInstructionsMax: 3000,
  curriculumSummaryMax: 800,
  curriculumContentMax: 12000,
} as const;

export function clampText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

export function isSafeId(id: string): boolean {
  return id.length >= 1 && id.length <= VALIDATION_LIMITS.idMaxLength && VALIDATION_LIMITS.idPattern.test(id);
}
