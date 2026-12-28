import {
  QUESTION_BANK_SCHEMA,
  QUESTION_BANK_VERSION,
  validateQuestion,
  type Question,
  type QuestionBank,
} from './schema';

/** How an imported file is used: add only new ids, or replace the whole saved bank. */
export type ImportMode = 'merge' | 'replace';

export interface ImportSummary {
  importedCount: number;
  skippedCount: number;
  errorCount: number;
}

export interface SkippedImport {
  id: string;
  reason: string;
  /** "file" means the id is repeated in the file; "bank" means it is already saved. */
  scope: 'file' | 'bank';
}

export interface PreparedQuestionImport {
  /** Valid questions with unique ids from the file, in file order. */
  questions: Question[];
  /** Valid questions whose id is not in the saved bank. Used by the safe merge. */
  newQuestions: Question[];
  /** Duplicate ids that are not imported. */
  skipped: SkippedImport[];
  /** Readable messages for invalid records, with the question number. */
  errors: string[];
  /** Number of invalid records in the file. */
  errorCount: number;
  /** Summary for a safe merge: new questions added, duplicates skipped, errors found. */
  summary: ImportSummary;
}

export interface PendingImport {
  fileName: string;
  prepared: PreparedQuestionImport;
}

export interface ImportOutcome {
  fileName: string;
  mode: ImportMode;
  summary: ImportSummary;
  skipped: SkippedImport[];
  errors: string[];
}

export type ImportPreparation =
  | { ok: false; errors: string[] }
  | { ok: true; prepared: PreparedQuestionImport };

export type ApplyImportResult =
  | { ok: true; bank: QuestionBank; summary: ImportSummary }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function copyQuestion(question: Question): Question {
  return { ...question, choices: [...question.choices] };
}

/**
 * Checks a question file before anything is saved.
 * Bad records and duplicate ids are reported, and only valid new questions can be added.
 */
export function prepareQuestionImport(text: string, existingBank: QuestionBank): ImportPreparation {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (error) {
    return {
      ok: false,
      errors: [`The file is not valid JSON: ${error instanceof Error ? error.message : String(error)}`],
    };
  }
  if (!isRecord(raw)) return { ok: false, errors: ['The file is not a question bank object.'] };

  const fileErrors: string[] = [];
  if (raw.schema !== QUESTION_BANK_SCHEMA) fileErrors.push(`The "schema" field must be "${QUESTION_BANK_SCHEMA}".`);
  if (typeof raw.version !== 'number' || !Number.isFinite(raw.version)) {
    fileErrors.push('The "version" field must be a number.');
  }
  if (!Array.isArray(raw.questions)) fileErrors.push('The "questions" field must be a list.');
  if (fileErrors.length > 0) return { ok: false, errors: fileErrors };

  const rawQuestions = raw.questions as unknown[];
  if (rawQuestions.length === 0) return { ok: false, errors: ['The question bank is empty.'] };

  const existingIds = new Set(existingBank.questions.map((question) => question.id));
  const seenInFile = new Set<string>();
  const questions: Question[] = [];
  const newQuestions: Question[] = [];
  const skipped: SkippedImport[] = [];
  const errors: string[] = [];
  let errorCount = 0;

  rawQuestions.forEach((item, index) => {
    const result = validateQuestion(item);
    if (!result.question) {
      errorCount += 1;
      errors.push(...result.errors.map((error) => `Question ${index + 1}: ${error}`));
      return;
    }

    const question = result.question;
    if (seenInFile.has(question.id)) {
      skipped.push({
        id: question.id,
        reason: `Id "${question.id}" is used more than once in the file.`,
        scope: 'file',
      });
      return;
    }
    seenInFile.add(question.id);
    questions.push(question);

    if (existingIds.has(question.id)) {
      skipped.push({
        id: question.id,
        reason: `Id "${question.id}" is already in the Question Bank.`,
        scope: 'bank',
      });
      return;
    }
    newQuestions.push(question);
  });

  return {
    ok: true,
    prepared: {
      questions,
      newQuestions,
      skipped,
      errors,
      errorCount,
      summary: { importedCount: newQuestions.length, skippedCount: skipped.length, errorCount },
    },
  };
}

/**
 * Applies a prepared import.
 * Merge keeps all saved questions and adds only new ids.
 * Replace swaps the whole bank, and is refused when the file has invalid records.
 */
export function applyQuestionImport(
  existingBank: QuestionBank,
  prepared: PreparedQuestionImport,
  mode: ImportMode,
): ApplyImportResult {
  if (mode === 'replace') {
    if (prepared.errorCount > 0) {
      return { ok: false, errors: ['Fix the invalid questions in the file before replacing the whole bank.'] };
    }
    return {
      ok: true,
      bank: {
        schema: QUESTION_BANK_SCHEMA,
        version: QUESTION_BANK_VERSION,
        updatedAt: today(),
        questions: prepared.questions.map(copyQuestion),
      },
      summary: {
        importedCount: prepared.questions.length,
        skippedCount: prepared.skipped.filter((item) => item.scope === 'file').length,
        errorCount: prepared.errorCount,
      },
    };
  }

  return {
    ok: true,
    bank: {
      ...existingBank,
      updatedAt: today(),
      questions: [...existingBank.questions, ...prepared.newQuestions.map(copyQuestion)],
    },
    summary: {
      importedCount: prepared.newQuestions.length,
      skippedCount: prepared.skipped.length,
      errorCount: prepared.errorCount,
    },
  };
}
