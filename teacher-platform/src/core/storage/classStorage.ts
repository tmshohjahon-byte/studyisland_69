import {
  classNameKey,
  validateSchoolClass,
  type SchoolClass,
} from '@/core/classes/schoolClass';
import { browserStorage, type StorageLike } from '@/core/storage/browserStorage';

/** Local-first storage for classes. It uses its own key, separate from the question bank. */
export const CLASS_STORAGE_KEY = 'study-island-teacher-classes-v1';
export const CLASS_STORAGE_SCHEMA = 'study-island-classes';
export const CLASS_STORAGE_VERSION = 1;

export interface LoadedClasses {
  classes: SchoolClass[];
  source: 'saved' | 'empty';
  notice?: string;
}

export type StoredClassesResult = { ok: true; classes: SchoolClass[] } | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Serializes classes in a small versioned envelope with stable field order. */
export function serializeClasses(classes: SchoolClass[]): string {
  const ordered = {
    schema: CLASS_STORAGE_SCHEMA,
    version: CLASS_STORAGE_VERSION,
    classes: classes.map((schoolClass) => ({
      id: schoolClass.id,
      name: schoolClass.name,
      grade: schoolClass.grade,
      subject: schoolClass.subject,
      ...(schoolClass.description ? { description: schoolClass.description } : {}),
      createdAt: schoolClass.createdAt,
      updatedAt: schoolClass.updatedAt,
    })),
  };
  return `${JSON.stringify(ordered, null, 2)}\n`;
}

/** Parses saved class data. Every class and every duplicate name is checked. */
export function parseStoredClasses(text: string): StoredClassesResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (error) {
    return { ok: false, errors: [`The saved classes are not valid JSON: ${error instanceof Error ? error.message : String(error)}`] };
  }
  if (!isRecord(raw)) return { ok: false, errors: ['The saved classes are not in the correct format.'] };

  const errors: string[] = [];
  if (raw.schema !== CLASS_STORAGE_SCHEMA) errors.push(`The "schema" field must be "${CLASS_STORAGE_SCHEMA}".`);
  if (raw.version !== CLASS_STORAGE_VERSION) errors.push(`The saved classes version must be ${CLASS_STORAGE_VERSION}.`);
  if (!Array.isArray(raw.classes)) errors.push('The "classes" field must be a list.');
  if (errors.length > 0) return { ok: false, errors };

  const classes: SchoolClass[] = [];
  const seenIds = new Set<string>();
  const seenNames = new Set<string>();
  (raw.classes as unknown[]).forEach((item, index) => {
    const result = validateSchoolClass(item);
    if (!result.schoolClass) {
      errors.push(...result.errors.map((error) => `Class ${index + 1}: ${error}`));
      return;
    }
    const schoolClass = result.schoolClass;
    if (seenIds.has(schoolClass.id)) {
      errors.push(`Class ${index + 1}: id "${schoolClass.id}" is used more than once.`);
      return;
    }
    const nameKey = classNameKey(schoolClass.name);
    if (seenNames.has(nameKey)) {
      errors.push(`Class ${index + 1}: the name "${schoolClass.name}" is used more than once.`);
      return;
    }
    seenIds.add(schoolClass.id);
    seenNames.add(nameKey);
    classes.push(schoolClass);
  });

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, classes };
}

/** Loads classes from this browser. Missing data gives an empty list. Bad data is removed safely. */
export function loadClasses(storage: StorageLike | null = browserStorage()): LoadedClasses {
  if (!storage) return { classes: [], source: 'empty' };

  let raw: string | null = null;
  try {
    raw = storage.getItem(CLASS_STORAGE_KEY);
  } catch (error) {
    console.warn('The saved classes could not be read.', error);
    return { classes: [], source: 'empty', notice: 'The saved classes could not be read.' };
  }
  if (!raw) return { classes: [], source: 'empty' };

  const result = parseStoredClasses(raw);
  if (result.ok) return { classes: result.classes, source: 'saved' };

  try {
    storage.removeItem(CLASS_STORAGE_KEY);
  } catch (error) {
    console.warn('The broken class data could not be deleted.', error);
  }
  console.warn('The saved classes are not valid. No classes are loaded.', result.errors.slice(0, 3));
  return {
    classes: [],
    source: 'empty',
    notice: 'The saved classes were not valid. No classes are loaded.',
  };
}

/** Saves the whole class list. Returns false when storage is unavailable or full. */
export function saveClasses(classes: SchoolClass[], storage: StorageLike | null = browserStorage()): boolean {
  if (!storage) return false;
  try {
    storage.setItem(CLASS_STORAGE_KEY, serializeClasses(classes));
    return true;
  } catch (error) {
    console.warn('The classes could not be saved.', error);
    return false;
  }
}
