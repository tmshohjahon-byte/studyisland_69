/** Canonical question file format. The same format is used by the game in shared/questions.json. */

export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionType = 'multiple-choice' | 'true-false' | 'short-answer';

export interface Question {
  id: string;
  topic: string;
  type: QuestionType;
  difficulty: Difficulty;
  text: string;
  choices: string[];
  answer: number;
  why: string;
  source?: string;
}

export interface QuestionBank {
  schema: string;
  version: number;
  updatedAt?: string;
  questions: Question[];
}

export const QUESTION_BANK_SCHEMA = 'study-island-questions';
export const QUESTION_BANK_VERSION = 1;

export const TOPIC_OPTIONS = [
  { id: 'math', name: 'Math' },
  { id: 'science', name: 'Science' },
  { id: 'history', name: 'History' },
  { id: 'geography', name: 'Geography' },
  { id: 'language', name: 'Language' },
] as const;

export const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard'];
export const DIFFICULTY_LABEL: Record<Difficulty, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
export const QUESTION_TYPES: readonly QuestionType[] = ['multiple-choice', 'true-false', 'short-answer'];
/** Types the game can show now. short-answer is in the schema for later. */
export const SUPPORTED_TYPES: readonly QuestionType[] = ['multiple-choice', 'true-false'];
export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  'multiple-choice': 'Multiple choice',
  'true-false': 'True / false',
  'short-answer': 'Short answer',
};

const ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,63}$/;

export interface QuestionValidation {
  question?: Question;
  errors: string[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function topicLabel(id: string): string {
  return TOPIC_OPTIONS.find((topic) => topic.id === id)?.name ?? id;
}

export function isReady(question: Question): boolean {
  return question.why.trim().length > 0;
}

/** Validates one question. Errors are plain sentences without a number prefix. */
export function validateQuestion(raw: unknown): QuestionValidation {
  if (!isRecord(raw)) return { errors: ['The question is not an object.'] };
  const errors: string[] = [];

  const id = typeof raw.id === 'string' ? raw.id.trim().toLowerCase() : '';
  if (id === '') errors.push('Id is missing.');
  else if (!ID_PATTERN.test(id)) errors.push(`Id "${id}" may only use letters, numbers, "-" and "_".`);

  const topic = typeof raw.topic === 'string' ? raw.topic.trim().toLowerCase() : '';
  if (topic === '') errors.push('Topic is missing.');

  const type = (typeof raw.type === 'string' ? raw.type.trim() : 'multiple-choice') as QuestionType;
  if (!QUESTION_TYPES.includes(type)) errors.push(`Type "${String(raw.type)}" is not known.`);
  else if (!SUPPORTED_TYPES.includes(type)) errors.push(`Type "${type}" is not supported in this version.`);

  const difficulty = (typeof raw.difficulty === 'string' ? raw.difficulty.trim().toLowerCase() : 'medium') as Difficulty;
  if (!DIFFICULTIES.includes(difficulty)) errors.push('Difficulty must be easy, medium or hard.');

  const text = typeof raw.text === 'string' ? raw.text.trim() : '';
  if (text === '') errors.push('Question text is missing.');

  const rawChoices = Array.isArray(raw.choices) ? raw.choices : [];
  const choices = rawChoices.map((choice) => (typeof choice === 'string' ? choice.trim() : ''));
  if (type === 'true-false') {
    if (choices.length !== 2 || choices[0]!.toLowerCase() !== 'true' || choices[1]!.toLowerCase() !== 'false') {
      errors.push('True / false questions need the choices ["True", "False"].');
    }
  } else if (choices.length < 2 || choices.length > 6) {
    errors.push('A question needs 2 to 6 answer choices.');
  }
  if (choices.some((choice) => choice === '')) errors.push('Answer choices must not be empty.');
  if (new Set(choices.map((choice) => choice.toLowerCase())).size !== choices.length) {
    errors.push('Answer choices must be different.');
  }

  const answer = typeof raw.answer === 'number' && Number.isInteger(raw.answer) ? raw.answer : NaN;
  if (!Number.isInteger(answer) || answer < 0 || answer >= choices.length) {
    errors.push('Choose the correct answer.');
  }

  const why = typeof raw.why === 'string' ? raw.why.trim() : '';
  const source = typeof raw.source === 'string' ? raw.source.trim() : '';

  if (errors.length > 0) return { errors };
  return {
    errors: [],
    question: {
      id,
      topic,
      type,
      difficulty,
      text,
      choices,
      answer,
      why,
      ...(source !== '' ? { source } : {}),
    },
  };
}

export type BankResult = { ok: true; bank: QuestionBank } | { ok: false; errors: string[] };

/** Validates a whole question bank file. */
export function validateQuestionBank(raw: unknown): BankResult {
  if (!isRecord(raw)) return { ok: false, errors: ['The file is not a question bank object.'] };
  const errors: string[] = [];
  if (raw.schema !== QUESTION_BANK_SCHEMA) errors.push(`The "schema" field must be "${QUESTION_BANK_SCHEMA}".`);
  if (typeof raw.version !== 'number' || !Number.isFinite(raw.version)) errors.push('The "version" field must be a number.');
  if (!Array.isArray(raw.questions)) errors.push('The "questions" field must be a list.');
  if (errors.length > 0) return { ok: false, errors };

  const rawQuestions = raw.questions as unknown[];
  if (rawQuestions.length === 0) return { ok: false, errors: ['The question bank is empty.'] };

  const questions: Question[] = [];
  const seenIds = new Set<string>();
  rawQuestions.forEach((item, index) => {
    const result = validateQuestion(item);
    if (!result.question) {
      errors.push(...result.errors.map((error) => `Question ${index + 1}: ${error}`));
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

  return {
    ok: true,
    bank: {
      schema: QUESTION_BANK_SCHEMA,
      version: QUESTION_BANK_VERSION,
      questions,
      ...(typeof raw.updatedAt === 'string' ? { updatedAt: raw.updatedAt } : {}),
    },
  };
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

/** A blank question for the editor. */
export function emptyQuestionDraft(topic = 'math'): Question {
  return {
    id: '',
    topic,
    type: 'multiple-choice',
    difficulty: 'easy',
    text: '',
    choices: ['', '', '', ''],
    answer: 0,
    why: '',
    source: '',
  };
}
