import { CLASS_GRADE_OPTIONS } from '@/core/classes/schoolClass';

/** Students use the same school grade choices as classes. */
export const STUDENT_GRADE_OPTIONS = CLASS_GRADE_OPTIONS;

export interface Student {
  /** Stable id used by the app. It is separate from the school-facing Student ID. */
  id: string;
  /** School-facing Student ID. It is unique without case or extra spaces. */
  studentNumber: string;
  fullName: string;
  grade: string;
  /** The only saved copy of the class assignment. Null means no class. */
  classId: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Values entered in the create / edit student form. */
export interface StudentInput {
  fullName: string;
  grade: string;
  studentNumber: string;
  classId: string | null;
}

/** Clean values for a student, without the generated id or dates. */
export interface StudentFields {
  fullName: string;
  grade: string;
  studentNumber: string;
  classId: string | null;
}

export interface StudentInputValidation {
  fields?: StudentFields;
  errors: string[];
}

export interface StudentValidation {
  student?: Student;
  errors: string[];
}

export type StudentStatus = 'assigned' | 'unassigned';

export const STUDENT_STATUS_LABEL: Record<StudentStatus, string> = {
  assigned: 'Assigned',
  unassigned: 'Not assigned',
};

export const NO_CLASS_LABEL = 'No class yet';

/** Filter values that cannot match a saved grade or class id. */
export const STUDENT_FILTER_ALL_GRADES = '__all_grades__';
export const STUDENT_FILTER_ALL_CLASSES = '__all_classes__';
export const STUDENT_FILTER_UNASSIGNED = '__unassigned__';

export interface StudentFilters {
  search: string;
  grade: string;
  classId: string;
}

export const DEFAULT_STUDENT_FILTERS: StudentFilters = {
  search: '',
  grade: STUDENT_FILTER_ALL_GRADES,
  classId: STUDENT_FILTER_ALL_CLASSES,
};

const STUDENT_ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,63}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
}

function readText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Student IDs are compared without case or extra spaces. */
export function studentNumberKey(studentNumber: string): string {
  return normalizeText(studentNumber).toLowerCase();
}

/** A student is assigned when a saved class exists for the record. */
export function studentStatus(hasAssignedClass: boolean): StudentStatus {
  return hasAssignedClass ? 'assigned' : 'unassigned';
}

export function studentsInClass(students: readonly Student[], classId: string): Student[] {
  return students.filter((student) => student.classId === classId);
}

export function classStudentCount(students: readonly Student[], classId: string): number {
  return students.reduce((count, student) => count + (student.classId === classId ? 1 : 0), 0);
}

export function hasActiveStudentFilters(filters: StudentFilters): boolean {
  return (
    filters.search.trim() !== '' ||
    filters.grade !== STUDENT_FILTER_ALL_GRADES ||
    filters.classId !== STUDENT_FILTER_ALL_CLASSES
  );
}

/** Filters saved students by search text, grade and class. No other data is used. */
export function filterStudents(students: readonly Student[], filters: StudentFilters): Student[] {
  const query = normalizeText(filters.search).toLowerCase();
  return students.filter((student) => {
    if (filters.grade !== STUDENT_FILTER_ALL_GRADES && student.grade !== filters.grade) return false;

    if (filters.classId === STUDENT_FILTER_UNASSIGNED) {
      if (student.classId !== null) return false;
    } else if (filters.classId !== STUDENT_FILTER_ALL_CLASSES && student.classId !== filters.classId) {
      return false;
    }

    if (query === '') return true;
    return (
      normalizeText(student.fullName).toLowerCase().includes(query) ||
      normalizeText(student.studentNumber).toLowerCase().includes(query)
    );
  });
}

/** Checks the values of the student form. Unique Student IDs are checked in the student actions. */
export function validateStudentInput(raw: StudentInput): StudentInputValidation {
  const errors: string[] = [];
  const fullName = normalizeText(raw.fullName);
  const grade = readText(raw.grade);
  const studentNumber = normalizeText(raw.studentNumber);
  const classId = typeof raw.classId === 'string' && raw.classId.trim() !== '' ? raw.classId.trim() : null;

  if (fullName === '') errors.push('Full name is required.');
  if (grade === '') errors.push('Grade is required.');
  if (studentNumber === '') errors.push('Student ID is required.');

  if (errors.length > 0) return { errors };
  return {
    errors: [],
    fields: {
      fullName,
      grade,
      studentNumber,
      classId,
    },
  };
}

/** Checks one student loaded from storage and returns a clean copy. */
export function validateStudent(raw: unknown): StudentValidation {
  if (!isRecord(raw)) return { errors: ['The student is not an object.'] };
  const errors: string[] = [];

  const id = readText(raw.id);
  if (id === '') errors.push('Student internal id is missing.');
  else if (!STUDENT_ID_PATTERN.test(id)) errors.push(`Student internal id "${id}" has unsupported characters.`);

  if (raw.classId !== null && raw.classId !== undefined && typeof raw.classId !== 'string') {
    errors.push('Student class must be a class id or null.');
  }

  const input = validateStudentInput({
    fullName: typeof raw.fullName === 'string' ? raw.fullName : '',
    grade: typeof raw.grade === 'string' ? raw.grade : '',
    studentNumber: typeof raw.studentNumber === 'string' ? raw.studentNumber : '',
    classId: typeof raw.classId === 'string' ? raw.classId : null,
  });
  errors.push(...input.errors);

  const createdAt = readText(raw.createdAt);
  const updatedAt = readText(raw.updatedAt);
  if (createdAt === '' || Number.isNaN(Date.parse(createdAt))) errors.push('Student creation date is not valid.');
  if (updatedAt === '' || Number.isNaN(Date.parse(updatedAt))) errors.push('Student update date is not valid.');

  if (errors.length > 0 || !input.fields) return { errors };
  return {
    errors: [],
    student: {
      id,
      ...input.fields,
      createdAt,
      updatedAt,
    },
  };
}
