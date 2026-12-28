import type { Difficulty, Question, QuestionType } from './types';

/** Canonical question file format shared with the teacher platform. */

export const QUESTION_BANK_SCHEMA = 'study-island-questions';
export const QUESTION_BANK_VERSION = 1;

/** Subject ids used by the baseline bank and the teacher platform forms. */
export const TOPIC_IDS = ['math', 'science', 'history', 'geography', 'language'] as const;

export const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard'];
export const QUESTION_TYPES: readonly QuestionType[] = ['multiple-choice', 'true-false', 'short-answer'];
const SUPPORTED_TYPES: readonly QuestionType[] = ['multiple-choice', 'true-false'];

const ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,63}$/;

export interface QuestionBank {
  schema: string;
  version: number;
  updatedAt?: string;
  questions: Question[];
}

export type BankResult = { ok: true; bank: QuestionBank } | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Validates one raw question. Returns the clean question or a list of problems. */
export function validateQuestion(raw: unknown, index: number): { question?: Question; errors: string[] } {
  const label = `Question ${index + 1}`;
  if (!isRecord(raw)) return { errors: [`${label} is not an object.`] };
  const errors: string[] = [];

  const id = typeof raw.id === 'string' ? raw.id.trim().toLowerCase() : '';
  if (id === '') errors.push(`${label}: id is missing.`);
  else if (!ID_PATTERN.test(id)) errors.push(`${label}: id "${id}" may only use letters, numbers, "-" and "_".`);

  const topic = typeof raw.topic === 'string' ? raw.topic.trim().toLowerCase() : '';
  if (topic === '') errors.push(`${label}: topic is missing.`);

  const type = (typeof raw.type === 'string' ? raw.type.trim() : 'multiple-choice') as QuestionType;
  if (!QUESTION_TYPES.includes(type)) errors.push(`${label}: type "${String(raw.type)}" is not known.`);
  else if (!SUPPORTED_TYPES.includes(type)) errors.push(`${label}: type "${type}" is not supported in this version.`);

  const difficulty = (typeof raw.difficulty === 'string' ? raw.difficulty.trim().toLowerCase() : 'medium') as Difficulty;
  if (!DIFFICULTIES.includes(difficulty)) errors.push(`${label}: difficulty must be easy, medium or hard.`);

  const text = typeof raw.text === 'string' ? raw.text.trim() : '';
  if (text === '') errors.push(`${label}: question text is missing.`);

  const rawChoices = Array.isArray(raw.choices) ? raw.choices : [];
  const choices = rawChoices.map((choice) => (typeof choice === 'string' ? choice.trim() : ''));
  if (type === 'true-false') {
    if (choices.length !== 2 || choices[0].toLowerCase() !== 'true' || choices[1].toLowerCase() !== 'false') {
      errors.push(`${label}: true-false questions need the choices ["True", "False"].`);
    }
  } else if (choices.length < 2 || choices.length > 6) {
    errors.push(`${label}: a question needs 2 to 6 answer choices.`);
  }
  if (choices.some((choice) => choice === '')) errors.push(`${label}: answer choices must not be empty.`);
  if (new Set(choices.map((choice) => choice.toLowerCase())).size !== choices.length) {
    errors.push(`${label}: answer choices must be different.`);
  }

  const answer = typeof raw.answer === 'number' && Number.isInteger(raw.answer) ? raw.answer : NaN;
  if (!Number.isInteger(answer) || answer < 0 || answer >= choices.length) {
    errors.push(`${label}: the correct answer must point to one of the choices.`);
  }

  const why = typeof raw.why === 'string' ? raw.why.trim() : '';
  const source = typeof raw.source === 'string' ? raw.source.trim() : '';

  if (errors.length > 0) return { errors };
  const question: Question = {
    id,
    topic,
    type,
    difficulty,
    text,
    choices,
    answer,
    why,
    ...(source !== '' ? { source } : {}),
  };
  return { question, errors: [] };
}

/** Validates a whole question bank file. */
export function validateQuestionBank(raw: unknown): BankResult {
  if (!isRecord(raw)) return { ok: false, errors: ['The file is not a question bank object.'] };
  const errors: string[] = [];
  if (raw.schema !== QUESTION_BANK_SCHEMA) {
    errors.push(`The "schema" field must be "${QUESTION_BANK_SCHEMA}".`);
  }
  if (typeof raw.version !== 'number' || !Number.isFinite(raw.version)) {
    errors.push('The "version" field must be a number.');
  }
  if (!Array.isArray(raw.questions)) {
    errors.push('The "questions" field must be a list.');
  }
  if (errors.length > 0) return { ok: false, errors };

  const rawQuestions = raw.questions as unknown[];
  if (rawQuestions.length === 0) return { ok: false, errors: ['The question bank is empty.'] };

  const questions: Question[] = [];
  const seenIds = new Set<string>();
  rawQuestions.forEach((item, index) => {
    const result = validateQuestion(item, index);
    if (!result.question) {
      errors.push(...result.errors);
      return;
    }
    if (seenIds.has(result.question.id)) {
      errors.push(`Question ${index + 1}: id "${result.question.id}" is used more than once.`);
      return;
    }
    seenIds.add(result.question.id);
    questions.push(result.question);
  });
  if (errors.length > 0) return { ok: false, errors };

  const bank: QuestionBank = {
    schema: QUESTION_BANK_SCHEMA,
    version: QUESTION_BANK_VERSION,
    questions,
    ...(typeof raw.updatedAt === 'string' ? { updatedAt: raw.updatedAt } : {}),
  };
  return { ok: true, bank };
}

/** Parses question bank JSON text. Bad JSON and bad content give readable errors. */
export function parseQuestionBank(text: string): BankResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (error) {
    return { ok: false, errors: [`The file is not valid JSON: ${error instanceof Error ? error.message : String(error)}`] };
  }
  return validateQuestionBank(raw);
}

/** Serializes a bank in the canonical format (stable field order, 2-space indent). */
export function serializeQuestionBank(bank: QuestionBank): string {
  const ordered = {
    schema: QUESTION_BANK_SCHEMA,
    version: QUESTION_BANK_VERSION,
    updatedAt: bank.updatedAt ?? new Date().toISOString().slice(0, 10),
    questions: bank.questions.map((question) => ({
      id: question.id,
      topic: question.topic,
      type: question.type,
      difficulty: question.difficulty,
      text: question.text,
      choices: question.choices,
      answer: question.answer,
      why: question.why,
      ...(question.source ? { source: question.source } : {}),
    })),
  };
  return `${JSON.stringify(ordered, null, 2)}\n`;
}
