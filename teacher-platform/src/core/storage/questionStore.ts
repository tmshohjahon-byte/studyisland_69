import { seedBank } from '@/core/questions/baseline';
import {
  parseQuestionBank,
  serializeQuestionBank,
  type QuestionBank,
} from '@/core/questions/schema';
import { browserStorage, type StorageLike } from '@/core/storage/browserStorage';

/** Local-first storage adapter. The browser keeps the bank; a server can replace this later. */

export { browserStorage, type StorageLike } from '@/core/storage/browserStorage';

export const TEACHER_STORAGE_KEY = 'study-island-teacher-questions-v1';

export interface LoadedBank {
  bank: QuestionBank;
  source: 'saved' | 'seed';
  notice?: string;
}

/** Loads the saved question bank. The starter bank is used when nothing is saved or the data is bad. */
export function loadBank(storage: StorageLike | null = browserStorage()): LoadedBank {
  const seed = seedBank();
  if (!storage) return { bank: seed, source: 'seed' };
  let raw: string | null = null;
  try {
    raw = storage.getItem(TEACHER_STORAGE_KEY);
  } catch (error) {
    console.warn('The saved question bank could not be read.', error);
    return { bank: seed, source: 'seed', notice: 'The saved question bank could not be read. The starter bank is loaded.' };
  }
  if (!raw) return { bank: seed, source: 'seed' };
  const result = parseQuestionBank(raw);
  if (result.ok) return { bank: result.bank, source: 'saved' };
  try {
    storage.removeItem(TEACHER_STORAGE_KEY);
  } catch (error) {
    console.warn('The broken question bank could not be deleted.', error);
  }
  console.warn('The saved question bank is not valid. The starter bank is loaded.', result.errors.slice(0, 3));
  return {
    bank: seed,
    source: 'seed',
    notice: 'The saved question bank was not valid. The starter bank is loaded instead.',
  };
}

/** Saves the whole bank in the canonical format. Returns false when storage fails. */
export function saveBank(bank: QuestionBank, storage: StorageLike | null = browserStorage()): boolean {
  if (!storage) return false;
  try {
    storage.setItem(TEACHER_STORAGE_KEY, serializeQuestionBank(bank));
    return true;
  } catch (error) {
    console.warn('The question bank could not be saved.', error);
    return false;
  }
}

/** Replaces the saved bank with a fresh copy of the starter bank. */
export function resetBank(storage: StorageLike | null = browserStorage()): QuestionBank {
  const seed = seedBank();
  saveBank(seed, storage);
  return seed;
}
