import { CLASS_GRADE_OPTIONS } from '@/core/classes/schoolClass';
import { TOPIC_OPTIONS } from '@/core/questions/schema';

/** Tests reuse the existing grade choices and question-bank subjects. */
export const TEST_GRADE_OPTIONS = CLASS_GRADE_OPTIONS;
export const TEST_SUBJECT_OPTIONS = TOPIC_OPTIONS;

export type TestStatus = 'draft' | 'published';

export const TEST_STATUS_LABEL: Record<TestStatus, string> = {
  draft: 'Draft',
  published: 'Published',
};

/** The test values shown in the read-only preview. */
export interface TestPreviewData {
  title: string;
  subject: string;
  grade: string;
  description?: string;
  instructions?: string;
  classId: string | null;
  timeLimitMinutes: number | null;
  /** Stable Question Bank ids in the selected order. */
  questionIds: string[];
}

export interface TeacherTest extends TestPreviewData {
  id: string;
  status: TestStatus;
  createdAt: string;
  updatedAt: string;
}

/** Values entered in the create / edit test form. */
export interface TestInput {
  title: string;
  subject: string;
  grade: string;
  description?: string;
  instructions?: string;
  classId: string | null;
  /** The form sends text; the saved value is a positive whole number or null. */
  timeLimitMinutes: number | string | null;
  questionIds: string[];
}

/** Clean saved values, without the generated id, status or dates. */
export interface TestFields {
  title: string;
  subject: string;
  grade: string;
  description?: string;
  instructions?: string;
  classId: string | null;
  timeLimitMinutes: number | null;
  questionIds: string[];
}

export interface TestInputValidation {
  fields?: TestFields;
  errors: string[];
}

export interface TeacherTestValidation {
  teacherTest?: TeacherTest;
  errors: string[];
}

/** Filter values that cannot match a saved subject or grade. */
export const TEST_FILTER_ALL_SUBJECTS = '__all_subjects__';
export const TEST_FILTER_ALL_GRADES = '__all_grades__';

export interface TestFilters {
  search: string;
  subject: string;
  grade: string;
}

export const DEFAULT_TEST_FILTERS: TestFilters = {
  search: '',
  subject: TEST_FILTER_ALL_SUBJECTS,
  grade: TEST_FILTER_ALL_GRADES,
};

const TEST_ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,63}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
}

function readText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

type TimeLimitResult = { ok: true; value: number | null } | { ok: false };

function readTimeLimit(value: unknown): TimeLimitResult {
  if (value === null || value === undefined) return { ok: true, value: null };
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value) || value <= 0) return { ok: false };
    return { ok: true, value };
  }
  if (typeof value === 'string') {
    const text = value.trim();
    if (text === '') return { ok: true, value: null };
    if (!/^\d+$/.test(text)) return { ok: false };
    const minutes = Number(text);
    if (!Number.isSafeInteger(minutes) || minutes <= 0) return { ok: false };
    return { ok: true, value: minutes };
  }
  return { ok: false };
}

export function questionCountLabel(count: number): string {
  return `${count} ${count === 1 ? 'question' : 'questions'}`;
}

export function hasActiveTestFilters(filters: TestFilters): boolean {
  return (
    filters.search.trim() !== '' ||
    filters.subject !== TEST_FILTER_ALL_SUBJECTS ||
    filters.grade !== TEST_FILTER_ALL_GRADES
  );
}

/** Filters saved tests by title, subject and grade. */
export function filterTests(tests: readonly TeacherTest[], filters: TestFilters): TeacherTest[] {
  const query = normalizeText(filters.search).toLowerCase();
  return tests.filter((test) => {
    if (filters.subject !== TEST_FILTER_ALL_SUBJECTS && test.subject !== filters.subject) return false;
    if (filters.grade !== TEST_FILTER_ALL_GRADES && test.grade !== filters.grade) return false;
    if (query === '') return true;
    return normalizeText(test.title).toLowerCase().includes(query);
  });
}

/** Checks the values of the test form. Class and question references are checked in the test actions. */
export function validateTestInput(raw: TestInput): TestInputValidation {
  const errors: string[] = [];
  const title = normalizeText(raw.title);
  const subject = readText(raw.subject);
  const grade = readText(raw.grade);
  const description = readText(raw.description);
  const instructions = readText(raw.instructions);
  const classId = typeof raw.classId === 'string' && raw.classId.trim() !== '' ? raw.classId.trim() : null;

  if (title === '') errors.push('Test title is required.');
  if (subject === '') errors.push('Subject is required.');
  if (grade === '') errors.push('Grade is required.');

  const questionIds = Array.isArray(raw.questionIds)
    ? raw.questionIds.map((id) => (typeof id === 'string' ? id.trim() : ''))
    : [];
  if (questionIds.length === 0) {
    errors.push('Select at least one question.');
  } else if (questionIds.some((id) => id === '')) {
    errors.push('Question ids must be text.');
  } else if (new Set(questionIds).size !== questionIds.length) {
    errors.push('A question can only be selected once.');
  }

  const limit = readTimeLimit(raw.timeLimitMinutes);
  if (!limit.ok) errors.push('Time limit must be a whole number of minutes greater than 0.');

  if (errors.length > 0 || !limit.ok) return { errors };
  return {
    errors: [],
    fields: {
      title,
      subject,
      grade,
      ...(description !== '' ? { description } : {}),
      ...(instructions !== '' ? { instructions } : {}),
      classId,
      timeLimitMinutes: limit.value,
      questionIds,
    },
  };
}

/** Checks one test loaded from storage and returns a clean copy. */
export function validateTeacherTest(raw: unknown): TeacherTestValidation {
  if (!isRecord(raw)) return { errors: ['The test is not an object.'] };
  const errors: string[] = [];

  const id = readText(raw.id);
  if (id === '') errors.push('Test id is missing.');
  else if (!TEST_ID_PATTERN.test(id)) errors.push(`Test id "${id}" has unsupported characters.`);

  if (raw.description !== undefined && typeof raw.description !== 'string') {
    errors.push('Test description must be text.');
  }
  if (raw.instructions !== undefined && typeof raw.instructions !== 'string') {
    errors.push('Test instructions must be text.');
  }
  if (raw.classId !== null && raw.classId !== undefined && typeof raw.classId !== 'string') {
    errors.push('Test class must be a class id or null.');
  }
  if (!Array.isArray(raw.questionIds)) errors.push('Test questions must be a list.');

  const input = validateTestInput({
    title: typeof raw.title === 'string' ? raw.title : '',
    subject: typeof raw.subject === 'string' ? raw.subject : '',
    grade: typeof raw.grade === 'string' ? raw.grade : '',
    description: typeof raw.description === 'string' ? raw.description : '',
    instructions: typeof raw.instructions === 'string' ? raw.instructions : '',
    classId: typeof raw.classId === 'string' ? raw.classId : null,
    timeLimitMinutes: raw.timeLimitMinutes === undefined
      ? null
      : (raw.timeLimitMinutes as number | string | null),
    questionIds: Array.isArray(raw.questionIds) ? (raw.questionIds as string[]) : [],
  });
  errors.push(...input.errors);

  if (raw.status !== 'draft' && raw.status !== 'published') {
    errors.push('Test status must be "draft" or "published".');
  }

  const createdAt = readText(raw.createdAt);
  const updatedAt = readText(raw.updatedAt);
  if (createdAt === '' || Number.isNaN(Date.parse(createdAt))) errors.push('Test creation date is not valid.');
  if (updatedAt === '' || Number.isNaN(Date.parse(updatedAt))) errors.push('Test update date is not valid.');

  if (errors.length > 0 || !input.fields) return { errors };
  return {
    errors: [],
    teacherTest: {
      id,
      ...input.fields,
      status: raw.status === 'published' ? 'published' : 'draft',
      createdAt,
      updatedAt,
    },
  };
}
