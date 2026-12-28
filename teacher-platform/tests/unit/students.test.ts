import { afterEach, describe, expect, it, vi } from 'vitest';
import { deleteClass } from '@/core/classes/actions';
import { classStatus, type SchoolClass } from '@/core/classes/schoolClass';
import {
  createStudent,
  deleteStudent,
  nextStudentId,
  reconcileStudentClasses,
  unassignStudentsFromClass,
  updateStudent,
} from '@/core/students/actions';
import {
  DEFAULT_STUDENT_FILTERS,
  NO_CLASS_LABEL,
  STUDENT_FILTER_ALL_CLASSES,
  STUDENT_FILTER_ALL_GRADES,
  STUDENT_FILTER_UNASSIGNED,
  STUDENT_STATUS_LABEL,
  classStudentCount,
  filterStudents,
  hasActiveStudentFilters,
  studentNumberKey,
  studentStatus,
  studentsInClass,
  validateStudent,
  validateStudentInput,
  type Student,
  type StudentInput,
} from '@/core/students/student';
import {
  STUDENT_STORAGE_KEY,
  STUDENT_STORAGE_SCHEMA,
  STUDENT_STORAGE_VERSION,
  loadStudents,
  parseStoredStudents,
  saveStudents,
  serializeStudents,
} from '@/core/storage/studentStorage';
import { CLASS_STORAGE_KEY, loadClasses, saveClasses } from '@/core/storage/classStorage';
import { TEACHER_STORAGE_KEY } from '@/core/storage/questionStore';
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

const CREATED_AT = '2026-12-27T10:00:00.000Z';
const EDITED_AT = '2026-12-28T11:30:00.000Z';

const classes: SchoolClass[] = [
  {
    id: 'class-001',
    name: 'Grade 5 Math',
    grade: 'Grade 5',
    subject: 'math',
    description: 'Fractions and decimals.',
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

const validInput: StudentInput = {
  fullName: '  Maya   Patel ',
  grade: ' Grade 5 ',
  studentNumber: ' STU-1001 ',
  classId: 'class-001',
};

const sampleStudent: Student = {
  id: 'student-001',
  studentNumber: 'STU-1001',
  fullName: 'Maya Patel',
  grade: 'Grade 5',
  classId: 'class-001',
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

const liam: Student = {
  id: 'student-002',
  studentNumber: 'STU-1002',
  fullName: 'Liam Chen',
  grade: 'Grade 5',
  classId: null,
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

const ava: Student = {
  id: 'student-003',
  studentNumber: 'STU-2001',
  fullName: 'Ava Brooks',
  grade: 'Grade 6',
  classId: 'class-002',
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

function freshStorage(): MemoryStorage {
  return new MemoryStorage();
}

function freezeTime(iso: string): void {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(iso));
}

function makeStudent(
  current: Student[] = [],
  input: StudentInput = validInput,
  schoolClasses: SchoolClass[] = classes,
): Student {
  const result = createStudent(current, schoolClasses, input);
  if (!result.ok) throw new Error(result.errors.join(' '));
  return result.student;
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('student validation and helpers', () => {
  it('accepts complete student values, trims spaces and keeps an optional class', () => {
    const result = validateStudentInput(validInput);
    expect(result.errors).toEqual([]);
    expect(result.fields).toEqual({
      fullName: 'Maya Patel',
      grade: 'Grade 5',
      studentNumber: 'STU-1001',
      classId: 'class-001',
    });

    const withoutClass = validateStudentInput({ ...validInput, classId: null });
    expect(withoutClass.errors).toEqual([]);
    expect(withoutClass.fields?.classId).toBeNull();
  });

  it('reports each required field in a readable form', () => {
    const missing = validateStudentInput({ fullName: '   ', grade: '', studentNumber: '  ', classId: null });
    expect(missing.fields).toBeUndefined();
    expect(missing.errors).toEqual([
      'Full name is required.',
      'Grade is required.',
      'Student ID is required.',
    ]);
  });

  it('validates a student loaded from storage, including ids, class and dates', () => {
    expect(validateStudent(sampleStudent)).toEqual({ errors: [], student: sampleStudent });
    expect(validateStudent({ ...sampleStudent, classId: null })).toEqual({
      errors: [],
      student: { ...sampleStudent, classId: null },
    });

    const bad = validateStudent({
      id: 'Bad Id!',
      studentNumber: '',
      fullName: '',
      grade: '',
      classId: 42,
      createdAt: 'not-a-date',
      updatedAt: '',
    });
    expect(bad.student).toBeUndefined();
    const text = bad.errors.join(' ');
    expect(text).toContain('unsupported characters');
    expect(text).toContain('Student class must be a class id or null.');
    expect(text).toContain('Full name is required.');
    expect(text).toContain('Grade is required.');
    expect(text).toContain('Student ID is required.');
    expect(text).toContain('creation date is not valid');
    expect(text).toContain('update date is not valid');
  });

  it('provides small helpers for Student IDs, status labels and class lists', () => {
    expect(studentNumberKey('  stu-1001 ')).toBe('stu-1001');
    expect(studentNumberKey('  S T U   1001 ')).toBe('s t u 1001');
    expect(studentStatus(true)).toBe('assigned');
    expect(studentStatus(false)).toBe('unassigned');
    expect(STUDENT_STATUS_LABEL).toEqual({ assigned: 'Assigned', unassigned: 'Not assigned' });
    expect(NO_CLASS_LABEL).toBe('No class yet');

    const students = [sampleStudent, liam, ava];
    expect(studentsInClass(students, 'class-001')).toEqual([sampleStudent]);
    expect(studentsInClass(students, 'class-002')).toEqual([ava]);
    expect(studentsInClass(students, 'class-404')).toEqual([]);
    expect(classStudentCount(students, 'class-001')).toBe(1);
    expect(classStudentCount(students, 'class-002')).toBe(1);
  });

  it('filters saved students by name, Student ID, grade and class', () => {
    const students = [sampleStudent, liam, ava];
    expect(filterStudents(students, DEFAULT_STUDENT_FILTERS)).toEqual(students);
    expect(filterStudents(students, { ...DEFAULT_STUDENT_FILTERS, search: '  maya ' })).toEqual([sampleStudent]);
    expect(filterStudents(students, { ...DEFAULT_STUDENT_FILTERS, search: '1002' })).toEqual([liam]);
    expect(filterStudents(students, { ...DEFAULT_STUDENT_FILTERS, search: 'stu-' })).toEqual(students);
    expect(filterStudents(students, { ...DEFAULT_STUDENT_FILTERS, grade: 'Grade 5' })).toEqual([sampleStudent, liam]);
    expect(filterStudents(students, { ...DEFAULT_STUDENT_FILTERS, classId: 'class-001' })).toEqual([sampleStudent]);
    expect(filterStudents(students, { ...DEFAULT_STUDENT_FILTERS, classId: STUDENT_FILTER_UNASSIGNED })).toEqual([liam]);
    expect(
      filterStudents(students, { ...DEFAULT_STUDENT_FILTERS, grade: 'Grade 6', classId: 'class-001' }),
    ).toEqual([]);
    expect(students).toEqual([sampleStudent, liam, ava]);

    expect(hasActiveStudentFilters(DEFAULT_STUDENT_FILTERS)).toBe(false);
    expect(hasActiveStudentFilters({ ...DEFAULT_STUDENT_FILTERS, search: 'maya' })).toBe(true);
    expect(hasActiveStudentFilters({ ...DEFAULT_STUDENT_FILTERS, grade: STUDENT_FILTER_ALL_GRADES })).toBe(false);
    expect(hasActiveStudentFilters({ ...DEFAULT_STUDENT_FILTERS, classId: STUDENT_FILTER_ALL_CLASSES })).toBe(false);
    expect(hasActiveStudentFilters({ ...DEFAULT_STUDENT_FILTERS, classId: 'class-001' })).toBe(true);
  });
});

describe('creating students', () => {
  it('creates a student with a stable internal id, trimmed values and ISO dates', () => {
    freezeTime(CREATED_AT);
    const current: Student[] = [];
    const result = createStudent(current, classes, validInput);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.student).toEqual(sampleStudent);
    expect(result.students).toEqual([sampleStudent]);
    expect(result.students).not.toBe(current);
    expect(current).toEqual([]);
  });

  it('allows a student without a class', () => {
    freezeTime(CREATED_AT);
    const student = makeStudent([], {
      fullName: '  Liam   Chen ',
      grade: 'Grade 5',
      studentNumber: ' STU-1002 ',
      classId: null,
    });
    expect(student).toEqual({ ...liam, id: 'student-001' });
  });

  it('uses the next free internal student id', () => {
    expect(nextStudentId([])).toBe('student-001');
    expect(nextStudentId([sampleStudent])).toBe('student-002');
    expect(nextStudentId([sampleStudent, { ...liam, id: 'student-007' }])).toBe('student-008');
    expect(nextStudentId([{ ...sampleStudent, id: 'custom-1' }])).toBe('student-001');
  });

  it('blocks missing fields without changing the student list', () => {
    const current = [sampleStudent];
    const result = createStudent(current, classes, { fullName: '', grade: '', studentNumber: '', classId: null });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.students).toBe(current);
    expect(result.errors).toEqual(['Full name is required.', 'Grade is required.', 'Student ID is required.']);
  });

  it('prevents duplicate Student IDs without case or extra spaces', () => {
    const current = [sampleStudent];
    const duplicate = createStudent(current, classes, {
      fullName: 'Another Student',
      grade: 'Grade 5',
      studentNumber: '  stu-1001 ',
      classId: null,
    });
    expect(duplicate.ok).toBe(false);
    if (!duplicate.ok) {
      expect(duplicate.errors[0]).toContain('already exists');
      expect(duplicate.errors[0]).toContain('stu-1001');
      expect(duplicate.students).toBe(current);
    }

    const sameName = createStudent(current, classes, {
      fullName: 'Maya Patel',
      grade: 'Grade 5',
      studentNumber: 'STU-1002',
      classId: null,
    });
    expect(sameName.ok).toBe(true);
    if (sameName.ok) expect(sameName.students).toHaveLength(2);
  });

  it('rejects a class assignment when that class does not exist', () => {
    const current: Student[] = [];
    const result = createStudent(current, classes, { ...validInput, classId: 'class-404' });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toEqual(['The selected class does not exist.']);
    expect(result.students).toBe(current);
  });
});

describe('editing students', () => {
  it('updates the fields, reassigns the class and keeps the internal id and creation date', () => {
    const original = sampleStudent;
    const current = [original, liam];
    freezeTime(EDITED_AT);
    const result = updateStudent(current, classes, original.id, {
      fullName: '  Maya   R. Patel ',
      grade: 'Grade 6',
      studentNumber: ' STU-1010 ',
      classId: 'class-002',
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.student).toEqual({
      id: 'student-001',
      studentNumber: 'STU-1010',
      fullName: 'Maya R. Patel',
      grade: 'Grade 6',
      classId: 'class-002',
      createdAt: CREATED_AT,
      updatedAt: EDITED_AT,
    });
    expect(result.students).toEqual([result.student, liam]);
    expect(current[0]).toBe(original);
    expect(classStudentCount(result.students, 'class-001')).toBe(0);
    expect(classStudentCount(result.students, 'class-002')).toBe(1);
  });

  it('allows the same Student ID on the same student only', () => {
    const current = [sampleStudent, liam];
    freezeTime(EDITED_AT);
    const own = updateStudent(current, classes, sampleStudent.id, {
      ...validInput,
      studentNumber: ' stu-1001 ',
    });
    expect(own.ok).toBe(true);
    if (own.ok) expect(own.student.studentNumber).toBe('stu-1001');

    const duplicate = updateStudent(current, classes, sampleStudent.id, {
      ...validInput,
      studentNumber: ' stu-1002 ',
    });
    expect(duplicate.ok).toBe(false);
    if (!duplicate.ok) {
      expect(duplicate.errors[0]).toContain('already exists');
      expect(duplicate.students).toBe(current);
    }
  });

  it('rejects an invalid class, missing fields or an unknown student', () => {
    const current = [sampleStudent];
    const invalidClass = updateStudent(current, classes, sampleStudent.id, { ...validInput, classId: 'class-404' });
    expect(invalidClass.ok).toBe(false);
    if (!invalidClass.ok) expect(invalidClass.errors).toEqual(['The selected class does not exist.']);

    const invalidFields = updateStudent(current, classes, sampleStudent.id, {
      fullName: '',
      grade: 'Grade 5',
      studentNumber: 'STU-1001',
      classId: null,
    });
    expect(invalidFields.ok).toBe(false);
    if (!invalidFields.ok) expect(invalidFields.errors).toContain('Full name is required.');

    const missing = updateStudent(current, classes, 'student-404', validInput);
    expect(missing.ok).toBe(false);
    if (!missing.ok) expect(missing.errors[0]).toContain('no longer saved');
  });

  it('removes a student from a class without deleting the student', () => {
    freezeTime(EDITED_AT);
    const result = updateStudent([sampleStudent], classes, sampleStudent.id, { ...validInput, classId: null });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.student.classId).toBeNull();
    expect(result.student.createdAt).toBe(CREATED_AT);
    expect(result.student.updatedAt).toBe(EDITED_AT);
    expect(result.students).toHaveLength(1);
    expect(classStudentCount(result.students, 'class-001')).toBe(0);
  });
});

describe('deleting students and class consistency', () => {
  it('removes one student and updates the derived class count', () => {
    const current = [sampleStudent, liam];
    const next = deleteStudent(current, sampleStudent.id);
    expect(next).toEqual([liam]);
    expect(current).toHaveLength(2);
    expect(classStudentCount(next, 'class-001')).toBe(0);
    expect(deleteStudent(current, 'student-404')).toBe(current);
    expect(deleteStudent([], 'student-001')).toEqual([]);
  });

  it('derives class status and counts from student records after assignment and reassignment', () => {
    const students = [sampleStudent, liam, ava];
    expect(classStudentCount(students, 'class-001')).toBe(1);
    expect(classStudentCount(students, 'class-002')).toBe(1);
    expect(classStatus(classStudentCount(students, 'class-001'))).toBe('active');
    expect(classStatus(classStudentCount(students, 'class-404'))).toBe('empty');

    const result = updateStudent(students, classes, liam.id, {
      fullName: liam.fullName,
      grade: liam.grade,
      studentNumber: liam.studentNumber,
      classId: 'class-002',
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(classStudentCount(result.students, 'class-001')).toBe(1);
    expect(classStudentCount(result.students, 'class-002')).toBe(2);

    const removed = updateStudent(result.students, classes, sampleStudent.id, { ...validInput, classId: null });
    expect(removed.ok).toBe(true);
    if (!removed.ok) return;
    expect(classStudentCount(removed.students, 'class-001')).toBe(0);
    expect(classStatus(classStudentCount(removed.students, 'class-001'))).toBe('empty');
    expect(studentsInClass(removed.students, 'class-002')).toHaveLength(2);
  });

  it('unassigns only the students of a deleted class and updates their modification date', () => {
    freezeTime(EDITED_AT);
    const students = [sampleStudent, liam, ava];
    const next = unassignStudentsFromClass(students, 'class-002');
    expect(next).not.toBe(students);
    expect(next[0]).toBe(sampleStudent);
    expect(next[1]).toBe(liam);
    expect(next[2]).toEqual({ ...ava, classId: null, updatedAt: EDITED_AT });
    expect(classStudentCount(next, 'class-002')).toBe(0);
    expect(classStudentCount(next, 'class-001')).toBe(1);
    expect(unassignStudentsFromClass(students, 'class-404')).toBe(students);

    // Deleting a class keeps the student records and clears their class link.
    const remainingClasses = deleteClass(classes, 'class-002');
    const afterDelete = unassignStudentsFromClass(students, 'class-002');
    expect(remainingClasses.map((item) => item.id)).toEqual(['class-001']);
    expect(afterDelete).toHaveLength(3);
    expect(afterDelete.every((student) => student.classId !== 'class-002')).toBe(true);
    expect(afterDelete[0]?.classId).toBe('class-001');
  });

  it('clears stale class links after loading and keeps valid links', () => {
    freezeTime(EDITED_AT);
    const ghost = { ...liam, classId: 'class-404' };
    const students = [sampleStudent, ghost];
    const result = reconcileStudentClasses(students, classes);
    expect(result.unassignedCount).toBe(1);
    expect(result.students[0]).toBe(sampleStudent);
    expect(result.students[1]).toEqual({ ...ghost, classId: null, updatedAt: EDITED_AT });

    const alreadyClean = reconcileStudentClasses([sampleStudent], classes);
    expect(alreadyClean.unassignedCount).toBe(0);
    expect(alreadyClean.students).toEqual([sampleStudent]);
  });
});

describe('student storage and class relationships', () => {
  it('saves and loads students through its own storage key', () => {
    const storage = freshStorage();
    const students = [sampleStudent, liam];
    expect(saveStudents(students, storage)).toBe(true);

    const raw = JSON.parse(storage.getItem(STUDENT_STORAGE_KEY) ?? '{}') as Record<string, unknown>;
    expect(raw.schema).toBe(STUDENT_STORAGE_SCHEMA);
    expect(raw.version).toBe(STUDENT_STORAGE_VERSION);
    expect(raw.students).toEqual(students);

    const loaded = loadStudents(storage);
    expect(loaded.source).toBe('saved');
    expect(loaded.notice).toBeUndefined();
    expect(loaded.students).toEqual(students);
  });

  it('keeps question, class and student storage separate', () => {
    const storage = freshStorage();
    const questionRaw = JSON.stringify({ schema: 'study-island-questions', version: 1, questions: [] });
    storage.setItem(TEACHER_STORAGE_KEY, questionRaw);
    expect(saveClasses(classes, storage)).toBe(true);
    const classRaw = storage.getItem(CLASS_STORAGE_KEY);
    expect(saveStudents([sampleStudent, liam], storage)).toBe(true);

    expect(storage.getItem(TEACHER_STORAGE_KEY)).toBe(questionRaw);
    expect(storage.getItem(CLASS_STORAGE_KEY)).toBe(classRaw);
    const savedClasses = JSON.parse(classRaw ?? '{}') as { classes: Array<Record<string, unknown>> };
    expect(savedClasses.classes[0]).not.toHaveProperty('studentIds');
    expect(storage.getItem(STUDENT_STORAGE_KEY)).toContain('"classId": "class-001"');
    expect(storage.getItem(STUDENT_STORAGE_KEY)).toContain('"classId": null');
  });

  it('preserves class-student relationships and counts after reload', () => {
    const storage = freshStorage();
    saveClasses(classes, storage);
    saveStudents([sampleStudent, liam, ava], storage);

    const loadedClasses = loadClasses(storage);
    const loadedStudents = loadStudents(storage);
    expect(loadedClasses.notice).toBeUndefined();
    expect(loadedStudents.notice).toBeUndefined();
    expect(classStudentCount(loadedStudents.students, 'class-001')).toBe(1);
    expect(classStudentCount(loadedStudents.students, 'class-002')).toBe(1);
    expect(studentsInClass(loadedStudents.students, 'class-001').map((student) => student.fullName)).toEqual(['Maya Patel']);
    expect(
      filterStudents(loadedStudents.students, { ...DEFAULT_STUDENT_FILTERS, classId: 'class-002' }).map(
        (student) => student.fullName,
      ),
    ).toEqual(['Ava Brooks']);
  });

  it('treats an empty student list as valid saved data and handles missing storage', () => {
    const storage = freshStorage();
    expect(loadStudents(storage)).toEqual({ students: [], source: 'empty' });
    expect(saveStudents([], storage)).toBe(true);
    expect(loadStudents(storage)).toEqual({ students: [], source: 'saved' });
    expect(loadStudents(null)).toEqual({ students: [], source: 'empty' });
    expect(saveStudents([sampleStudent], null)).toBe(false);
  });

  it('handles storage reads and writes that fail', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const blocked: StorageLike = {
      getItem() {
        throw new Error('blocked');
      },
      setItem() {
        throw new Error('blocked');
      },
      removeItem() {
        throw new Error('blocked');
      },
    };
    const loaded = loadStudents(blocked);
    expect(loaded.students).toEqual([]);
    expect(loaded.notice).toContain('could not be read');
    expect(saveStudents([sampleStudent], blocked)).toBe(false);
    expect(warn).toHaveBeenCalled();
  });

  it('removes broken JSON, a bad shape or an invalid student instead of crashing', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    const broken = freshStorage();
    broken.setItem(STUDENT_STORAGE_KEY, '{broken');
    const fromBroken = loadStudents(broken);
    expect(fromBroken.students).toEqual([]);
    expect(fromBroken.source).toBe('empty');
    expect(fromBroken.notice).toContain('not valid');
    expect(broken.getItem(STUDENT_STORAGE_KEY)).toBeNull();

    const wrongShape = freshStorage();
    wrongShape.setItem(STUDENT_STORAGE_KEY, JSON.stringify({ schema: 'other', version: 1, students: [] }));
    expect(loadStudents(wrongShape).students).toEqual([]);
    expect(wrongShape.getItem(STUDENT_STORAGE_KEY)).toBeNull();

    const badStudent = freshStorage();
    badStudent.setItem(
      STUDENT_STORAGE_KEY,
      JSON.stringify({
        schema: STUDENT_STORAGE_SCHEMA,
        version: STUDENT_STORAGE_VERSION,
        students: [{ ...sampleStudent, fullName: '', createdAt: 'bad' }],
      }),
    );
    const fromBadStudent = loadStudents(badStudent);
    expect(fromBadStudent.students).toEqual([]);
    expect(fromBadStudent.notice).toContain('No students are loaded');
    expect(badStudent.getItem(STUDENT_STORAGE_KEY)).toBeNull();
    expect(warn).toHaveBeenCalled();
  });

  it('rejects duplicate internal ids or Student IDs inside saved data', () => {
    const duplicateId = parseStoredStudents(
      serializeStudents([sampleStudent, { ...liam, id: 'student-001' }]),
    );
    expect(duplicateId.ok).toBe(false);
    if (!duplicateId.ok) expect(duplicateId.errors.join(' ')).toContain('internal id \"student-001\" is used more than once');

    const duplicateNumber = parseStoredStudents(
      serializeStudents([sampleStudent, { ...liam, studentNumber: ' stu-1001 ' }]),
    );
    expect(duplicateNumber.ok).toBe(false);
    if (!duplicateNumber.ok) expect(duplicateNumber.errors.join(' ')).toContain('Student ID "stu-1001" is used more than once');

    const savedText = serializeStudents([sampleStudent, liam]);
    expect(savedText.endsWith('\n')).toBe(true);
    expect(parseStoredStudents(savedText)).toEqual({ ok: true, students: [sampleStudent, liam] });
  });
});
