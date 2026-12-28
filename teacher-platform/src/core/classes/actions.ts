import {
  classNameKey,
  validateClassInput,
  type ClassInput,
  type SchoolClass,
} from './schoolClass';

export type ClassActionResult =
  | { ok: true; classes: SchoolClass[]; schoolClass: SchoolClass }
  | { ok: false; errors: string[]; classes: SchoolClass[] };

function hasDuplicateName(classes: readonly SchoolClass[], name: string, ignoreId?: string): boolean {
  const key = classNameKey(name);
  return classes.some((item) => item.id !== ignoreId && classNameKey(item.name) === key);
}

/** Next free class id: class-001, class-002, ... */
export function nextClassId(classes: readonly SchoolClass[]): string {
  let max = 0;
  for (const schoolClass of classes) {
    const match = /^class-(\d+)$/.exec(schoolClass.id);
    if (match) max = Math.max(max, Number(match[1]));
  }
  return `class-${String(max + 1).padStart(3, '0')}`;
}

/** Creates one class with a stable id and ISO dates. Student assignments live on Student records. */
export function createClass(classes: SchoolClass[], input: ClassInput): ClassActionResult {
  const result = validateClassInput(input);
  if (!result.fields) return { ok: false, errors: result.errors, classes };
  if (hasDuplicateName(classes, result.fields.name)) {
    return { ok: false, errors: [`A class named "${result.fields.name}" already exists.`], classes };
  }

  const now = new Date().toISOString();
  const schoolClass: SchoolClass = {
    id: nextClassId(classes),
    ...result.fields,
    createdAt: now,
    updatedAt: now,
  };
  return { ok: true, schoolClass, classes: [...classes, schoolClass] };
}

/** Changes the editable class fields. The id and creation date stay the same. */
export function updateClass(classes: SchoolClass[], id: string, input: ClassInput): ClassActionResult {
  const existing = classes.find((item) => item.id === id);
  if (!existing) {
    return { ok: false, errors: ['This class is no longer saved.'], classes };
  }

  const result = validateClassInput(input);
  if (!result.fields) return { ok: false, errors: result.errors, classes };
  if (hasDuplicateName(classes, result.fields.name, id)) {
    return { ok: false, errors: [`A class named "${result.fields.name}" already exists.`], classes };
  }

  const schoolClass: SchoolClass = {
    id: existing.id,
    name: result.fields.name,
    grade: result.fields.grade,
    subject: result.fields.subject,
    ...(result.fields.description !== undefined ? { description: result.fields.description } : {}),
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  return {
    ok: true,
    schoolClass,
    classes: classes.map((item) => (item.id === id ? schoolClass : item)),
  };
}

/** Deletes one class. Returns the same list when the id is not found. */
export function deleteClass(classes: SchoolClass[], id: string): SchoolClass[] {
  if (!classes.some((item) => item.id === id)) return classes;
  return classes.filter((item) => item.id !== id);
}
