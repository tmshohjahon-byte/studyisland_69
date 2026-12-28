import { QUESTION_BANK_KEY } from './balance';
import { parseQuestionBank, serializeQuestionBank } from './questionBank';
import {
  getQuestionSource,
  getQuestions,
  resetActiveQuestions,
  setActiveQuestions,
} from './questions';
import { browserStorage, type StorageLike } from './storage';

/** Info about the question bank that is in use. */
export interface BankInfo {
  source: string;
  count: number;
  custom: boolean;
}

export function bankInfo(): BankInfo {
  const source = getQuestionSource();
  return { source, count: getQuestions().length, custom: source !== 'built-in' };
}

/**
 * Picks the question bank at startup: an imported teacher file when it is valid,
 * otherwise the built-in shared/questions.json bank.
 */
export function initBank(storage: StorageLike | null = browserStorage()): BankInfo {
  resetActiveQuestions();
  if (!storage) return bankInfo();
  try {
    const raw = storage.getItem(QUESTION_BANK_KEY);
    if (!raw) return bankInfo();
    const result = parseQuestionBank(raw);
    if (result.ok) {
      setActiveQuestions(result.bank.questions, 'imported file');
    } else {
      console.warn('The saved question file is not valid. The built-in questions are used.', result.errors.slice(0, 3));
      storage.removeItem(QUESTION_BANK_KEY);
    }
  } catch (error) {
    console.warn('The saved question file could not be read.', error);
  }
  return bankInfo();
}

export type ImportResult = { ok: true; count: number; errors: [] } | { ok: false; count: number; errors: string[] };

/** Validates and installs question bank JSON text (exported by the teacher platform). */
export function importQuestionText(text: string, storage: StorageLike | null = browserStorage()): ImportResult {
  const result = parseQuestionBank(text);
  if (!result.ok) return { ok: false, count: getQuestions().length, errors: result.errors };
  setActiveQuestions(result.bank.questions, 'imported file');
  if (storage) {
    try {
      storage.setItem(QUESTION_BANK_KEY, serializeQuestionBank(result.bank));
    } catch (error) {
      console.warn('The imported questions could not be saved.', error);
    }
  }
  return { ok: true, count: result.bank.questions.length, errors: [] };
}

/** Goes back to the built-in bank and forgets the imported file. */
export function useBuiltInBank(storage: StorageLike | null = browserStorage()): BankInfo {
  resetActiveQuestions();
  try {
    storage?.removeItem(QUESTION_BANK_KEY);
  } catch (error) {
    console.warn('The imported question file could not be deleted.', error);
  }
  return bankInfo();
}
