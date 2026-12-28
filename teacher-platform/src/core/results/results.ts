import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import type { SchoolClass } from '@/core/classes/schoolClass';
import { topicLabel } from '@/core/questions/schema';
import type { Student } from '@/core/students/student';
import type { TeacherTest } from '@/core/tests/teacherTest';

/** Values used when a saved row points to a record that was deleted or is no longer saved. */
export const RESULT_MISSING_STUDENT = 'Student not found';
export const RESULT_UNKNOWN_STUDENT_ID = 'Unknown';
export const RESULT_NO_CLASS = 'No class assigned';
export const RESULT_MISSING_CLASS = 'Class not found';
export const RESULT_UNKNOWN_CLASS = 'Unknown';
export const RESULT_MISSING_TEST = 'Test not found';
export const RESULT_MISSING_SUBJECT = 'Unknown subject';
export const RESULT_UNKNOWN_SUBJECT_ID = 'unknown';

export const RESULTS_FILTER_ALL_CLASSES = '__all_classes__';
export const RESULTS_FILTER_ALL_SUBJECTS = '__all_subjects__';
export const RESULTS_FILTER_ALL_TESTS = '__all_tests__';

export type ScoreRangeId = 'all' | '0-49' | '50-69' | '70-89' | '90-100';

export interface ScoreRangeOption {
  id: ScoreRangeId;
  label: string;
  min: number;
  max: number;
}

export const SCORE_RANGE_OPTIONS: readonly ScoreRangeOption[] = [
  { id: 'all', label: 'All scores', min: 0, max: 100 },
  { id: '0-49', label: '0–49%', min: 0, max: 49 },
  { id: '50-69', label: '50–69%', min: 50, max: 69 },
  { id: '70-89', label: '70–89%', min: 70, max: 89 },
  { id: '90-100', label: '90–100%', min: 90, max: 100 },
];

export interface ResultFilters {
  search: string;
  classId: string;
  subject: string;
  testId: string;
  scoreRange: ScoreRangeId;
}

export const DEFAULT_RESULT_FILTERS: ResultFilters = {
  search: '',
  classId: RESULTS_FILTER_ALL_CLASSES,
  subject: RESULTS_FILTER_ALL_SUBJECTS,
  testId: RESULTS_FILTER_ALL_TESTS,
  scoreRange: 'all',
};

/** One submitted attempt joined with the saved records it points to. */
export interface SubmittedResultRow {
  attempt: StudentTestAttempt;
  student: Student | null;
  schoolClass: SchoolClass | null;
  test: TeacherTest | null;
  studentName: string;
  studentNumber: string;
  classId: string | null;
  className: string;
  testId: string;
  testTitle: string;
  subject: string;
  subjectName: string;
  scorePercentage: number | null;
  correctCount: number | null;
  incorrectCount: number | null;
  unansweredCount: number | null;
  totalQuestions: number | null;
  submittedAt: string;
  submittedAtMs: number;
}

function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

function submittedAtText(attempt: StudentTestAttempt): string {
  return attempt.submittedAt ?? attempt.startedAt;
}

function submittedAtMs(attempt: StudentTestAttempt): number {
  const parsed = Date.parse(submittedAtText(attempt));
  return Number.isNaN(parsed) ? 0 : parsed;
}

function classLabel(student: Student | null, schoolClass: SchoolClass | null): string {
  if (student === null) return RESULT_UNKNOWN_CLASS;
  if (student.classId === null) return RESULT_NO_CLASS;
  return schoolClass ? schoolClass.name : RESULT_MISSING_CLASS;
}

function totalQuestions(attempt: StudentTestAttempt, test: TeacherTest | null): number | null {
  if (test !== null) return test.questionIds.length;
  if (
    attempt.correctCount === null ||
    attempt.incorrectCount === null ||
    attempt.unansweredCount === null
  ) {
    return null;
  }
  return attempt.correctCount + attempt.incorrectCount + attempt.unansweredCount;
}

export function countSubmittedAttempts(attempts: readonly StudentTestAttempt[]): number {
  return attempts.reduce((count, attempt) => count + (attempt.status === 'submitted' ? 1 : 0), 0);
}

export function submittedAttemptsLabel(count: number): string {
  return `${count} submitted ${count === 1 ? 'attempt' : 'attempts'}`;
}

/** Orders prepared result rows newest submission first. */
export function sortSubmittedResultRows(rows: readonly SubmittedResultRow[]): SubmittedResultRow[] {
  return [...rows].sort(
    (left, right) => right.submittedAtMs - left.submittedAtMs || left.attempt.id.localeCompare(right.attempt.id),
  );
}

/**
 * Builds read-only result rows from submitted attempts only.
 * Missing student, class or test records receive honest fallback labels.
 */
export function buildSubmittedResultRows(
  attempts: readonly StudentTestAttempt[],
  students: readonly Student[],
  classes: readonly SchoolClass[],
  tests: readonly TeacherTest[],
): SubmittedResultRow[] {
  const studentById = new Map(students.map((student) => [student.id, student]));
  const classById = new Map(classes.map((schoolClass) => [schoolClass.id, schoolClass]));
  const testById = new Map(tests.map((test) => [test.id, test]));

  const rows = attempts
    .filter((attempt) => attempt.status === 'submitted')
    .map((attempt): SubmittedResultRow => {
      const student = studentById.get(attempt.studentId) ?? null;
      const schoolClass = student?.classId ? classById.get(student.classId) ?? null : null;
      const test = testById.get(attempt.testId) ?? null;
      const subject = test && test.subject.trim() !== '' ? test.subject : RESULT_UNKNOWN_SUBJECT_ID;
      const submittedAt = submittedAtText(attempt);
      return {
        attempt,
        student,
        schoolClass,
        test,
        studentName: student ? student.fullName : RESULT_MISSING_STUDENT,
        studentNumber: student ? student.studentNumber : RESULT_UNKNOWN_STUDENT_ID,
        classId: student?.classId ?? null,
        className: classLabel(student, schoolClass),
        testId: attempt.testId,
        testTitle: test ? test.title : RESULT_MISSING_TEST,
        subject,
        subjectName: subject === RESULT_UNKNOWN_SUBJECT_ID ? RESULT_MISSING_SUBJECT : topicLabel(subject),
        scorePercentage: attempt.scorePercentage,
        correctCount: attempt.correctCount,
        incorrectCount: attempt.incorrectCount,
        unansweredCount: attempt.unansweredCount,
        totalQuestions: totalQuestions(attempt, test),
        submittedAt,
        submittedAtMs: submittedAtMs(attempt),
      };
    });

  return sortSubmittedResultRows(rows);
}

export function hasActiveResultFilters(filters: ResultFilters): boolean {
  return (
    filters.search.trim() !== '' ||
    filters.classId !== RESULTS_FILTER_ALL_CLASSES ||
    filters.subject !== RESULTS_FILTER_ALL_SUBJECTS ||
    filters.testId !== RESULTS_FILTER_ALL_TESTS ||
    filters.scoreRange !== 'all'
  );
}

export function scoreInRange(scorePercentage: number | null, range: ScoreRangeId): boolean {
  if (range === 'all') return true;
  if (scorePercentage === null) return false;
  const option = SCORE_RANGE_OPTIONS.find((item) => item.id === range);
  if (!option) return false;
  return scorePercentage >= option.min && scorePercentage <= option.max;
}

/** Applies search and every filter together. Search covers name, ID, test title and subject. */
export function filterSubmittedResults(
  rows: readonly SubmittedResultRow[],
  filters: ResultFilters,
): SubmittedResultRow[] {
  const query = normalizeText(filters.search);
  return rows.filter((row) => {
    if (filters.classId !== RESULTS_FILTER_ALL_CLASSES && row.classId !== filters.classId) return false;
    if (filters.subject !== RESULTS_FILTER_ALL_SUBJECTS && row.subject !== filters.subject) return false;
    if (filters.testId !== RESULTS_FILTER_ALL_TESTS && row.testId !== filters.testId) return false;
    if (!scoreInRange(row.scorePercentage, filters.scoreRange)) return false;
    if (query === '') return true;
    return [row.studentName, row.studentNumber, row.testTitle, row.subjectName, row.subject].some((text) =>
      normalizeText(text).includes(query),
    );
  });
}

export function resultScoreLabel(scorePercentage: number | null): string {
  return scorePercentage === null ? '—' : `${scorePercentage}%`;
}

export function resultCountLabel(count: number | null): string {
  return count === null ? '—' : String(count);
}
