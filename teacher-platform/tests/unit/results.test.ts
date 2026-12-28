import { describe, expect, it } from 'vitest';
import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  DEFAULT_RESULT_FILTERS,
  RESULT_MISSING_CLASS,
  RESULT_MISSING_STUDENT,
  RESULT_MISSING_SUBJECT,
  RESULT_MISSING_TEST,
  RESULT_NO_CLASS,
  RESULT_UNKNOWN_CLASS,
  RESULT_UNKNOWN_STUDENT_ID,
  buildSubmittedResultRows,
  countSubmittedAttempts,
  filterSubmittedResults,
  hasActiveResultFilters,
  scoreInRange,
  submittedAttemptsLabel,
  type ResultFilters,
} from '@/core/results/results';
import type { Student } from '@/core/students/student';
import type { TeacherTest } from '@/core/tests/teacherTest';

const CREATED_AT = '2026-12-27T09:00:00.000Z';
const STARTED_AT = '2026-12-27T10:00:00.000Z';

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
    classId: null,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  {
    id: 'student-005',
    studentNumber: 'STU-1005',
    fullName: 'Sam Rivera',
    grade: 'Grade 5',
    classId: 'ghost-class',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
];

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
    status: 'published',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    ...overrides,
  };
}

const tests: TeacherTest[] = [
  makeTest(),
  makeTest({
    id: 'test-002',
    title: 'Grade 5 Science Check',
    subject: 'science',
    classId: 'class-002',
    questionIds: ['q-science-1'],
  }),
  makeTest({
    id: 'test-003',
    title: 'Fractions Quick Check',
    classId: null,
    questionIds: ['q-math-1', 'q-math-2', 'q-math-3'],
  }),
];

function submittedAttempt(overrides: Partial<StudentTestAttempt> = {}): StudentTestAttempt {
  return {
    id: 'attempt-001',
    testId: 'test-001',
    studentId: 'student-001',
    status: 'submitted',
    answers: { 'q-math-1': '1', 'q-math-2': '0' },
    startedAt: STARTED_AT,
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

function inProgressAttempt(overrides: Partial<StudentTestAttempt> = {}): StudentTestAttempt {
  return {
    id: 'attempt-progress',
    testId: 'test-001',
    studentId: 'student-003',
    status: 'in-progress',
    answers: {},
    startedAt: STARTED_AT,
    submittedAt: null,
    remainingTimeSeconds: 600,
    currentQuestionIndex: 0,
    timerDeadlineAt: '2026-12-27T10:10:00.000Z',
    scorePercentage: null,
    correctCount: null,
    incorrectCount: null,
    unansweredCount: null,
    ...overrides,
  };
}

const rows = buildSubmittedResultRows(
  [
    submittedAttempt({
      id: 'attempt-maya-math',
      studentId: 'student-001',
      testId: 'test-001',
      submittedAt: '2026-12-27T10:05:00.000Z',
      scorePercentage: 33,
      correctCount: 1,
      incorrectCount: 1,
      unansweredCount: 1,
    }),
    submittedAttempt({
      id: 'attempt-liam-science',
      studentId: 'student-002',
      testId: 'test-002',
      submittedAt: '2026-12-27T10:25:00.000Z',
      scorePercentage: 55,
      correctCount: 0,
      incorrectCount: 1,
      unansweredCount: 0,
    }),
    submittedAttempt({
      id: 'attempt-noor-math',
      studentId: 'student-003',
      testId: 'test-001',
      submittedAt: '2026-12-27T10:15:00.000Z',
      scorePercentage: 100,
      correctCount: 2,
      incorrectCount: 0,
      unansweredCount: 0,
    }),
    submittedAttempt({
      id: 'attempt-ava-math',
      studentId: 'student-004',
      testId: 'test-003',
      submittedAt: '2026-12-27T10:20:00.000Z',
      scorePercentage: 70,
      correctCount: 2,
      incorrectCount: 0,
      unansweredCount: 1,
    }),
  ],
  students,
  classes,
  tests,
);

describe('submitted result rows', () => {
  it('keeps submitted attempts and excludes in-progress attempts', () => {
    const mixed = [
      inProgressAttempt(),
      submittedAttempt({ id: 'attempt-submitted', studentId: 'student-003' }),
    ];
    const built = buildSubmittedResultRows(mixed, students, classes, tests);
    expect(built).toHaveLength(1);
    expect(built[0]?.attempt.id).toBe('attempt-submitted');
    expect(built[0]?.attempt.status).toBe('submitted');
    expect(built.every((row) => row.attempt.status === 'submitted')).toBe(true);
    expect(countSubmittedAttempts(mixed)).toBe(1);
    expect(buildSubmittedResultRows([inProgressAttempt()], students, classes, tests)).toEqual([]);
  });

  it('joins real student, class and test records with grading facts', () => {
    const maya = rows.find((row) => row.attempt.id === 'attempt-maya-math');
    expect(maya).toMatchObject({
      studentName: 'Maya Patel',
      studentNumber: 'STU-1001',
      classId: 'class-001',
      className: 'Grade 5 Math',
      testId: 'test-001',
      testTitle: 'Grade 5 Math Check',
      subject: 'math',
      subjectName: 'Math',
      scorePercentage: 33,
      correctCount: 1,
      incorrectCount: 1,
      unansweredCount: 1,
      totalQuestions: 2,
    });
    expect(maya?.student?.id).toBe('student-001');
    expect(maya?.schoolClass?.id).toBe('class-001');
    expect(maya?.test?.id).toBe('test-001');
  });

  it('sorts newest submitted attempts first', () => {
    const built = buildSubmittedResultRows(
      [
        submittedAttempt({ id: 'attempt-old', submittedAt: '2026-12-27T10:01:00.000Z' }),
        submittedAttempt({ id: 'attempt-new', submittedAt: '2026-12-27T10:30:00.000Z' }),
        submittedAttempt({ id: 'attempt-middle', submittedAt: '2026-12-27T10:12:00.000Z' }),
      ],
      students,
      classes,
      tests,
    );
    expect(built.map((row) => row.attempt.id)).toEqual(['attempt-new', 'attempt-middle', 'attempt-old']);
    expect(rows.map((row) => row.attempt.id)).toEqual([
      'attempt-liam-science',
      'attempt-ava-math',
      'attempt-noor-math',
      'attempt-maya-math',
    ]);
  });

  it('handles missing student references with honest fallbacks', () => {
    const built = buildSubmittedResultRows(
      [submittedAttempt({ id: 'attempt-ghost-student', studentId: 'ghost-student' })],
      students,
      classes,
      tests,
    );
    expect(built).toHaveLength(1);
    expect(built[0]).toMatchObject({
      student: null,
      studentName: RESULT_MISSING_STUDENT,
      studentNumber: RESULT_UNKNOWN_STUDENT_ID,
      className: RESULT_UNKNOWN_CLASS,
      classId: null,
    });
    expect(built[0]?.studentName).toBe('Student not found');
    expect(built[0]?.studentNumber).toBe('Unknown');
  });

  it('handles missing and unassigned class references safely', () => {
    const built = buildSubmittedResultRows(
      [
        submittedAttempt({ id: 'attempt-missing-class', studentId: 'student-005' }),
        submittedAttempt({ id: 'attempt-no-class', studentId: 'student-004' }),
      ],
      students,
      classes,
      tests,
    );
    const missingClass = built.find((row) => row.attempt.id === 'attempt-missing-class');
    const noClass = built.find((row) => row.attempt.id === 'attempt-no-class');
    expect(missingClass).toMatchObject({
      schoolClass: null,
      classId: 'ghost-class',
      className: RESULT_MISSING_CLASS,
    });
    expect(missingClass?.className).toBe('Class not found');
    expect(noClass).toMatchObject({
      schoolClass: null,
      classId: null,
      className: RESULT_NO_CLASS,
    });
    expect(noClass?.className).toBe('No class assigned');
  });

  it('handles missing test references without inventing a title or subject', () => {
    const built = buildSubmittedResultRows(
      [
        submittedAttempt({
          id: 'attempt-missing-test',
          testId: 'ghost-test',
          scorePercentage: 50,
          correctCount: 2,
          incorrectCount: 1,
          unansweredCount: 1,
        }),
      ],
      students,
      classes,
      tests,
    );
    expect(built[0]).toMatchObject({
      test: null,
      testId: 'ghost-test',
      testTitle: RESULT_MISSING_TEST,
      subject: 'unknown',
      subjectName: RESULT_MISSING_SUBJECT,
      totalQuestions: 4,
    });
    expect(built[0]?.testTitle).toBe('Test not found');
    expect(built[0]?.subjectName).toBe('Unknown subject');

    const noCounts = buildSubmittedResultRows(
      [
        submittedAttempt({
          id: 'attempt-missing-test-null-counts',
          testId: 'ghost-test',
          scorePercentage: null,
          correctCount: null,
          incorrectCount: null,
          unansweredCount: null,
        }),
      ],
      students,
      classes,
      tests,
    );
    expect(noCounts[0]?.totalQuestions).toBeNull();
  });

  it('returns an empty list for empty input', () => {
    expect(buildSubmittedResultRows([], students, classes, tests)).toEqual([]);
    expect(filterSubmittedResults([], DEFAULT_RESULT_FILTERS)).toEqual([]);
    expect(countSubmittedAttempts([])).toBe(0);
    expect(submittedAttemptsLabel(0)).toBe('0 submitted attempts');
    expect(submittedAttemptsLabel(1)).toBe('1 submitted attempt');
    expect(submittedAttemptsLabel(2)).toBe('2 submitted attempts');
  });
});

describe('result search and filters', () => {
  const filtered = (patch: Partial<ResultFilters>) =>
    filterSubmittedResults(rows, { ...DEFAULT_RESULT_FILTERS, ...patch }).map((row) => row.attempt.id);

  it('searches by student name without case sensitivity', () => {
    expect(filtered({ search: 'maya' })).toEqual(['attempt-maya-math']);
    expect(filtered({ search: '  LIAM  ' })).toEqual(['attempt-liam-science']);
    expect(filtered({ search: 'Noor Ali' })).toEqual(['attempt-noor-math']);
    expect(filtered({ search: 'nobody here' })).toEqual([]);
  });

  it('searches by Student ID', () => {
    expect(filtered({ search: 'STU-1002' })).toEqual(['attempt-liam-science']);
    expect(filtered({ search: 'stu-1000' })).toEqual([]);
  });

  it('searches by test title', () => {
    expect(filtered({ search: 'science check' })).toEqual(['attempt-liam-science']);
    expect(filtered({ search: 'Fractions Quick' })).toEqual(['attempt-ava-math']);
  });

  it('searches by subject', () => {
    expect(filtered({ search: 'science' })).toEqual(['attempt-liam-science']);
    expect(filtered({ search: 'math' })).toEqual([
      'attempt-ava-math',
      'attempt-noor-math',
      'attempt-maya-math',
    ]);
  });

  it('filters by class, subject and test', () => {
    expect(filtered({ classId: 'class-002' })).toEqual(['attempt-liam-science']);
    expect(filtered({ classId: 'class-001' })).toEqual(['attempt-noor-math', 'attempt-maya-math']);
    expect(filtered({ subject: 'science' })).toEqual(['attempt-liam-science']);
    expect(filtered({ testId: 'test-001' })).toEqual(['attempt-noor-math', 'attempt-maya-math']);
    expect(filtered({ testId: 'test-003' })).toEqual(['attempt-ava-math']);
  });

  it('filters score ranges, including range boundaries', () => {
    const scoreRows = [
      submittedAttempt({ id: 'score-0', scorePercentage: 0 }),
      submittedAttempt({ id: 'score-49', scorePercentage: 49 }),
      submittedAttempt({ id: 'score-50', scorePercentage: 50 }),
      submittedAttempt({ id: 'score-69', scorePercentage: 69 }),
      submittedAttempt({ id: 'score-70', scorePercentage: 70 }),
      submittedAttempt({ id: 'score-89', scorePercentage: 89 }),
      submittedAttempt({ id: 'score-90', scorePercentage: 90 }),
      submittedAttempt({ id: 'score-100', scorePercentage: 100 }),
      submittedAttempt({ id: 'score-null', scorePercentage: null }),
    ].map((attempt) => ({ ...attempt, submittedAt: '2026-12-27T10:05:00.000Z' }));
    const built = buildSubmittedResultRows(scoreRows, students, classes, tests);
    const scores = (scoreRange: ResultFilters['scoreRange']) =>
      filterSubmittedResults(built, { ...DEFAULT_RESULT_FILTERS, scoreRange })
        .map((row) => row.scorePercentage)
        .sort((left, right) => (left ?? 101) - (right ?? 101));

    expect(scores('all')).toEqual([0, 49, 50, 69, 70, 89, 90, 100, null]);
    expect(scores('0-49')).toEqual([0, 49]);
    expect(scores('50-69')).toEqual([50, 69]);
    expect(scores('70-89')).toEqual([70, 89]);
    expect(scores('90-100')).toEqual([90, 100]);
    expect(scoreInRange(null, 'all')).toBe(true);
    expect(scoreInRange(null, '0-49')).toBe(false);
  });

  it('combines search, class, subject, test and score filters', () => {
    expect(
      filtered({
        search: 'maya',
        classId: 'class-001',
        subject: 'math',
        testId: 'test-001',
        scoreRange: '0-49',
      }),
    ).toEqual(['attempt-maya-math']);
    expect(
      filtered({
        search: 'maya',
        classId: 'class-001',
        subject: 'science',
      }),
    ).toEqual([]);
    expect(
      filtered({
        classId: 'class-001',
        testId: 'test-001',
        scoreRange: '90-100',
      }),
    ).toEqual(['attempt-noor-math']);
    expect(
      filtered({
        search: 'check',
        subject: 'math',
        scoreRange: '70-89',
      }),
    ).toEqual(['attempt-ava-math']);
  });

  it('reports whether filters are active', () => {
    expect(hasActiveResultFilters(DEFAULT_RESULT_FILTERS)).toBe(false);
    expect(hasActiveResultFilters({ ...DEFAULT_RESULT_FILTERS, search: '   ' })).toBe(false);
    expect(hasActiveResultFilters({ ...DEFAULT_RESULT_FILTERS, search: 'maya' })).toBe(true);
    expect(hasActiveResultFilters({ ...DEFAULT_RESULT_FILTERS, classId: 'class-001' })).toBe(true);
    expect(hasActiveResultFilters({ ...DEFAULT_RESULT_FILTERS, subject: 'math' })).toBe(true);
    expect(hasActiveResultFilters({ ...DEFAULT_RESULT_FILTERS, testId: 'test-001' })).toBe(true);
    expect(hasActiveResultFilters({ ...DEFAULT_RESULT_FILTERS, scoreRange: '90-100' })).toBe(true);
  });
});
