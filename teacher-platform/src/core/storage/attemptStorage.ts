import { validateStudentTestAttempt, type StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import { browserStorage, type StorageLike } from '@/core/storage/browserStorage';

/** Local-first storage for student test attempts. It has its own key, separate from tests and questions. */
export const ATTEMPT_STORAGE_KEY = 'study-island-student-attempts-v1';
export const ATTEMPT_STORAGE_SCHEMA = 'study-island-attempts';
export const ATTEMPT_STORAGE_VERSION = 1;

export interface LoadedAttempts {
  attempts: StudentTestAttempt[];
  source: 'saved' | 'empty';
  notice?: string;
}

export type StoredAttemptsResult =
  | { ok: true; attempts: StudentTestAttempt[] }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function orderedAnswers(answers: Record<string, string>): Record<string, string> {
  const ordered: Record<string, string> = {};
  for (const key of Object.keys(answers).sort()) ordered[key] = answers[key]!;
  return ordered;
}

/** Serializes attempts in a small versioned envelope with stable field order. */
export function serializeAttempts(attempts: StudentTestAttempt[]): string {
  const ordered = {
    schema: ATTEMPT_STORAGE_SCHEMA,
    version: ATTEMPT_STORAGE_VERSION,
    attempts: attempts.map((attempt) => ({
      id: attempt.id,
      testId: attempt.testId,
      studentId: attempt.studentId,
      status: attempt.status,
      answers: orderedAnswers(attempt.answers),
      startedAt: attempt.startedAt,
      submittedAt: attempt.submittedAt,
      remainingTimeSeconds: attempt.remainingTimeSeconds,
      currentQuestionIndex: attempt.currentQuestionIndex,
      timerDeadlineAt: attempt.timerDeadlineAt,
      scorePercentage: attempt.scorePercentage,
      correctCount: attempt.correctCount,
      incorrectCount: attempt.incorrectCount,
      unansweredCount: attempt.unansweredCount,
    })),
  };
  return `${JSON.stringify(ordered, null, 2)}\n`;
}

/** Parses saved attempts. Every attempt, duplicate id and duplicate student-test pair are checked. */
export function parseStoredAttempts(text: string): StoredAttemptsResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (error) {
    return { ok: false, errors: [`The saved attempts are not valid JSON: ${error instanceof Error ? error.message : String(error)}`] };
  }
  if (!isRecord(raw)) return { ok: false, errors: ['The saved attempts are not in the correct format.'] };

  const errors: string[] = [];
  if (raw.schema !== ATTEMPT_STORAGE_SCHEMA) errors.push(`The "schema" field must be "${ATTEMPT_STORAGE_SCHEMA}".`);
  if (raw.version !== ATTEMPT_STORAGE_VERSION) errors.push(`The saved attempts version must be ${ATTEMPT_STORAGE_VERSION}.`);
  if (!Array.isArray(raw.attempts)) errors.push('The "attempts" field must be a list.');
  if (errors.length > 0) return { ok: false, errors };

  const attempts: StudentTestAttempt[] = [];
  const seenIds = new Set<string>();
  const seenPairs = new Set<string>();
  (raw.attempts as unknown[]).forEach((item, index) => {
    const result = validateStudentTestAttempt(item);
    if (!result.attempt) {
      errors.push(...result.errors.map((error) => `Attempt ${index + 1}: ${error}`));
      return;
    }
    const attempt = result.attempt;
    if (seenIds.has(attempt.id)) {
      errors.push(`Attempt ${index + 1}: id "${attempt.id}" is used more than once.`);
      return;
    }
    const pair = `${attempt.studentId}::${attempt.testId}`;
    if (seenPairs.has(pair)) {
      errors.push(`Attempt ${index + 1}: student "${attempt.studentId}" already has an attempt for test "${attempt.testId}".`);
      return;
    }
    seenIds.add(attempt.id);
    seenPairs.add(pair);
    attempts.push(attempt);
  });

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, attempts };
}

/** Loads attempts from this browser. Missing data gives an empty list. Bad data is removed safely. */
export function loadAttempts(storage: StorageLike | null = browserStorage()): LoadedAttempts {
  if (!storage) return { attempts: [], source: 'empty' };

  let raw: string | null = null;
  try {
    raw = storage.getItem(ATTEMPT_STORAGE_KEY);
  } catch (error) {
    console.warn('The saved attempts could not be read.', error);
    return { attempts: [], source: 'empty', notice: 'The saved test attempts could not be read.' };
  }
  if (!raw) return { attempts: [], source: 'empty' };

  const result = parseStoredAttempts(raw);
  if (result.ok) return { attempts: result.attempts, source: 'saved' };

  try {
    storage.removeItem(ATTEMPT_STORAGE_KEY);
  } catch (error) {
    console.warn('The broken attempt data could not be deleted.', error);
  }
  console.warn('The saved attempts are not valid. No attempts are loaded.', result.errors.slice(0, 3));
  return {
    attempts: [],
    source: 'empty',
    notice: 'The saved attempts were not valid. No attempts are loaded.',
  };
}

/** Saves the whole attempt list. Returns false when storage is unavailable or full. */
export function saveAttempts(attempts: StudentTestAttempt[], storage: StorageLike | null = browserStorage()): boolean {
  if (!storage) return false;
  try {
    storage.setItem(ATTEMPT_STORAGE_KEY, serializeAttempts(attempts));
    return true;
  } catch (error) {
    console.warn('The test attempts could not be saved.', error);
    return false;
  }
}
