/** One student's saved attempt for one published test. It stores ids and answers, not copied question text. */

export type AttemptStatus = 'in-progress' | 'submitted';

export const ATTEMPT_STATUS_LABEL: Record<AttemptStatus, string> = {
  'in-progress': 'In progress',
  submitted: 'Submitted',
};

export interface StudentTestAttempt {
  id: string;
  testId: string;
  studentId: string;
  status: AttemptStatus;
  /** Question id -> selected choice index as text (for example "1"). */
  answers: Record<string, string>;
  startedAt: string;
  submittedAt: string | null;
  /** Seconds left when the attempt was created or last changed. Null for tests without a time limit. */
  remainingTimeSeconds: number | null;
  /** Last question shown, so an in-progress attempt can resume on the same question. */
  currentQuestionIndex: number;
  /** Fixed end time for a timed attempt. Null when the test has no time limit. */
  timerDeadlineAt: string | null;
  scorePercentage: number | null;
  correctCount: number | null;
  incorrectCount: number | null;
  unansweredCount: number | null;
}

export interface AttemptValidation {
  attempt?: StudentTestAttempt;
  errors: string[];
}

const ATTEMPT_ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,63}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function isIsoDate(value: string): boolean {
  return value !== '' && !Number.isNaN(Date.parse(value));
}

function isNullableWholeNumber(value: unknown, min: number): boolean {
  return value === null || (typeof value === 'number' && Number.isInteger(value) && value >= min);
}

/** Checks one attempt loaded from storage and returns a clean copy. */
export function validateStudentTestAttempt(raw: unknown): AttemptValidation {
  if (!isRecord(raw)) return { errors: ['The attempt is not an object.'] };
  const errors: string[] = [];

  const id = readText(raw.id);
  if (id === '') errors.push('Attempt id is missing.');
  else if (!ATTEMPT_ID_PATTERN.test(id)) errors.push(`Attempt id "${id}" has unsupported characters.`);

  const testId = readText(raw.testId);
  if (testId === '') errors.push('Attempt test id is missing.');

  const studentId = readText(raw.studentId);
  if (studentId === '') errors.push('Attempt student id is missing.');

  const status = raw.status;
  if (status !== 'in-progress' && status !== 'submitted') {
    errors.push('Attempt status must be "in-progress" or "submitted".');
  }

  const answers: Record<string, string> = {};
  if (!isRecord(raw.answers)) {
    errors.push('Attempt answers must be an object.');
  } else {
    for (const [questionId, value] of Object.entries(raw.answers)) {
      if (questionId.trim() === '') errors.push('Attempt answer question ids must not be empty.');
      else if (typeof value !== 'string' || !/^\d+$/.test(value)) {
        errors.push(`Attempt answer for "${questionId}" must be a choice index as text.`);
      } else {
        answers[questionId] = value;
      }
    }
  }

  const startedAt = readText(raw.startedAt);
  if (!isIsoDate(startedAt)) errors.push('Attempt start date is not valid.');

  const submittedAt = raw.submittedAt === null ? null : readText(raw.submittedAt);
  if (status === 'in-progress' && submittedAt !== null) {
    errors.push('An in-progress attempt must not have a submitted date.');
  }
  if (status === 'submitted' && (submittedAt === null || !isIsoDate(submittedAt))) {
    errors.push('A submitted attempt needs a valid submitted date.');
  }

  if (!isNullableWholeNumber(raw.remainingTimeSeconds, 0)) {
    errors.push('Attempt remaining time must be whole seconds or null.');
  }
  if (typeof raw.currentQuestionIndex !== 'number' || !Number.isInteger(raw.currentQuestionIndex) || raw.currentQuestionIndex < 0) {
    errors.push('Attempt current question must be a whole number of zero or more.');
  }
  if (!isNullableWholeNumber(raw.scorePercentage, 0) || (typeof raw.scorePercentage === 'number' && raw.scorePercentage > 100)) {
    errors.push('Attempt score must be 0 to 100 or null.');
  }
  if (!isNullableWholeNumber(raw.correctCount, 0)) errors.push('Attempt correct count must be a whole number or null.');
  if (!isNullableWholeNumber(raw.incorrectCount, 0)) errors.push('Attempt incorrect count must be a whole number or null.');
  if (!isNullableWholeNumber(raw.unansweredCount, 0)) errors.push('Attempt unanswered count must be a whole number or null.');

  const timerDeadlineAt = raw.timerDeadlineAt === null ? null : readText(raw.timerDeadlineAt);
  if (timerDeadlineAt !== null && !isIsoDate(timerDeadlineAt)) {
    errors.push('Attempt timer end date is not valid.');
  }

  if (status === 'in-progress') {
    if (raw.scorePercentage !== null || raw.correctCount !== null || raw.incorrectCount !== null || raw.unansweredCount !== null) {
      errors.push('An in-progress attempt must not have a score.');
    }
  }
  if (status === 'submitted') {
    if (
      typeof raw.scorePercentage !== 'number' ||
      typeof raw.correctCount !== 'number' ||
      typeof raw.incorrectCount !== 'number' ||
      typeof raw.unansweredCount !== 'number'
    ) {
      errors.push('A submitted attempt needs score counts.');
    }
  }

  if (errors.length > 0) return { errors };
  return {
    errors: [],
    attempt: {
      id,
      testId,
      studentId,
      status: status as AttemptStatus,
      answers,
      startedAt,
      submittedAt,
      remainingTimeSeconds: raw.remainingTimeSeconds as number | null,
      currentQuestionIndex: raw.currentQuestionIndex as number,
      timerDeadlineAt,
      scorePercentage: raw.scorePercentage as number | null,
      correctCount: raw.correctCount as number | null,
      incorrectCount: raw.incorrectCount as number | null,
      unansweredCount: raw.unansweredCount as number | null,
    },
  };
}
