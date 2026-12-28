import {
  studentNumberKey,
  validateStudent,
  type Student,
} from '@/core/students/student';
import { browserStorage, type StorageLike } from '@/core/storage/browserStorage';

/** Local-first storage for students. It uses its own key, separate from questions and classes. */
export const STUDENT_STORAGE_KEY = 'study-island-teacher-students-v1';
export const STUDENT_STORAGE_SCHEMA = 'study-island-students';
export const STUDENT_STORAGE_VERSION = 1;

export interface LoadedStudents {
  students: Student[];
  source: 'saved' | 'empty';
  notice?: string;
}

export type StoredStudentsResult = { ok: true; students: Student[] } | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Serializes students in a small versioned envelope with stable field order. */
export function serializeStudents(students: Student[]): string {
  const ordered = {
    schema: STUDENT_STORAGE_SCHEMA,
    version: STUDENT_STORAGE_VERSION,
    students: students.map((student) => ({
      id: student.id,
      studentNumber: student.studentNumber,
      fullName: student.fullName,
      grade: student.grade,
      classId: student.classId,
      createdAt: student.createdAt,
      updatedAt: student.updatedAt,
    })),
  };
  return `${JSON.stringify(ordered, null, 2)}\n`;
}

/** Parses saved student data. Every student, internal id and Student ID is checked. */
export function parseStoredStudents(text: string): StoredStudentsResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (error) {
    return { ok: false, errors: [`The saved students are not valid JSON: ${error instanceof Error ? error.message : String(error)}`] };
  }
  if (!isRecord(raw)) return { ok: false, errors: ['The saved students are not in the correct format.'] };

  const errors: string[] = [];
  if (raw.schema !== STUDENT_STORAGE_SCHEMA) errors.push(`The "schema" field must be "${STUDENT_STORAGE_SCHEMA}".`);
  if (raw.version !== STUDENT_STORAGE_VERSION) errors.push(`The saved students version must be ${STUDENT_STORAGE_VERSION}.`);
  if (!Array.isArray(raw.students)) errors.push('The "students" field must be a list.');
  if (errors.length > 0) return { ok: false, errors };

  const students: Student[] = [];
  const seenIds = new Set<string>();
  const seenNumbers = new Set<string>();
  (raw.students as unknown[]).forEach((item, index) => {
    const result = validateStudent(item);
    if (!result.student) {
      errors.push(...result.errors.map((error) => `Student ${index + 1}: ${error}`));
      return;
    }
    const student = result.student;
    if (seenIds.has(student.id)) {
      errors.push(`Student ${index + 1}: internal id "${student.id}" is used more than once.`);
      return;
    }
    const numberKey = studentNumberKey(student.studentNumber);
    if (seenNumbers.has(numberKey)) {
      errors.push(`Student ${index + 1}: Student ID "${student.studentNumber}" is used more than once.`);
      return;
    }
    seenIds.add(student.id);
    seenNumbers.add(numberKey);
    students.push(student);
  });

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, students };
}

/** Loads students from this browser. Missing data gives an empty list. Bad data is removed safely. */
export function loadStudents(storage: StorageLike | null = browserStorage()): LoadedStudents {
  if (!storage) return { students: [], source: 'empty' };

  let raw: string | null = null;
  try {
    raw = storage.getItem(STUDENT_STORAGE_KEY);
  } catch (error) {
    console.warn('The saved students could not be read.', error);
    return { students: [], source: 'empty', notice: 'The saved students could not be read.' };
  }
  if (!raw) return { students: [], source: 'empty' };

  const result = parseStoredStudents(raw);
  if (result.ok) return { students: result.students, source: 'saved' };

  try {
    storage.removeItem(STUDENT_STORAGE_KEY);
  } catch (error) {
    console.warn('The broken student data could not be deleted.', error);
  }
  console.warn('The saved students are not valid. No students are loaded.', result.errors.slice(0, 3));
  return {
    students: [],
    source: 'empty',
    notice: 'The saved students were not valid. No students are loaded.',
  };
}

/** Saves the whole student list. Returns false when storage is unavailable or full. */
export function saveStudents(students: Student[], storage: StorageLike | null = browserStorage()): boolean {
  if (!storage) return false;
  try {
    storage.setItem(STUDENT_STORAGE_KEY, serializeStudents(students));
    return true;
  } catch (error) {
    console.warn('The students could not be saved.', error);
    return false;
  }
}
