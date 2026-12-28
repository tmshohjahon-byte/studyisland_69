import { afterEach, describe, expect, it, vi } from 'vitest';
import { createClass, deleteClass, nextClassId, updateClass } from '@/core/classes/actions';
import {
  CLASS_STATUS_LABEL,
  classStatus,
  classNameKey,
  formatClassDate,
  studentCountLabel,
  validateClassInput,
  validateSchoolClass,
  type ClassInput,
  type SchoolClass,
} from '@/core/classes/schoolClass';
import {
  CLASS_STORAGE_KEY,
  CLASS_STORAGE_SCHEMA,
  CLASS_STORAGE_VERSION,
  loadClasses,
  parseStoredClasses,
  saveClasses,
  serializeClasses,
} from '@/core/storage/classStorage';
import type { StorageLike } from '@/core/storage/browserStorage';
import { TEACHER_STORAGE_KEY } from '@/core/storage/questionStore';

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

const validInput: ClassInput = {
  name: 'Grade 5 Math',
  grade: 'Grade 5',
  subject: 'math',
  description: 'Fractions and decimals.',
};

const sampleClass: SchoolClass = {
  id: 'class-001',
  name: 'Grade 5 Math',
  grade: 'Grade 5',
  subject: 'math',
  description: 'Fractions and decimals.',
  createdAt: '2026-12-27T10:00:00.000Z',
  updatedAt: '2026-12-27T10:00:00.000Z',
};

function freshStorage(): MemoryStorage {
  return new MemoryStorage();
}

function freezeTime(iso: string): void {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(iso));
}

function makeClass(classes: SchoolClass[] = [], input: ClassInput = validInput): SchoolClass {
  const result = createClass(classes, input);
  if (!result.ok) throw new Error(result.errors.join(' '));
  return result.schoolClass;
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('class validation', () => {
  it('accepts a complete class and trims its values', () => {
    const result = validateClassInput({
      name: '  Grade 5   Math  ',
      grade: ' Grade 5 ',
      subject: ' math ',
      description: '  Fractions and decimals.  ',
    });
    expect(result.errors).toEqual([]);
    expect(result.fields).toEqual({
      name: 'Grade 5 Math',
      grade: 'Grade 5',
      subject: 'math',
      description: 'Fractions and decimals.',
    });
  });

  it('reports each required field and drops an empty description', () => {
    const missing = validateClassInput({ name: '   ', grade: '', subject: '' });
    expect(missing.fields).toBeUndefined();
    expect(missing.errors).toEqual(['Class name is required.', 'Grade is required.', 'Subject is required.']);

    const withoutDescription = validateClassInput({ ...validInput, description: '   ' });
    expect(withoutDescription.errors).toEqual([]);
    expect(withoutDescription.fields).toEqual({ name: 'Grade 5 Math', grade: 'Grade 5', subject: 'math' });
  });

  it('validates a class loaded from storage, including ids and dates', () => {
    expect(validateSchoolClass(sampleClass)).toEqual({ errors: [], schoolClass: sampleClass });

    const bad = validateSchoolClass({
      id: 'Bad Id!',
      name: '',
      grade: '',
      subject: '',
      description: 42,
      createdAt: 'not-a-date',
      updatedAt: '',
    });
    expect(bad.schoolClass).toBeUndefined();
    const text = bad.errors.join(' ');
    expect(text).toContain('unsupported characters');
    expect(text).toContain('Class name is required.');
    expect(text).toContain('Grade is required.');
    expect(text).toContain('Subject is required.');
    expect(text).toContain('description must be text');
    expect(text).toContain('creation date is not valid');
    expect(text).toContain('update date is not valid');
  });

  it('ignores the legacy studentIds field from earlier saved classes', () => {
    const legacy = { ...sampleClass, studentIds: ['student-001', 'student-001'] };
    const result = validateSchoolClass(legacy);
    expect(result).toEqual({ errors: [], schoolClass: sampleClass });
    expect(result.schoolClass).not.toHaveProperty('studentIds');
  });

  it('provides small helpers for names, status, counts and dates', () => {
    expect(classNameKey('  Grade   5 MATH ')).toBe('grade 5 math');
    expect(classStatus(0)).toBe('empty');
    expect(classStatus(1)).toBe('active');
    expect(CLASS_STATUS_LABEL).toEqual({ active: 'Active', empty: 'No students yet' });
    expect(studentCountLabel(0)).toBe('0 students');
    expect(studentCountLabel(1)).toBe('1 student');
    expect(studentCountLabel(2)).toBe('2 students');
    expect(formatClassDate('not-a-date')).toBe('Unknown date');
    expect(formatClassDate('2026-12-27T10:00:00.000Z')).not.toBe('Unknown date');
  });
});

describe('creating classes', () => {
  it('creates a class with a stable id and ISO dates', () => {
    freezeTime('2026-12-27T10:00:00.000Z');
    const classes: SchoolClass[] = [];
    const result = createClass(classes, validInput);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.schoolClass).toEqual(sampleClass);
    expect(result.classes).toEqual([sampleClass]);
    expect(result.classes).not.toBe(classes);
    expect(classes).toEqual([]);
  });

  it('uses the next free class id', () => {
    expect(nextClassId([])).toBe('class-001');
    expect(nextClassId([sampleClass])).toBe('class-002');
    expect(nextClassId([sampleClass, { ...sampleClass, id: 'class-007', name: 'Grade 5 Science' }])).toBe('class-008');
    expect(nextClassId([{ ...sampleClass, id: 'custom-1' }])).toBe('class-001');
  });

  it('rejects invalid input without changing the class list', () => {
    const classes = [sampleClass];
    const result = createClass(classes, { name: '', grade: '', subject: '' });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.classes).toBe(classes);
    expect(result.errors).toEqual(['Class name is required.', 'Grade is required.', 'Subject is required.']);
  });

  it('prevents duplicate class names without case or extra spaces', () => {
    const classes = [sampleClass];
    const duplicate = createClass(classes, { ...validInput, name: '  grade 5   MATH ' });
    expect(duplicate.ok).toBe(false);
    if (!duplicate.ok) {
      expect(duplicate.errors[0]).toContain('already exists');
      expect(duplicate.classes).toBe(classes);
    }

    const differentName = createClass(classes, { ...validInput, name: 'Grade 5 Science', subject: 'science' });
    expect(differentName.ok).toBe(true);
    if (differentName.ok) expect(differentName.classes).toHaveLength(2);
  });

  it('allows a class without a description', () => {
    freezeTime('2026-12-27T10:00:00.000Z');
    const withoutDescription = makeClass([], { ...validInput, description: undefined });
    expect(withoutDescription).toEqual({ ...sampleClass, description: undefined });
    expect('description' in withoutDescription).toBe(false);
    expect(withoutDescription.description).toBeUndefined();
  });
});

describe('editing classes', () => {
  it('updates the fields and keeps the id and creation date', () => {
    const original: SchoolClass = {
      ...sampleClass,
      updatedAt: '2026-12-27T10:00:00.000Z',
    };
    const classes = [original];
    freezeTime('2026-12-28T11:30:00.000Z');
    const result = updateClass(classes, original.id, {
      name: 'Grade 5 Advanced Math',
      grade: 'Grade 6',
      subject: 'science',
      description: 'New description',
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.schoolClass).toEqual({
      id: 'class-001',
      name: 'Grade 5 Advanced Math',
      grade: 'Grade 6',
      subject: 'science',
      description: 'New description',
      createdAt: '2026-12-27T10:00:00.000Z',
      updatedAt: '2026-12-28T11:30:00.000Z',
    });
    expect(result.classes).toEqual([result.schoolClass]);
    expect(classes[0]).toBe(original);
  });

  it('allows the same name on the same class and can clear the description', () => {
    freezeTime('2026-12-28T11:30:00.000Z');
    const classes = [{ ...sampleClass, description: 'Old description' }];
    const result = updateClass(classes, 'class-001', {
      name: '  Grade 5   Math ',
      grade: 'Grade 5',
      subject: 'math',
      description: '   ',
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.schoolClass.name).toBe('Grade 5 Math');
    expect(result.schoolClass.description).toBeUndefined();
    expect('description' in result.schoolClass).toBe(false);
  });

  it('rejects a duplicate name, an unknown id and invalid fields', () => {
    const classes = [sampleClass, { ...sampleClass, id: 'class-002', name: 'Grade 5 Science', subject: 'science' }];

    const duplicate = updateClass(classes, 'class-002', {
      name: '  grade 5  MATH ',
      grade: 'Grade 5',
      subject: 'science',
    });
    expect(duplicate.ok).toBe(false);
    if (!duplicate.ok) {
      expect(duplicate.errors[0]).toContain('already exists');
      expect(duplicate.classes).toBe(classes);
    }

    const missing = updateClass(classes, 'class-404', validInput);
    expect(missing.ok).toBe(false);
    if (!missing.ok) expect(missing.errors[0]).toContain('no longer saved');

    const invalid = updateClass(classes, 'class-001', { name: '', grade: 'Grade 5', subject: 'math' });
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) expect(invalid.errors).toContain('Class name is required.');
    expect(classes[1]!.name).toBe('Grade 5 Science');
  });
});

describe('deleting classes', () => {
  it('removes one class and leaves the old list unchanged', () => {
    const other = { ...sampleClass, id: 'class-002', name: 'Grade 5 Science', subject: 'science' };
    const classes = [sampleClass, other];
    const next = deleteClass(classes, 'class-001');
    expect(next).toEqual([other]);
    expect(classes).toHaveLength(2);
    expect(deleteClass(classes, 'class-404')).toBe(classes);
    expect(deleteClass([], 'class-001')).toEqual([]);
  });
});

describe('class storage', () => {
  it('saves and loads classes through its own storage key', () => {
    const storage = freshStorage();
    freezeTime('2026-12-27T10:00:00.000Z');
    const result = createClass([], validInput);
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(saveClasses(result.classes, storage)).toBe(true);
    const raw = JSON.parse(storage.getItem(CLASS_STORAGE_KEY) ?? '{}') as Record<string, unknown>;
    expect(raw.schema).toBe(CLASS_STORAGE_SCHEMA);
    expect(raw.version).toBe(CLASS_STORAGE_VERSION);
    expect(raw.classes).toEqual(result.classes);

    const loaded = loadClasses(storage);
    expect(loaded.source).toBe('saved');
    expect(loaded.notice).toBeUndefined();
    expect(loaded.classes).toEqual(result.classes);
  });

  it('treats an empty class list as valid saved data', () => {
    const storage = freshStorage();
    expect(loadClasses(storage)).toEqual({ classes: [], source: 'empty' });
    expect(saveClasses([], storage)).toBe(true);
    expect(loadClasses(storage)).toEqual({ classes: [], source: 'saved' });
  });

  it('does not touch the question-bank storage', () => {
    const storage = freshStorage();
    const questionRaw = JSON.stringify({ schema: 'study-island-questions', version: 1, questions: [] });
    storage.setItem(TEACHER_STORAGE_KEY, questionRaw);
    saveClasses([sampleClass], storage);
    expect(storage.getItem(TEACHER_STORAGE_KEY)).toBe(questionRaw);
    expect(storage.getItem(CLASS_STORAGE_KEY)).toContain(CLASS_STORAGE_SCHEMA);
    expect(loadClasses(storage).classes).toEqual([sampleClass]);
  });

  it('handles missing or unavailable storage', () => {
    expect(loadClasses(null)).toEqual({ classes: [], source: 'empty' });
    expect(saveClasses([sampleClass], null)).toBe(false);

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
    const loaded = loadClasses(blocked);
    expect(loaded.classes).toEqual([]);
    expect(loaded.notice).toContain('could not be read');
    expect(saveClasses([sampleClass], blocked)).toBe(false);
    expect(warn).toHaveBeenCalled();
  });

  it('removes broken JSON, a bad shape or an invalid class instead of crashing', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    const broken = freshStorage();
    broken.setItem(CLASS_STORAGE_KEY, '{broken');
    const fromBroken = loadClasses(broken);
    expect(fromBroken.classes).toEqual([]);
    expect(fromBroken.source).toBe('empty');
    expect(fromBroken.notice).toContain('not valid');
    expect(broken.getItem(CLASS_STORAGE_KEY)).toBeNull();

    const wrongShape = freshStorage();
    wrongShape.setItem(CLASS_STORAGE_KEY, JSON.stringify({ schema: 'other', version: 1, classes: [] }));
    expect(loadClasses(wrongShape).classes).toEqual([]);
    expect(wrongShape.getItem(CLASS_STORAGE_KEY)).toBeNull();

    const badClass = freshStorage();
    badClass.setItem(
      CLASS_STORAGE_KEY,
      JSON.stringify({
        schema: CLASS_STORAGE_SCHEMA,
        version: CLASS_STORAGE_VERSION,
        classes: [{ ...sampleClass, name: '', createdAt: 'bad' }],
      }),
    );
    const fromBadClass = loadClasses(badClass);
    expect(fromBadClass.classes).toEqual([]);
    expect(fromBadClass.notice).toContain('No classes are loaded');
    expect(badClass.getItem(CLASS_STORAGE_KEY)).toBeNull();
    expect(warn).toHaveBeenCalled();
  });

  it('rejects duplicate ids or names inside saved data', () => {
    const duplicateId = parseStoredClasses(
      serializeClasses([sampleClass, { ...sampleClass, name: 'Other class' }]),
    );
    expect(duplicateId.ok).toBe(false);
    if (!duplicateId.ok) expect(duplicateId.errors.join(' ')).toContain('id "class-001" is used more than once');

    const duplicateName = parseStoredClasses(
      serializeClasses([sampleClass, { ...sampleClass, id: 'class-002', name: ' grade 5  MATH ' }]),
    );
    expect(duplicateName.ok).toBe(false);
    if (!duplicateName.ok) expect(duplicateName.errors.join(' ')).toContain('is used more than once');

    const savedText = serializeClasses([sampleClass]);
    expect(savedText.endsWith('\n')).toBe(true);
    expect(parseStoredClasses(savedText)).toEqual({ ok: true, classes: [sampleClass] });
  });
});
