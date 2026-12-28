import baselineRaw from '../../../../shared/questions.json';
import { QUESTION_BANK_SCHEMA, QUESTION_BANK_VERSION, validateQuestionBank, type Question, type QuestionBank } from './schema';

function loadBaseline(): QuestionBank {
  const result = validateQuestionBank(baselineRaw);
  if (!result.ok) {
    throw new Error(`The shared question bank (shared/questions.json) is not valid: ${result.errors.slice(0, 3).join(' | ')}`);
  }
  return result.bank;
}

/** The starter bank from shared/questions.json (same file the game uses). */
export const BASELINE_BANK: QuestionBank = loadBaseline();

export const BASELINE_QUESTIONS: Question[] = BASELINE_BANK.questions;

/** A fresh copy of the starter bank, ready to edit and save. */
export function seedBank(): QuestionBank {
  return {
    schema: QUESTION_BANK_SCHEMA,
    version: QUESTION_BANK_VERSION,
    updatedAt: new Date().toISOString().slice(0, 10),
    questions: BASELINE_QUESTIONS.map((question) => ({ ...question, choices: [...question.choices] })),
  };
}
