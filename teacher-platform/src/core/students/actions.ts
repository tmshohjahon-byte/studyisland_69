import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  studentNumberKey,
  validateStudentInput,
  type Student,
  type StudentInput,
} from './student';

export type StudentActionResult =
  | { ok: true; students: Student[]; student: Student }
  | { ok: false; errors: string[]; students: Student[] };

export interface ReconcileStudentsResult {
  students: Student[];
  unassignedCount: number;
}

function hasDuplicateStudentNumber(
  students: readonly Student[],
  studentNumber: string,
  ignoreId?: string,
): boolean {
  const key = studentNumberKey(studentNumber);
  return students.some((student) => student.id !== ignoreId && studentNumberKey(student.studentNumber) === key);
}

function missingClassError(classes: readonly SchoolClass[], classId: string | null): string | null {
  if (classId === null) return null;
  return classes.some((schoolClass) => schoolClass.id === classId) ? null : 'The selected class does not exist.';
}

/** Next free internal student id: student-001, student-002, ... */
export function nextStudentId(students: readonly Student[]): string {
  let max = 0;
  for (const student of students) {
    const match = /^student-(\d+)$/.exec(student.id);
    if (match) max = Math.max(max, Number(match[1]));
  }
  return `student-${String(max + 1).padStart(3, '0')}`;
}

/** Creates one student. The class assignment is checked against the saved classes. */
export function createStudent(
  students: Student[],
  classes: readonly SchoolClass[],
  input: StudentInput,
): StudentActionResult {
  const result = validateStudentInput(input);
  if (!result.fields) return { ok: false, errors: result.errors, students };

  if (hasDuplicateStudentNumber(students, result.fields.studentNumber)) {
    return {
      ok: false,
      errors: [`A student with Student ID "${result.fields.studentNumber}" already exists.`],
      students,
    };
  }
  const classError = missingClassError(classes, result.fields.classId);
  if (classError) return { ok: false, errors: [classError], students };

  const now = new Date().toISOString();
  const student: Student = {
    id: nextStudentId(students),
    ...result.fields,
    createdAt: now,
    updatedAt: now,
  };
  return { ok: true, student, students: [...students, student] };
}

/** Changes the student fields and assignment. The internal id and creation date stay the same. */
export function updateStudent(
  students: Student[],
  classes: readonly SchoolClass[],
  id: string,
  input: StudentInput,
): StudentActionResult {
  const existing = students.find((student) => student.id === id);
  if (!existing) {
    return { ok: false, errors: ['This student is no longer saved.'], students };
  }

  const result = validateStudentInput(input);
  if (!result.fields) return { ok: false, errors: result.errors, students };

  if (hasDuplicateStudentNumber(students, result.fields.studentNumber, id)) {
    return {
      ok: false,
      errors: [`A student with Student ID "${result.fields.studentNumber}" already exists.`],
      students,
    };
  }
  const classError = missingClassError(classes, result.fields.classId);
  if (classError) return { ok: false, errors: [classError], students };

  const student: Student = {
    id: existing.id,
    ...result.fields,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  return {
    ok: true,
    student,
    students: students.map((item) => (item.id === id ? student : item)),
  };
}

/** Deletes one student. Returns the same list when the id is not found. */
export function deleteStudent(students: Student[], id: string): Student[] {
  if (!students.some((student) => student.id === id)) return students;
  return students.filter((student) => student.id !== id);
}

/** Removes every assignment to one class. Used when that class is deleted. */
export function unassignStudentsFromClass(students: Student[], classId: string): Student[] {
  let changed = false;
  const now = new Date().toISOString();
  const next = students.map((student) => {
    if (student.classId !== classId) return student;
    changed = true;
    return { ...student, classId: null, updatedAt: now };
  });
  return changed ? next : students;
}

/** Clears assignments that point to a class that is not saved. */
export function reconcileStudentClasses(
  students: Student[],
  classes: readonly SchoolClass[],
): ReconcileStudentsResult {
  const classIds = new Set(classes.map((schoolClass) => schoolClass.id));
  const now = new Date().toISOString();
  let unassignedCount = 0;

  const next = students.map((student) => {
    if (student.classId === null || classIds.has(student.classId)) return student;
    unassignedCount += 1;
    return { ...student, classId: null, updatedAt: now };
  });

  return { students: unassignedCount > 0 ? next : students, unassignedCount };
}
