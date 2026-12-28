import { validateTeacherTest, type TeacherTest } from '@/core/tests/teacherTest';
import { browserStorage, type StorageLike } from '@/core/storage/browserStorage';

/** Local-first storage for draft tests. It has its own key, separate from questions, classes and students. */
export const TEST_STORAGE_KEY = 'study-island-teacher-tests-v1';
export const TEST_STORAGE_SCHEMA = 'study-island-tests';
export const TEST_STORAGE_VERSION = 1;

export interface LoadedTests {
  tests: TeacherTest[];
  source: 'saved' | 'empty';
  notice?: string;
}

export type StoredTestsResult = { ok: true; tests: TeacherTest[] } | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Serializes tests in a small versioned envelope with stable field order. */
export function serializeTests(tests: TeacherTest[]): string {
  const ordered = {
    schema: TEST_STORAGE_SCHEMA,
    version: TEST_STORAGE_VERSION,
    tests: tests.map((test) => ({
      id: test.id,
      title: test.title,
      subject: test.subject,
      grade: test.grade,
      ...(test.description ? { description: test.description } : {}),
      ...(test.instructions ? { instructions: test.instructions } : {}),
      classId: test.classId,
      timeLimitMinutes: test.timeLimitMinutes,
      questionIds: [...test.questionIds],
      status: test.status,
      createdAt: test.createdAt,
      updatedAt: test.updatedAt,
    })),
  };
  return `${JSON.stringify(ordered, null, 2)}\n`;
}

/** Parses saved test data. Every test and duplicate test ids are checked. */
export function parseStoredTests(text: string): StoredTestsResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (error) {
    return { ok: false, errors: [`The saved tests are not valid JSON: ${error instanceof Error ? error.message : String(error)}`] };
  }
  if (!isRecord(raw)) return { ok: false, errors: ['The saved tests are not in the correct format.'] };

  const errors: string[] = [];
  if (raw.schema !== TEST_STORAGE_SCHEMA) errors.push(`The "schema" field must be "${TEST_STORAGE_SCHEMA}".`);
  if (raw.version !== TEST_STORAGE_VERSION) errors.push(`The saved tests version must be ${TEST_STORAGE_VERSION}.`);
  if (!Array.isArray(raw.tests)) errors.push('The "tests" field must be a list.');
  if (errors.length > 0) return { ok: false, errors };

  const tests: TeacherTest[] = [];
  const seenIds = new Set<string>();
  (raw.tests as unknown[]).forEach((item, index) => {
    const result = validateTeacherTest(item);
    if (!result.teacherTest) {
      errors.push(...result.errors.map((error) => `Test ${index + 1}: ${error}`));
      return;
    }
    const teacherTest = result.teacherTest;
    if (seenIds.has(teacherTest.id)) {
      errors.push(`Test ${index + 1}: id "${teacherTest.id}" is used more than once.`);
      return;
    }
    seenIds.add(teacherTest.id);
    tests.push(teacherTest);
  });

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, tests };
}

/** Loads tests from this browser. Missing data gives an empty list. Bad data is removed safely. */
export function loadTests(storage: StorageLike | null = browserStorage()): LoadedTests {
  if (!storage) return { tests: [], source: 'empty' };

  let raw: string | null = null;
  try {
    raw = storage.getItem(TEST_STORAGE_KEY);
  } catch (error) {
    console.warn('The saved tests could not be read.', error);
    return { tests: [], source: 'empty', notice: 'The saved tests could not be read.' };
  }
  if (!raw) return { tests: [], source: 'empty' };

  const result = parseStoredTests(raw);
  if (result.ok) return { tests: result.tests, source: 'saved' };

  try {
    storage.removeItem(TEST_STORAGE_KEY);
  } catch (error) {
    console.warn('The broken test data could not be deleted.', error);
  }
  console.warn('The saved tests are not valid. No tests are loaded.', result.errors.slice(0, 3));
  return {
    tests: [],
    source: 'empty',
    notice: 'The saved tests were not valid. No tests are loaded.',
  };
}

/** Saves the whole test list. Returns false when storage is unavailable or full. */
export function saveTests(tests: TeacherTest[], storage: StorageLike | null = browserStorage()): boolean {
  if (!storage) return false;
  try {
    storage.setItem(TEST_STORAGE_KEY, serializeTests(tests));
    return true;
  } catch (error) {
    console.warn('The tests could not be saved.', error);
    return false;
  }
}
