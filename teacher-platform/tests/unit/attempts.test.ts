import { afterEach, describe, expect, it, vi } from 'vitest';
import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  QUESTION_BANK_SCHEMA,
  type Question,
  type QuestionBank,
} from '@/core/questions/schema';
import type { Student } from '@/core/students/student';
import {
  publishTest,
  unpublishTest,
  updateTest,
} from '@/core/tests/actions';
import type { TeacherTest, TestInput } from '@/core/tests/teacherTest';
import {
  answerProgress,
  attemptRemainingSeconds,
  availableTestsForStudent,
  findAttemptForStudentTest,
  gradeAttempt,
  gradingIssues,
  isAttemptExpired,
  isQuestionAnswered,
  isQuestionAutoGraded,
  isTestAvailableToStudent,
  moveAttemptQuestion,
  nextAttemptId,
  saveAttemptAnswer,
  startAttempt,
  studentTestStatus,
  submitAttempt,
  submittedAttemptCount,
  submittedAttemptsForTest,
} from '@/core/attempts/actions';
import {
  ATTEMPT_STATUS_LABEL,
  validateStudentTestAttempt,
  type StudentTestAttempt,
} from '@/core/attempts/studentTestAttempt';
import {
  ATTEMPT_STORAGE_KEY,
  ATTEMPT_STORAGE_SCHEMA,
  ATTEMPT_STORAGE_VERSION,
  loadAttempts,
  parseStoredAttempts,
  saveAttempts,
  serializeAttempts,
} from '@/core/storage/attemptStorage';
import { TEST_STORAGE_KEY } from '@/core/storage/testStorage';
import { STUDENT_STORAGE_KEY } from '@/core/storage/studentStorage';
import type { StorageLike } from '@/core/storage/browserStorage';

class MemoryStorage implements StorageLike {
  readonly data = new Map<string, string>();

  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }

  removeItem(key: string): void {
    this.data.delete(key);
  }
}

const CREATED_AT = '2026-12-27T09:00:00.000Z';
const NOW = new Date('2026-12-27T10:00:00.000Z');
const NOW_ISO = NOW.toISOString();

const classes: SchoolClass[] = [
  {
    id: 'class-001',
    name: 'Grade 5 Math',
    grade: 'Grade 5',
    subject: 'math',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  {
    id: 'class-002',
    name: 'Grade 5 Science',
    grade: 'Grade 5',
    subject: 'science',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  {
    id: 'class-003',
    name: 'Grade 6 Math',
    grade: 'Grade 6',
    subject: 'math',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
];

const students: Student[] = [
  {
    id: 'student-001',
    studentNumber: 'STU-1001',
    fullName: 'Maya Patel',
    grade: 'Grade 5',
    classId: 'class-001',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  {
    id: 'student-002',
    studentNumber: 'STU-1002',
    fullName: 'Liam Chen',
    grade: 'Grade 5',
    classId: 'class-002',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  {
    id: 'student-003',
    studentNumber: 'STU-1003',
    fullName: 'Noor Ali',
    grade: 'Grade 5',
    classId: 'class-001',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  {
    id: 'student-004',
    studentNumber: 'STU-1004',
    fullName: 'Ava Brooks',
    grade: 'Grade 6',
    classId: 'class-003',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  {
    id: 'student-005',
    studentNumber: 'STU-1005',
    fullName: 'Sam Rivera',
    grade: 'Grade 5',
    classId: null,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
];

const questionMath: Question = {
  id: 'q-math-1',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'easy',
  text: 'What is 7 × 8?',
  choices: ['48', '56', '64', '72'],
  answer: 1,
  why: '7 × 8 = 56.',
};

const questionTrueFalse: Question = {
  id: 'q-math-2',
  topic: 'math',
  type: 'true-false',
  difficulty: 'easy',
  text: 'A square has four equal sides.',
  choices: ['True', 'False'],
  answer: 0,
  why: 'A square has four equal sides.',
};

const questionMathThree: Question = {
  id: 'q-math-3',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'medium',
  text: 'What is 25% of 80?',
  choices: ['15', '20', '25', '40'],
  answer: 1,
  why: '25% of 80 is 20.',
};

const questionShortAnswer: Question = {
  id: 'q-short-1',
  topic: 'math',
  type: 'short-answer',
  difficulty: 'medium',
  text: 'Explain how you found the answer.',
  choices: ['A', 'B'],
  answer: 0,
  why: 'Teacher review is needed.',
};

const questionBadAnswer: Question = {
  id: 'q-bad-1',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'easy',
  text: 'Broken question with an out-of-range answer.',
  choices: ['One', 'Two'],
  answer: 7,
  why: 'Broken saved answer index.',
};

function makeBank(questions: Question[]): QuestionBank {
  return { schema: QUESTION_BANK_SCHEMA, version: 1, questions };
}

const bank = makeBank([questionMath, questionTrueFalse, questionMathThree, questionShortAnswer, questionBadAnswer]);

function makeTest(overrides: Partial<TeacherTest> = {}): TeacherTest {
  return {
    id: 'test-001',
    title: 'Grade 5 Math Check',
    subject: 'math',
    grade: 'Grade 5',
    description: 'A short math check.',
    instructions: 'Answer every question.',
    classId: 'class-001',
    timeLimitMinutes: 10,
    questionIds: ['q-math-1', 'q-math-2'],
    status: 'draft',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    ...overrides,
  };
}

const draftTest = makeTest();
const publishedTest = makeTest({ status: 'published' });
const publishedNoClass = makeTest({
  id: 'test-002',
  title: 'Grade 5 All Classes Check',
  classId: null,
  timeLimitMinutes: null,
  status: 'published',
});
const publishedScience = makeTest({
  id: 'test-003',
  title: 'Grade 5 Science Check',
  subject: 'science',
  classId: 'class-002',
  questionIds: ['q-math-2'],
  status: 'published',
});
const publishedGrade6 = makeTest({
  id: 'test-004',
  title: 'Grade 6 Math Check',
  grade: 'Grade 6',
  classId: 'class-003',
  questionIds: ['q-math-3'],
  status: 'published',
});

const tests = [publishedTest, publishedNoClass, publishedScience, publishedGrade6, draftTest];

afterEach(() => {
  vi.restoreAllMocks();
});

function firstAttempt(overrides: Partial<TeacherTest> = {}): StudentTestAttempt {
  const result = startAttempt([], [makeTest({ status: 'published', ...overrides })], students, 'student-001', 'test-001', NOW);
  if (!result.ok) throw new Error(result.errors.join(' '));
  return result.attempt;
}

function submittedAttempt(overrides: Partial<StudentTestAttempt> = {}): StudentTestAttempt {
  return {
    id: 'attempt-001',
    testId: 'test-001',
    studentId: 'student-001',
    status: 'submitted',
    answers: { 'q-math-1': '1', 'q-math-2': '0' },
    startedAt: NOW_ISO,
    submittedAt: '2026-12-27T10:05:00.000Z',
    remainingTimeSeconds: 300,
    currentQuestionIndex: 1,
    timerDeadlineAt: '2026-12-27T10:10:00.000Z',
    scorePercentage: 100,
    correctCount: 2,
    incorrectCount: 0,
    unansweredCount: 0,
    ...overrides,
  };
}

describe('test publication lifecycle', () => {
  it('publishes a valid draft test and keeps other tests and question ids unchanged', () => {
    const result = publishTest([draftTest], bank, classes, 'test-001');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.teacherTest.status).toBe('published');
    expect(result.teacherTest.questionIds).toEqual(['q-math-1', 'q-math-2']);
    expect(result.teacherTest.title).toBe(draftTest.title);
    expect(result.tests).toHaveLength(1);
    expect(draftTest.status).toBe('draft');
  });

  it('rejects publishing already published, missing, or invalid tests', () => {
    expect(publishTest([publishedTest], bank, classes, 'test-001')).toMatchObject({
      ok: false,
      errors: ['This test is already published.'],
    });
    expect(publishTest([], bank, classes, 'test-001')).toMatchObject({
      ok: false,
      errors: ['This test is no longer saved.'],
    });

    const missingQuestion = makeTest({ questionIds: ['q-math-1', 'ghost-1'] });
    const missing = publishTest([missingQuestion], bank, classes, 'test-001');
    expect(missing.ok).toBe(false);
    if (!missing.ok) expect(missing.errors.join(' ')).toContain('is not in the Question Bank');

    const shortAnswer = makeTest({ questionIds: ['q-math-1', 'q-short-1'] });
    const unsupported = publishTest([shortAnswer], bank, classes, 'test-001');
    expect(unsupported.ok).toBe(false);
    if (!unsupported.ok) expect(unsupported.errors.join(' ')).toContain('cannot be auto-graded');

    const badAnswer = makeTest({ questionIds: ['q-math-1', 'q-bad-1'] });
    const broken = publishTest([badAnswer], bank, classes, 'test-001');
    expect(broken.ok).toBe(false);
    if (!broken.ok) expect(broken.errors.join(' ')).toContain('has no valid correct answer');

    const badClass = makeTest({ classId: 'ghost-class' });
    const classResult = publishTest([badClass], bank, classes, 'test-001');
    expect(classResult.ok).toBe(false);
    if (!classResult.ok) expect(classResult.errors.join(' ')).toContain('does not exist');

    const wrongGradeClass = makeTest({ classId: 'class-003' });
    const gradeResult = publishTest([wrongGradeClass], bank, classes, 'test-001');
    expect(gradeResult.ok).toBe(false);
    if (!gradeResult.ok) expect(gradeResult.errors.join(' ')).toContain('The selected class is for Grade 6');

    const emptyQuestions = makeTest({ questionIds: [] });
    const emptyResult = publishTest([emptyQuestions], bank, classes, 'test-001');
    expect(emptyResult.ok).toBe(false);
    if (!emptyResult.ok) expect(emptyResult.errors).toContain('Select at least one question.');
  });

  it('unpublishes a test back to draft and rejects unpublication of drafts or missing tests', () => {
    const result = unpublishTest([publishedTest], 'test-001');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.teacherTest.status).toBe('draft');
    expect(result.teacherTest.questionIds).toEqual(publishedTest.questionIds);

    expect(unpublishTest([draftTest], 'test-001')).toMatchObject({
      ok: false,
      errors: ['This test is not published.'],
    });
    expect(unpublishTest([], 'test-001')).toMatchObject({
      ok: false,
      errors: ['This test is no longer saved.'],
    });
  });

  it('blocks editing a published test until it is unpublished', () => {
    const input: TestInput = {
      title: 'Changed title',
      subject: 'math',
      grade: 'Grade 5',
      description: '',
      instructions: '',
      classId: 'class-001',
      timeLimitMinutes: 10,
      questionIds: ['q-math-1', 'q-math-2'],
    };
    const blocked = updateTest([publishedTest], bank, classes, 'test-001', input);
    expect(blocked).toMatchObject({ ok: false, errors: ['Unpublish this test before editing it.'] });

    const unpublished = unpublishTest([publishedTest], 'test-001');
    expect(unpublished.ok).toBe(true);
    if (!unpublished.ok) return;
    const edited = updateTest(unpublished.tests, bank, classes, 'test-001', input);
    expect(edited.ok).toBe(true);
    if (edited.ok) expect(edited.teacherTest.title).toBe('Changed title');
  });
});

describe('student test availability and status', () => {
  it('shows only published tests that match grade and assigned class', () => {
    const maya = students[0]!;
    const liam = students[1]!;
    const ava = students[3]!;
    const sam = students[4]!;

    expect(availableTestsForStudent(tests, maya).map((test) => test.id)).toEqual(['test-001', 'test-002']);
    expect(availableTestsForStudent(tests, liam).map((test) => test.id)).toEqual(['test-002', 'test-003']);
    expect(availableTestsForStudent(tests, ava).map((test) => test.id)).toEqual(['test-004']);
    expect(availableTestsForStudent(tests, sam).map((test) => test.id)).toEqual(['test-002']);

    expect(isTestAvailableToStudent(publishedTest, maya)).toBe(true);
    expect(isTestAvailableToStudent(draftTest, maya)).toBe(false);
    expect(isTestAvailableToStudent(publishedScience, maya)).toBe(false);
    expect(isTestAvailableToStudent(publishedGrade6, maya)).toBe(false);
    expect(isTestAvailableToStudent(publishedNoClass, sam)).toBe(true);
    expect(isTestAvailableToStudent(publishedTest, sam)).toBe(false);
    expect(availableTestsForStudent(tests, maya)).not.toContain(draftTest);
  });

  it('reports available, in-progress and submitted status for the correct student and test', () => {
    const inProgress = firstAttempt();
    const submitted = submittedAttempt({ id: 'attempt-002', studentId: 'student-003' });
    const list = [inProgress, submitted];

    expect(studentTestStatus(list, 'student-001', 'test-001')).toBe('in-progress');
    expect(studentTestStatus(list, 'student-003', 'test-001')).toBe('submitted');
    expect(studentTestStatus(list, 'student-003', 'test-002')).toBe('available');
    expect(studentTestStatus([], 'student-001', 'test-001')).toBe('available');
    expect(findAttemptForStudentTest(list, 'student-001', 'test-001')).toEqual(inProgress);
    expect(findAttemptForStudentTest(list, 'student-004', 'test-001')).toBeNull();
    expect(ATTEMPT_STATUS_LABEL).toEqual({ 'in-progress': 'In progress', submitted: 'Submitted' });
  });

  it('lists and counts only submitted attempts for a test', () => {
    const inProgress = firstAttempt();
    const submittedOne = submittedAttempt({ id: 'attempt-002', studentId: 'student-003' });
    const submittedSameTest = submittedAttempt({ id: 'attempt-003', studentId: 'student-005' });
    const otherTest = submittedAttempt({ id: 'attempt-004', testId: 'test-002' });
    const list = [inProgress, submittedOne, submittedSameTest, otherTest];

    expect(submittedAttemptsForTest(list, 'test-001').map((attempt) => attempt.id)).toEqual(['attempt-002', 'attempt-003']);
    expect(submittedAttemptCount(list, 'test-001')).toBe(2);
    expect(submittedAttemptCount(list, 'test-002')).toBe(1);
    expect(submittedAttemptCount(list, 'deleted-test')).toBe(0);
  });
});

describe('student test attempts', () => {
  it('creates one timed attempt with a fixed deadline and resumes it instead of duplicating', () => {
    const started = startAttempt([], tests, students, 'student-001', 'test-001', NOW);
    expect(started.ok).toBe(true);
    if (!started.ok) return;
    expect(started.resumed).toBe(false);
    expect(started.attempt).toMatchObject({
      id: 'attempt-001',
      testId: 'test-001',
      studentId: 'student-001',
      status: 'in-progress',
      answers: {},
      startedAt: NOW_ISO,
      submittedAt: null,
      remainingTimeSeconds: 600,
      currentQuestionIndex: 0,
      timerDeadlineAt: '2026-12-27T10:10:00.000Z',
      scorePercentage: null,
      correctCount: null,
      incorrectCount: null,
      unansweredCount: null,
    });
    expect(started.attempts).toHaveLength(1);

    const resumed = startAttempt(started.attempts, tests, students, 'student-001', 'test-001', NOW);
    expect(resumed.ok).toBe(true);
    if (!resumed.ok) return;
    expect(resumed.resumed).toBe(true);
    expect(resumed.attempt).toEqual(started.attempt);
    expect(resumed.attempts).toEqual(started.attempts);
    expect(started.attempts).toHaveLength(1);
  });

  it('creates an untimed attempt with no timer deadline', () => {
    const started = startAttempt([], tests, students, 'student-005', 'test-002', NOW);
    expect(started.ok).toBe(true);
    if (!started.ok) return;
    expect(started.attempt.remainingTimeSeconds).toBeNull();
    expect(started.attempt.timerDeadlineAt).toBeNull();
    expect(attemptRemainingSeconds(started.attempt, NOW.getTime() + 999000)).toBeNull();
    expect(isAttemptExpired(started.attempt, NOW.getTime() + 999000)).toBe(false);
  });

  it('blocks starting missing, draft, already submitted or unavailable tests', () => {
    expect(startAttempt([], tests, students, 'ghost', 'test-001', NOW)).toMatchObject({
      ok: false,
      errors: ['This student is no longer saved.'],
    });
    expect(startAttempt([], tests, students, 'student-001', 'ghost', NOW)).toMatchObject({
      ok: false,
      errors: ['This test is no longer saved.'],
    });
    const draftAttempt = startAttempt([], [draftTest], students, 'student-001', 'test-001', NOW);
    expect(draftAttempt).toMatchObject({ ok: false, errors: ['This test is not published.'] });

    const wrongClass = startAttempt([], tests, students, 'student-001', 'test-003', NOW);
    expect(wrongClass).toMatchObject({ ok: false, errors: ['This test is not available for this student.'] });

    const wrongGrade = startAttempt([], tests, students, 'student-004', 'test-001', NOW);
    expect(wrongGrade.ok).toBe(false);

    const unassigned = startAttempt([], tests, students, 'student-005', 'test-001', NOW);
    expect(unassigned.ok).toBe(false);

    const submitted = submittedAttempt();
    const repeat = startAttempt([submitted], tests, students, 'student-001', 'test-001', NOW);
    expect(repeat).toMatchObject({ ok: false, errors: ['This test was already submitted.'] });
  });

  it('creates the next free attempt id', () => {
    expect(nextAttemptId([])).toBe('attempt-001');
    expect(nextAttemptId([submittedAttempt({ id: 'attempt-001' })])).toBe('attempt-002');
    expect(nextAttemptId([submittedAttempt({ id: 'attempt-001' }), submittedAttempt({ id: 'attempt-005', studentId: 'student-003' })])).toBe('attempt-006');
    expect(nextAttemptId([submittedAttempt({ id: 'custom-id' })])).toBe('attempt-001');
  });

  it('saves answer selections and keeps the previous attempt list unchanged', () => {
    const started = startAttempt([], tests, students, 'student-001', 'test-001', NOW);
    if (!started.ok) throw new Error('start failed');
    const first = saveAttemptAnswer(started.attempts, 'attempt-001', 'q-math-1', 1, new Date(NOW.getTime() + 30000));
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.attempt.answers).toEqual({ 'q-math-1': '1' });
    expect(first.attempt.remainingTimeSeconds).toBe(570);
    expect(started.attempts[0]!.answers).toEqual({});
    expect(started.attempts[0]!.remainingTimeSeconds).toBe(600);

    const second = saveAttemptAnswer(first.attempts, 'attempt-001', 'q-math-2', 0, new Date(NOW.getTime() + 45000));
    expect(second.ok).toBe(true);
    if (!second.ok) return;
    expect(second.attempt.answers).toEqual({ 'q-math-1': '1', 'q-math-2': '0' });
    expect(second.attempt.remainingTimeSeconds).toBe(555);
    expect(first.attempts[0]!.answers).toEqual({ 'q-math-1': '1' });

    const changed = saveAttemptAnswer(second.attempts, 'attempt-001', 'q-math-1', 2, new Date(NOW.getTime() + 60000));
    expect(changed.ok).toBe(true);
    if (changed.ok) expect(changed.attempt.answers).toEqual({ 'q-math-1': '2', 'q-math-2': '0' });
  });

  it('rejects invalid answers, missing attempts and changes to submitted attempts', () => {
    const started = startAttempt([], tests, students, 'student-001', 'test-001', NOW);
    if (!started.ok) throw new Error('start failed');

    expect(saveAttemptAnswer(started.attempts, 'ghost', 'q-math-1', 1)).toMatchObject({
      ok: false,
      errors: ['This attempt is no longer saved.'],
    });
    for (const badIndex of [-1, 1.5, Number.NaN]) {
      expect(saveAttemptAnswer(started.attempts, 'attempt-001', 'q-math-1', badIndex)).toMatchObject({
        ok: false,
        errors: ['Choose a valid answer option.'],
      });
    }
    expect(saveAttemptAnswer(started.attempts, 'attempt-001', '  ', 1)).toMatchObject({
      ok: false,
      errors: ['Choose a valid answer option.'],
    });

    const submitted = submittedAttempt();
    expect(saveAttemptAnswer([submitted], 'attempt-001', 'q-math-1', 0)).toMatchObject({
      ok: false,
      errors: ['This test was already submitted and cannot be changed.'],
    });
    expect(moveAttemptQuestion([submitted], 'attempt-001', 0)).toMatchObject({
      ok: false,
      errors: ['This test was already submitted and cannot be changed.'],
    });
  });

  it('saves the current question and rejects invalid navigation', () => {
    const started = startAttempt([], tests, students, 'student-001', 'test-001', NOW);
    if (!started.ok) throw new Error('start failed');

    const moved = moveAttemptQuestion(started.attempts, 'attempt-001', 1, new Date(NOW.getTime() + 20000));
    expect(moved.ok).toBe(true);
    if (!moved.ok) return;
    expect(moved.attempt.currentQuestionIndex).toBe(1);
    expect(moved.attempt.remainingTimeSeconds).toBe(580);
    expect(started.attempts[0]!.currentQuestionIndex).toBe(0);

    expect(moveAttemptQuestion(started.attempts, 'ghost', 1)).toMatchObject({ ok: false, errors: ['This attempt is no longer saved.'] });
    for (const badIndex of [-1, 0.5, Number.NaN]) {
      expect(moveAttemptQuestion(started.attempts, 'attempt-001', badIndex)).toMatchObject({
        ok: false,
        errors: ['Choose a valid question number.'],
      });
    }

    const untimed = startAttempt([], tests, students, 'student-005', 'test-002', NOW);
    if (!untimed.ok) throw new Error('untimed start failed');
    const movedUntimed = moveAttemptQuestion(untimed.attempts, 'attempt-001', 1, new Date(NOW.getTime() + 50000));
    expect(movedUntimed.ok).toBe(true);
    if (movedUntimed.ok) {
      expect(movedUntimed.attempt.currentQuestionIndex).toBe(1);
      expect(movedUntimed.attempt.remainingTimeSeconds).toBeNull();
    }
  });

  it('computes timer remaining time from the fixed deadline and detects expiry', () => {
    const attempt = firstAttempt();
    expect(attemptRemainingSeconds(attempt, NOW.getTime())).toBe(600);
    expect(attemptRemainingSeconds(attempt, NOW.getTime() + 125000)).toBe(475);
    expect(attemptRemainingSeconds(attempt, NOW.getTime() + 599100)).toBe(1);
    expect(attemptRemainingSeconds(attempt, NOW.getTime() + 600000)).toBe(0);
    expect(attemptRemainingSeconds(attempt, NOW.getTime() + 700000)).toBe(0);

    expect(isAttemptExpired(attempt, NOW.getTime())).toBe(false);
    expect(isAttemptExpired(attempt, NOW.getTime() + 599000)).toBe(false);
    expect(isAttemptExpired(attempt, NOW.getTime() + 600000)).toBe(true);
    expect(isAttemptExpired(attempt, NOW.getTime() + 600500)).toBe(true);
    expect(attemptRemainingSeconds(attempt, NOW.getTime() + 599000)).toBe(1);

    expect(isAttemptExpired(submittedAttempt(), NOW.getTime() + 900000)).toBe(false);
    expect(attemptRemainingSeconds(submittedAttempt(), NOW.getTime() + 900000)).toBe(0);
  });
});

describe('grading and submission', () => {
  it('checks auto-gradable questions honestly', () => {
    expect(isQuestionAutoGraded(questionMath)).toBe(true);
    expect(isQuestionAutoGraded(questionTrueFalse)).toBe(true);
    expect(isQuestionAutoGraded(questionShortAnswer)).toBe(false);
    expect(isQuestionAutoGraded(questionBadAnswer)).toBe(false);
    expect(isQuestionAutoGraded({ ...questionMath, answer: -1 })).toBe(false);
  });

  it('grades correct, incorrect and unanswered answers from the stored answer index', () => {
    const test = makeTest({ questionIds: ['q-math-1', 'q-math-2', 'q-math-3'] });
    const allCorrect = gradeAttempt(test, bank.questions, { 'q-math-1': '1', 'q-math-2': '0', 'q-math-3': '1' });
    expect(allCorrect).toEqual({ correctCount: 3, incorrectCount: 0, unansweredCount: 0, scorePercentage: 100 });

    const mixed = gradeAttempt(test, bank.questions, { 'q-math-1': '1', 'q-math-2': '1' });
    expect(mixed).toEqual({ correctCount: 1, incorrectCount: 1, unansweredCount: 1, scorePercentage: 33 });

    const wrong = gradeAttempt(test, bank.questions, { 'q-math-1': '0', 'q-math-2': '1', 'q-math-3': '3' });
    expect(wrong).toEqual({ correctCount: 0, incorrectCount: 3, unansweredCount: 0, scorePercentage: 0 });

    const empty = gradeAttempt(test, bank.questions, {});
    expect(empty).toEqual({ correctCount: 0, incorrectCount: 0, unansweredCount: 3, scorePercentage: 0 });

    const outOfRange = gradeAttempt(makeTest({ questionIds: ['q-math-1'] }), bank.questions, { 'q-math-1': '9' });
    expect(outOfRange).toEqual({ correctCount: 0, incorrectCount: 0, unansweredCount: 1, scorePercentage: 0 });
  });

  it('counts missing and unsupported questions as unanswered and reports grading issues', () => {
    const test = makeTest({ questionIds: ['q-math-1', 'ghost-q', 'q-short-1'] });
    expect(gradingIssues(test, bank.questions)).toEqual({
      missingQuestionIds: ['ghost-q'],
      ungradableQuestionIds: ['q-short-1'],
    });
    expect(gradingIssues(makeTest(), bank.questions)).toEqual({ missingQuestionIds: [], ungradableQuestionIds: [] });

    const answers = { 'q-math-1': '1', 'ghost-q': '0', 'q-short-1': '0' };
    expect(gradeAttempt(test, bank.questions, answers)).toEqual({
      correctCount: 1,
      incorrectCount: 0,
      unansweredCount: 2,
      scorePercentage: 33,
    });
    expect(answerProgress(test, bank.questions, answers)).toEqual({ answeredCount: 1, unansweredCount: 2, totalCount: 3 });
    expect(isQuestionAnswered(questionMath, answers)).toBe(true);
    expect(isQuestionAnswered(questionShortAnswer, answers)).toBe(false);
    expect(isQuestionAnswered(undefined, answers)).toBe(false);
    expect(isQuestionAnswered({ ...questionMath, id: 'q-math-1' }, { 'q-math-1': '9' })).toBe(false);
  });

  it('manually submits an attempt, grades it, and makes it read-only', () => {
    const started = startAttempt([], tests, students, 'student-001', 'test-001', NOW);
    if (!started.ok) throw new Error('start failed');
    const answered = saveAttemptAnswer(started.attempts, 'attempt-001', 'q-math-1', 1, new Date(NOW.getTime() + 10000));
    if (!answered.ok) throw new Error('answer failed');
    const submitTime = new Date(NOW.getTime() + 60000);
    const submitted = submitAttempt(answered.attempts, publishedTest, bank.questions, 'attempt-001', submitTime);
    expect(submitted.ok).toBe(true);
    if (!submitted.ok) return;
    expect(submitted.attempt).toMatchObject({
      status: 'submitted',
      submittedAt: submitTime.toISOString(),
      remainingTimeSeconds: 540,
      scorePercentage: 50,
      correctCount: 1,
      incorrectCount: 0,
      unansweredCount: 1,
    });
    expect(submitted.attempt.answers).toEqual({ 'q-math-1': '1' });
    expect(answered.attempts[0]!.status).toBe('in-progress');
    expect(submitted.attempts[0]!.status).toBe('submitted');
  });

  it('auto-submits an expired timed attempt with zero time left', () => {
    const attempt = firstAttempt({ timeLimitMinutes: 1 });
    expect(attempt.remainingTimeSeconds).toBe(60);
    expect(isAttemptExpired(attempt, NOW.getTime() + 60000)).toBe(true);

    const expiredSubmit = submitAttempt([attempt], makeTest({ status: 'published', timeLimitMinutes: 1 }), bank.questions, attempt.id, new Date(NOW.getTime() + 61000));
    expect(expiredSubmit.ok).toBe(true);
    if (!expiredSubmit.ok) return;
    expect(expiredSubmit.attempt.status).toBe('submitted');
    expect(expiredSubmit.attempt.remainingTimeSeconds).toBe(0);
    expect(expiredSubmit.attempt.unansweredCount).toBe(2);
    expect(expiredSubmit.attempt.scorePercentage).toBe(0);
  });

  it('prevents duplicate submission and keeps the first submission unchanged', () => {
    const submitted = submittedAttempt();
    const later = new Date(NOW.getTime() + 500000);
    const again = submitAttempt([submitted], publishedTest, bank.questions, 'attempt-001', later);
    expect(again).toMatchObject({ ok: false, errors: ['This test was already submitted.'], attempts: [submitted] });
    if (!again.ok) expect(again.attempts[0]).toEqual(submitted);

    const missing = submitAttempt([], publishedTest, bank.questions, 'ghost', later);
    expect(missing).toMatchObject({ ok: false, errors: ['This attempt is no longer saved.'] });

    const wrongTest = submitAttempt([firstAttempt()], publishedNoClass, bank.questions, 'attempt-001', later);
    expect(wrongTest).toMatchObject({ ok: false, errors: ['This attempt does not match this test.'] });
  });

  it('submits an untimed attempt with null remaining time', () => {
    const started = startAttempt([], tests, students, 'student-005', 'test-002', NOW);
    if (!started.ok) throw new Error('start failed');
    const answered = saveAttemptAnswer(started.attempts, 'attempt-001', 'q-math-1', 1, new Date(NOW.getTime() + 10000));
    if (!answered.ok) throw new Error('answer failed');
    const submitted = submitAttempt(answered.attempts, publishedNoClass, bank.questions, 'attempt-001', new Date(NOW.getTime() + 20000));
    expect(submitted.ok).toBe(true);
    if (submitted.ok) {
      expect(submitted.attempt.status).toBe('submitted');
      expect(submitted.attempt.remainingTimeSeconds).toBeNull();
      expect(submitted.attempt.correctCount).toBe(1);
    }
  });
});

describe('attempt storage, reload and safe parsing', () => {
  it('uses its own key and versioned envelope without touching other saved data', () => {
    const storage = new MemoryStorage();
    storage.setItem(TEST_STORAGE_KEY, 'keep tests');
    storage.setItem(STUDENT_STORAGE_KEY, 'keep students');
    const attempt = firstAttempt();
    expect(saveAttempts([attempt], storage)).toBe(true);
    expect(storage.getItem(TEST_STORAGE_KEY)).toBe('keep tests');
    expect(storage.getItem(STUDENT_STORAGE_KEY)).toBe('keep students');
    expect(ATTEMPT_STORAGE_KEY).toBe('study-island-student-attempts-v1');

    const raw = JSON.parse(storage.getItem(ATTEMPT_STORAGE_KEY)!) as Record<string, unknown>;
    expect(raw.schema).toBe(ATTEMPT_STORAGE_SCHEMA);
    expect(raw.version).toBe(ATTEMPT_STORAGE_VERSION);
    expect(Array.isArray(raw.attempts)).toBe(true);

    const loaded = loadAttempts(storage);
    expect(loaded.source).toBe('saved');
    expect(loaded.notice).toBeUndefined();
    expect(loaded.attempts).toEqual([attempt]);
  });

  it('sorts answer keys when serializing and round-trips in-progress and submitted attempts', () => {
    const inProgress = firstAttempt();
    const withAnswers: StudentTestAttempt = {
      ...inProgress,
      answers: { 'q-math-2': '0', 'q-math-1': '1' },
      currentQuestionIndex: 1,
    };
    const submitted = submittedAttempt({ id: 'attempt-002', studentId: 'student-003' });
    const text = serializeAttempts([withAnswers, submitted]);
    expect(text.indexOf('"q-math-1"')).toBeLessThan(text.indexOf('"q-math-2"'));
    const parsed = parseStoredAttempts(text);
    expect(parsed).toEqual({ ok: true, attempts: [withAnswers, submitted] });
  });

  it('resumes the same attempt after reload with answers, question and remaining timer', () => {
    const storage = new MemoryStorage();
    const started = startAttempt([], tests, students, 'student-001', 'test-001', NOW);
    if (!started.ok) throw new Error('start failed');
    const answered = saveAttemptAnswer(started.attempts, 'attempt-001', 'q-math-1', 1, new Date(NOW.getTime() + 30000));
    if (!answered.ok) throw new Error('answer failed');
    const moved = moveAttemptQuestion(answered.attempts, 'attempt-001', 1, new Date(NOW.getTime() + 40000));
    if (!moved.ok) throw new Error('move failed');
    expect(saveAttempts(moved.attempts, storage)).toBe(true);

    const loaded = loadAttempts(storage);
    expect(loaded.attempts).toHaveLength(1);
    const restored = loaded.attempts[0]!;
    expect(restored.answers).toEqual({ 'q-math-1': '1' });
    expect(restored.currentQuestionIndex).toBe(1);
    expect(restored.timerDeadlineAt).toBe('2026-12-27T10:10:00.000Z');
    expect(attemptRemainingSeconds(restored, NOW.getTime() + 100000)).toBe(500);

    const resumed = startAttempt(loaded.attempts, tests, students, 'student-001', 'test-001', new Date(NOW.getTime() + 100000));
    expect(resumed.ok).toBe(true);
    if (!resumed.ok) return;
    expect(resumed.resumed).toBe(true);
    expect(resumed.attempt.id).toBe('attempt-001');
    expect(resumed.attempt.answers).toEqual({ 'q-math-1': '1' });
    expect(resumed.attempt.currentQuestionIndex).toBe(1);
    expect(resumed.attempts).toHaveLength(1);
  });

  it('handles missing, failing, malformed and broken saved attempt data safely', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const empty = new MemoryStorage();
    expect(loadAttempts(empty)).toEqual({ attempts: [], source: 'empty' });
    expect(loadAttempts(null)).toEqual({ attempts: [], source: 'empty' });

    const badJson = new MemoryStorage();
    badJson.setItem(ATTEMPT_STORAGE_KEY, 'not json');
    const badJsonResult = loadAttempts(badJson);
    expect(badJsonResult.attempts).toEqual([]);
    expect(badJsonResult.notice).toContain('not valid');
    expect(badJson.getItem(ATTEMPT_STORAGE_KEY)).toBeNull();

    const invalidEnvelope = parseStoredAttempts(JSON.stringify({ schema: 'wrong', version: 2, attempts: 'nope' }));
    expect(invalidEnvelope.ok).toBe(false);
    if (!invalidEnvelope.ok) {
      expect(invalidEnvelope.errors).toContain(`The "schema" field must be "${ATTEMPT_STORAGE_SCHEMA}".`);
      expect(invalidEnvelope.errors).toContain('The saved attempts version must be 1.');
      expect(invalidEnvelope.errors).toContain('The "attempts" field must be a list.');
    }

    const throwingStorage: StorageLike = {
      getItem() {
        throw new Error('read failed');
      },
      setItem() {
        throw new Error('write failed');
      },
      removeItem() {
        throw new Error('remove failed');
      },
    };
    expect(loadAttempts(throwingStorage).attempts).toEqual([]);
    expect(loadAttempts(throwingStorage).notice).toContain('could not be read');
    expect(saveAttempts([], throwingStorage)).toBe(false);
    expect(saveAttempts([], null)).toBe(false);
  });

  it('rejects invalid attempt records with clear errors', () => {
    expect(validateStudentTestAttempt(null)).toEqual({ errors: ['The attempt is not an object.'] });
    expect(validateStudentTestAttempt([])).toEqual({ errors: ['The attempt is not an object.'] });

    const invalid = validateStudentTestAttempt({
      id: 'Bad Id!',
      testId: '',
      studentId: '',
      status: 'paused',
      answers: { 'q-math-1': 'abc', '': '1' },
      startedAt: 'not-a-date',
      submittedAt: '2026-12-27T10:00:00.000Z',
      remainingTimeSeconds: -5,
      currentQuestionIndex: -1,
      timerDeadlineAt: 'soon',
      scorePercentage: 150,
      correctCount: 'two',
      incorrectCount: -1,
      unansweredCount: 1.5,
    });
    expect(invalid.attempt).toBeUndefined();
    const text = invalid.errors.join(' ');
    expect(text).toContain('unsupported characters');
    expect(text).toContain('test id is missing');
    expect(text).toContain('student id is missing');
    expect(text).toContain('Attempt status must be "in-progress" or "submitted".');
    expect(text).toContain('Attempt answer question ids must not be empty.');
    expect(text).toContain('must be a choice index as text');
    expect(text).toContain('Attempt start date is not valid.');
    expect(text).toContain('Attempt remaining time must be whole seconds or null.');
    expect(text).toContain('Attempt current question must be a whole number of zero or more.');
    expect(text).toContain('Attempt timer end date is not valid.');
    expect(text).toContain('Attempt score must be 0 to 100 or null.');
    expect(text).toContain('Attempt correct count must be a whole number or null.');
    expect(text).toContain('Attempt incorrect count must be a whole number or null.');
    expect(text).toContain('Attempt unanswered count must be a whole number or null.');

    const inProgressWithDate = validateStudentTestAttempt({ ...firstAttempt(), submittedAt: NOW_ISO });
    expect(inProgressWithDate.attempt).toBeUndefined();
    expect(inProgressWithDate.errors.join(' ')).toContain('An in-progress attempt must not have a submitted date.');

    const inProgressWithScore = validateStudentTestAttempt({ ...submittedAttempt(), status: 'in-progress', submittedAt: null });
    expect(inProgressWithScore.attempt).toBeUndefined();
    expect(inProgressWithScore.errors.join(' ')).toContain('An in-progress attempt must not have a score.');

    const submittedWithoutScore = validateStudentTestAttempt({ ...firstAttempt(), status: 'submitted', submittedAt: NOW_ISO });
    expect(submittedWithoutScore.attempt).toBeUndefined();
    expect(submittedWithoutScore.errors.join(' ')).toContain('A submitted attempt needs score counts.');

    const submittedWithoutDate = validateStudentTestAttempt({ ...submittedAttempt(), submittedAt: null });
    expect(submittedWithoutDate.attempt).toBeUndefined();
    expect(submittedWithoutDate.errors.join(' ')).toContain('A submitted attempt needs a valid submitted date.');
  });

  it('rejects duplicate attempt ids and duplicate student-test pairs in saved data', () => {
    const one = firstAttempt();
    const duplicateId = submittedAttempt({ id: one.id, studentId: 'student-003' });
    const idResult = parseStoredAttempts(JSON.stringify({
      schema: ATTEMPT_STORAGE_SCHEMA,
      version: ATTEMPT_STORAGE_VERSION,
      attempts: [one, duplicateId],
    }));
    expect(idResult.ok).toBe(false);
    if (!idResult.ok) expect(idResult.errors.join(' ')).toContain('id "attempt-001" is used more than once');

    const duplicatePair = submittedAttempt({ id: 'attempt-002', studentId: one.studentId, testId: one.testId });
    const pairResult = parseStoredAttempts(JSON.stringify({
      schema: ATTEMPT_STORAGE_SCHEMA,
      version: ATTEMPT_STORAGE_VERSION,
      attempts: [one, duplicatePair],
    }));
    expect(pairResult.ok).toBe(false);
    if (!pairResult.ok) expect(pairResult.errors.join(' ')).toContain('already has an attempt');

    const invalidRecord = parseStoredAttempts(JSON.stringify({
      schema: ATTEMPT_STORAGE_SCHEMA,
      version: ATTEMPT_STORAGE_VERSION,
      attempts: [{ ...one, status: 'paused' }],
    }));
    expect(invalidRecord.ok).toBe(false);
    if (!invalidRecord.ok) expect(invalidRecord.errors[0]).toContain('Attempt 1:');
  });

  it('keeps attempts for deleted students or tests without crashing', () => {
    const attempt = submittedAttempt({ studentId: 'deleted-student', testId: 'deleted-test' });
    const parsed = parseStoredAttempts(serializeAttempts([attempt]));
    expect(parsed.ok).toBe(true);
    if (parsed.ok) expect(parsed.attempts[0]).toEqual(attempt);

    const started = startAttempt([], tests, students, 'deleted-student', 'test-001', NOW);
    expect(started).toMatchObject({ ok: false, errors: ['This student is no longer saved.'] });

    const missingTest = startAttempt([attempt], tests, students, 'student-001', 'deleted-test', NOW);
    expect(missingTest).toMatchObject({ ok: false, errors: ['This test is no longer saved.'] });
    expect(submittedAttemptCount([attempt], 'deleted-test')).toBe(1);
  });
});
