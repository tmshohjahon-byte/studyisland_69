import type { Question } from '@/core/questions/schema';
import type { Student } from '@/core/students/student';
import type { TeacherTest } from '@/core/tests/teacherTest';
import type { StudentTestAttempt } from './studentTestAttempt';

export type StudentTestStatus = 'available' | 'in-progress' | 'submitted';

export type StartAttemptResult =
  | { ok: true; attempts: StudentTestAttempt[]; attempt: StudentTestAttempt; resumed: boolean }
  | { ok: false; errors: string[]; attempts: StudentTestAttempt[] };

export type AttemptActionResult =
  | { ok: true; attempts: StudentTestAttempt[]; attempt: StudentTestAttempt }
  | { ok: false; errors: string[]; attempts: StudentTestAttempt[] };

export interface GradeResult {
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  scorePercentage: number;
}

export interface AnswerProgress {
  answeredCount: number;
  unansweredCount: number;
  totalCount: number;
}

export interface GradingIssues {
  missingQuestionIds: string[];
  ungradableQuestionIds: string[];
}

/** Next free attempt id: attempt-001, attempt-002, ... */
export function nextAttemptId(attempts: readonly StudentTestAttempt[]): string {
  let max = 0;
  for (const attempt of attempts) {
    const match = /^attempt-(\d+)$/.exec(attempt.id);
    if (match) max = Math.max(max, Number(match[1]));
  }
  return `attempt-${String(max + 1).padStart(3, '0')}`;
}

/** Returns the saved attempt for one student and test. There is at most one attempt per pair. */
export function findAttemptForStudentTest(
  attempts: readonly StudentTestAttempt[],
  studentId: string,
  testId: string,
): StudentTestAttempt | null {
  return attempts.find((attempt) => attempt.studentId === studentId && attempt.testId === testId) ?? null;
}

/** Lists saved tests that a student can take: published, matching grade, and matching class when set. */
export function availableTestsForStudent(tests: readonly TeacherTest[], student: Student): TeacherTest[] {
  return tests.filter(
    (test) =>
      test.status === 'published' &&
      test.grade === student.grade &&
      (test.classId === null || student.classId === test.classId),
  );
}

export function isTestAvailableToStudent(test: TeacherTest, student: Student): boolean {
  return (
    test.status === 'published' &&
    test.grade === student.grade &&
    (test.classId === null || student.classId === test.classId)
  );
}

export function studentTestStatus(
  attempts: readonly StudentTestAttempt[],
  studentId: string,
  testId: string,
): StudentTestStatus {
  const attempt = findAttemptForStudentTest(attempts, studentId, testId);
  if (!attempt) return 'available';
  return attempt.status === 'submitted' ? 'submitted' : 'in-progress';
}

export function submittedAttemptsForTest(attempts: readonly StudentTestAttempt[], testId: string): StudentTestAttempt[] {
  return attempts.filter((attempt) => attempt.testId === testId && attempt.status === 'submitted');
}

export function submittedAttemptCount(attempts: readonly StudentTestAttempt[], testId: string): number {
  return submittedAttemptsForTest(attempts, testId).length;
}

/** Remaining seconds for a timed attempt using its fixed end time. Untimed attempts return null. */
export function attemptRemainingSeconds(attempt: StudentTestAttempt, nowMs: number = Date.now()): number | null {
  if (attempt.timerDeadlineAt === null) return attempt.remainingTimeSeconds;
  const deadline = Date.parse(attempt.timerDeadlineAt);
  if (Number.isNaN(deadline)) return attempt.remainingTimeSeconds;
  return Math.max(0, Math.ceil((deadline - nowMs) / 1000));
}

/** True when an in-progress timed attempt has reached its end time. */
export function isAttemptExpired(attempt: StudentTestAttempt, nowMs: number = Date.now()): boolean {
  if (attempt.status !== 'in-progress' || attempt.timerDeadlineAt === null) return false;
  return attemptRemainingSeconds(attempt, nowMs) === 0;
}

/** Only multiple-choice and true / false questions have a stored answer index in this version. */
export function isQuestionAutoGraded(question: Question): boolean {
  return (
    (question.type === 'multiple-choice' || question.type === 'true-false') &&
    Number.isInteger(question.answer) &&
    question.answer >= 0 &&
    question.answer < question.choices.length
  );
}

function selectedChoiceIndex(answers: Record<string, string>, questionId: string): number | null {
  const raw = answers[questionId];
  if (typeof raw !== 'string' || !/^\d+$/.test(raw)) return null;
  const index = Number(raw);
  return Number.isInteger(index) && index >= 0 ? index : null;
}

/** Finds missing references and questions that cannot be auto-graded. */
export function gradingIssues(test: TeacherTest, questions: readonly Question[]): GradingIssues {
  const byId = new Map(questions.map((question) => [question.id, question]));
  const missingQuestionIds: string[] = [];
  const ungradableQuestionIds: string[] = [];
  for (const questionId of test.questionIds) {
    const question = byId.get(questionId);
    if (!question) missingQuestionIds.push(questionId);
    else if (!isQuestionAutoGraded(question)) ungradableQuestionIds.push(questionId);
  }
  return { missingQuestionIds, ungradableQuestionIds };
}

/** True when a question has a saved answer that fits one of its choices. */
export function isQuestionAnswered(question: Question | undefined, answers: Record<string, string>): boolean {
  if (!question || !isQuestionAutoGraded(question)) return false;
  const selected = selectedChoiceIndex(answers, question.id);
  return selected !== null && selected < question.choices.length;
}

/** Counts answered questions for the submit dialog. Missing or ungradable questions count as unanswered. */
export function answerProgress(
  test: TeacherTest,
  questions: readonly Question[],
  answers: Record<string, string>,
): AnswerProgress {
  const byId = new Map(questions.map((question) => [question.id, question]));
  let answeredCount = 0;
  for (const questionId of test.questionIds) {
    if (isQuestionAnswered(byId.get(questionId), answers)) answeredCount += 1;
  }
  return {
    answeredCount,
    unansweredCount: test.questionIds.length - answeredCount,
    totalCount: test.questionIds.length,
  };
}

/** Grades one attempt from the current Question Bank answers. Missing or unsupported questions count as unanswered. */
export function gradeAttempt(
  test: TeacherTest,
  questions: readonly Question[],
  answers: Record<string, string>,
): GradeResult {
  const byId = new Map(questions.map((question) => [question.id, question]));
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  for (const questionId of test.questionIds) {
    const question = byId.get(questionId);
    if (!question || !isQuestionAutoGraded(question)) {
      unansweredCount += 1;
      continue;
    }
    const selected = selectedChoiceIndex(answers, questionId);
    if (selected === null || selected >= question.choices.length) {
      unansweredCount += 1;
      continue;
    }
    if (selected === question.answer) correctCount += 1;
    else incorrectCount += 1;
  }

  const total = test.questionIds.length;
  const scorePercentage = total === 0 ? 0 : Math.round((correctCount / total) * 100);
  return { correctCount, incorrectCount, unansweredCount, scorePercentage };
}

/**
 * Starts a test attempt, or resumes the saved in-progress attempt for the same student and test.
 * A submitted attempt cannot be started again.
 */
export function startAttempt(
  attempts: StudentTestAttempt[],
  tests: readonly TeacherTest[],
  students: readonly Student[],
  studentId: string,
  testId: string,
  now: Date = new Date(),
): StartAttemptResult {
  const student = students.find((item) => item.id === studentId);
  if (!student) return { ok: false, errors: ['This student is no longer saved.'], attempts };

  const test = tests.find((item) => item.id === testId);
  if (!test) return { ok: false, errors: ['This test is no longer saved.'], attempts };
  if (test.status !== 'published') {
    return { ok: false, errors: ['This test is not published.'], attempts };
  }
  if (!isTestAvailableToStudent(test, student)) {
    return { ok: false, errors: ['This test is not available for this student.'], attempts };
  }
  if (test.questionIds.length === 0) {
    return { ok: false, errors: ['This test has no questions.'], attempts };
  }

  const existing = findAttemptForStudentTest(attempts, studentId, testId);
  if (existing) {
    if (existing.status === 'submitted') {
      return { ok: false, errors: ['This test was already submitted.'], attempts };
    }
    return { ok: true, attempts, attempt: existing, resumed: true };
  }

  const totalSeconds = test.timeLimitMinutes === null ? null : test.timeLimitMinutes * 60;
  const deadline = totalSeconds === null ? null : new Date(now.getTime() + totalSeconds * 1000).toISOString();
  const attempt: StudentTestAttempt = {
    id: nextAttemptId(attempts),
    testId,
    studentId,
    status: 'in-progress',
    answers: {},
    startedAt: now.toISOString(),
    submittedAt: null,
    remainingTimeSeconds: totalSeconds,
    currentQuestionIndex: 0,
    timerDeadlineAt: deadline,
    scorePercentage: null,
    correctCount: null,
    incorrectCount: null,
    unansweredCount: null,
  };
  return { ok: true, attempts: [...attempts, attempt], attempt, resumed: false };
}

/** Saves one selected answer. A submitted attempt cannot be changed. */
export function saveAttemptAnswer(
  attempts: StudentTestAttempt[],
  attemptId: string,
  questionId: string,
  choiceIndex: number,
  now: Date = new Date(),
): AttemptActionResult {
  const existing = attempts.find((attempt) => attempt.id === attemptId);
  if (!existing) return { ok: false, errors: ['This attempt is no longer saved.'], attempts };
  if (existing.status === 'submitted') {
    return { ok: false, errors: ['This test was already submitted and cannot be changed.'], attempts };
  }
  if (questionId.trim() === '' || !Number.isInteger(choiceIndex) || choiceIndex < 0) {
    return { ok: false, errors: ['Choose a valid answer option.'], attempts };
  }

  const remaining = attemptRemainingSeconds(existing, now.getTime());
  const attempt: StudentTestAttempt = {
    ...existing,
    answers: { ...existing.answers, [questionId.trim()]: String(choiceIndex) },
    remainingTimeSeconds: existing.timerDeadlineAt === null ? existing.remainingTimeSeconds : remaining,
  };
  return {
    ok: true,
    attempt,
    attempts: attempts.map((item) => (item.id === attemptId ? attempt : item)),
  };
}

/** Saves the current question number so reload can continue on the same question. */
export function moveAttemptQuestion(
  attempts: StudentTestAttempt[],
  attemptId: string,
  questionIndex: number,
  now: Date = new Date(),
): AttemptActionResult {
  const existing = attempts.find((attempt) => attempt.id === attemptId);
  if (!existing) return { ok: false, errors: ['This attempt is no longer saved.'], attempts };
  if (existing.status === 'submitted') {
    return { ok: false, errors: ['This test was already submitted and cannot be changed.'], attempts };
  }
  if (!Number.isInteger(questionIndex) || questionIndex < 0) {
    return { ok: false, errors: ['Choose a valid question number.'], attempts };
  }

  const remaining = attemptRemainingSeconds(existing, now.getTime());
  const attempt: StudentTestAttempt = {
    ...existing,
    currentQuestionIndex: questionIndex,
    remainingTimeSeconds: existing.timerDeadlineAt === null ? existing.remainingTimeSeconds : remaining,
  };
  return {
    ok: true,
    attempt,
    attempts: attempts.map((item) => (item.id === attemptId ? attempt : item)),
  };
}

/**
 * Submits an in-progress attempt, grades it, and makes it read-only.
 * A second submit does not change the saved attempt.
 */
export function submitAttempt(
  attempts: StudentTestAttempt[],
  test: TeacherTest,
  questions: readonly Question[],
  attemptId: string,
  now: Date = new Date(),
): AttemptActionResult {
  const existing = attempts.find((attempt) => attempt.id === attemptId);
  if (!existing) return { ok: false, errors: ['This attempt is no longer saved.'], attempts };
  if (existing.status === 'submitted') {
    return { ok: false, errors: ['This test was already submitted.'], attempts };
  }
  if (existing.testId !== test.id) {
    return { ok: false, errors: ['This attempt does not match this test.'], attempts };
  }

  const graded = gradeAttempt(test, questions, existing.answers);
  const remaining = test.timeLimitMinutes === null ? null : attemptRemainingSeconds(existing, now.getTime()) ?? 0;
  const attempt: StudentTestAttempt = {
    ...existing,
    status: 'submitted',
    submittedAt: now.toISOString(),
    remainingTimeSeconds: remaining,
    scorePercentage: graded.scorePercentage,
    correctCount: graded.correctCount,
    incorrectCount: graded.incorrectCount,
    unansweredCount: graded.unansweredCount,
  };
  return {
    ok: true,
    attempt,
    attempts: attempts.map((item) => (item.id === attemptId ? attempt : item)),
  };
}
