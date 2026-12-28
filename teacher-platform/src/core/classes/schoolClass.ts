import { TOPIC_OPTIONS } from '@/core/questions/schema';

/** Re-exported so class screens keep one date and count format. */
export { formatDisplayDate as formatClassDate, studentCountLabel } from '@/core/utils/format';

/** Grade choices for the class form. The stored value stays a plain string. */
export const CLASS_GRADE_OPTIONS = [
  'Kindergarten',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11',
  'Grade 12',
] as const;

/** Subjects reuse the question-bank topics, so both panels use the same names. */
export const CLASS_SUBJECT_OPTIONS = TOPIC_OPTIONS;

export interface SchoolClass {
  id: string;
  name: string;
  grade: string;
  subject: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

/** Values entered in the create / edit class form. */
export interface ClassInput {
  name: string;
  grade: string;
  subject: string;
  description?: string;
}

/** Clean values for a class, without the generated id or dates. */
export interface ClassFields {
  name: string;
  grade: string;
  subject: string;
  description?: string;
}

export interface ClassInputValidation {
  fields?: ClassFields;
  errors: string[];
}

export interface SchoolClassValidation {
  schoolClass?: SchoolClass;
  errors: string[];
}

export type ClassStatus = 'active' | 'empty';

export const CLASS_STATUS_LABEL: Record<ClassStatus, string> = {
  active: 'Active',
  empty: 'No students yet',
};

const CLASS_ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,63}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
}

function readText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Stored class names are compared without case or extra spaces. */
export function classNameKey(name: string): string {
  return normalizeText(name).toLowerCase();
}

export function classSubjectLabel(subject: string): string {
  return TOPIC_OPTIONS.find((topic) => topic.id === subject)?.name ?? subject;
}

/** A class is active when it has at least one assigned student. No progress data is implied. */
export function classStatus(studentCount: number): ClassStatus {
  return studentCount > 0 ? 'active' : 'empty';
}

/** Checks the values of the class form. Duplicate names are checked in the class actions. */
export function validateClassInput(raw: ClassInput): ClassInputValidation {
  const errors: string[] = [];
  const name = normalizeText(raw.name);
  const grade = readText(raw.grade);
  const subject = readText(raw.subject);
  const description = readText(raw.description);

  if (name === '') errors.push('Class name is required.');
  if (grade === '') errors.push('Grade is required.');
  if (subject === '') errors.push('Subject is required.');

  if (errors.length > 0) return { errors };
  return {
    errors: [],
    fields: {
      name,
      grade,
      subject,
      ...(description !== '' ? { description } : {}),
    },
  };
}

/** Checks one class loaded from storage and returns a clean copy. */
export function validateSchoolClass(raw: unknown): SchoolClassValidation {
  if (!isRecord(raw)) return { errors: ['The class is not an object.'] };
  const errors: string[] = [];

  const id = readText(raw.id);
  if (id === '') errors.push('Class id is missing.');
  else if (!CLASS_ID_PATTERN.test(id)) errors.push(`Class id "${id}" has unsupported characters.`);

  const input = validateClassInput({
    name: typeof raw.name === 'string' ? raw.name : '',
    grade: typeof raw.grade === 'string' ? raw.grade : '',
    subject: typeof raw.subject === 'string' ? raw.subject : '',
    description: typeof raw.description === 'string' ? raw.description : '',
  });
  errors.push(...input.errors);
  if (raw.description !== undefined && typeof raw.description !== 'string') {
    errors.push('Class description must be text.');
  }

  // Saved classes from Phase 3.1 can include a legacy studentIds field.
  // Assignments now live only on Student records, so that field is ignored.

  const createdAt = readText(raw.createdAt);
  const updatedAt = readText(raw.updatedAt);
  if (createdAt === '' || Number.isNaN(Date.parse(createdAt))) errors.push('Class creation date is not valid.');
  if (updatedAt === '' || Number.isNaN(Date.parse(updatedAt))) errors.push('Class update date is not valid.');

  if (errors.length > 0 || !input.fields) return { errors };
  return {
    errors: [],
    schoolClass: {
      id,
      ...input.fields,
      createdAt,
      updatedAt,
    },
  };
}
