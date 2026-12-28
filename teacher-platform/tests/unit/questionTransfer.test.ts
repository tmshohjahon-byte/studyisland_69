import { describe, expect, it } from 'vitest';
import { seedBank } from '@/core/questions/baseline';
import {
  QUESTION_BANK_SCHEMA,
  serializeQuestionBank,
  type Question,
  type QuestionBank,
} from '@/core/questions/schema';
import {
  applyQuestionImport,
  prepareQuestionImport,
  type PreparedQuestionImport,
} from '@/core/questions/transfer';

function fileText(questions: unknown[]): string {
  return JSON.stringify({ schema: QUESTION_BANK_SCHEMA, version: 1, questions }, null, 2);
}

function preparedFrom(text: string, bank: QuestionBank = seedBank()): PreparedQuestionImport {
  const result = prepareQuestionImport(text, bank);
  if (!result.ok) throw new Error(result.errors.join(' '));
  return result.prepared;
}

const newQuestion: Question = {
  id: 'math-501',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'easy',
  text: 'What is 3 + 4?',
  choices: ['6', '7', '8', '9'],
  answer: 1,
  why: '3 + 4 = 7.',
};

const changedExisting: Question = {
  id: 'math-01',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'hard',
  text: 'Overwritten text?',
  choices: ['a', 'b'],
  answer: 0,
  why: 'Changed explanation.',
};

const invalidQuestion = {
  id: 'bad-1',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'easy',
  text: 'Broken?',
  choices: ['a', 'b'],
  answer: 9,
  why: '',
};

describe('preparing a question import', () => {
  it('accepts a valid file and reports all valid questions as new', () => {
    const prepared = preparedFrom(fileText([newQuestion]));
    expect(prepared.questions).toEqual([newQuestion]);
    expect(prepared.newQuestions).toEqual([newQuestion]);
    expect(prepared.skipped).toEqual([]);
    expect(prepared.errors).toEqual([]);
    expect(prepared.errorCount).toBe(0);
    expect(prepared.summary).toEqual({ importedCount: 1, skippedCount: 0, errorCount: 0 });
  });

  it('skips ids already in the bank and does not overwrite saved questions', () => {
    const bank = seedBank();
    const oldMathOne = bank.questions.find((question) => question.id === 'math-01');
    const prepared = preparedFrom(fileText([changedExisting, newQuestion]), bank);

    expect(prepared.newQuestions).toEqual([newQuestion]);
    expect(prepared.questions.map((question) => question.id)).toEqual(['math-01', 'math-501']);
    expect(prepared.skipped).toHaveLength(1);
    expect(prepared.skipped[0]).toMatchObject({ id: 'math-01', scope: 'bank' });
    expect(prepared.skipped[0]?.reason).toContain('already in the Question Bank');
    expect(prepared.summary).toEqual({ importedCount: 1, skippedCount: 1, errorCount: 0 });

    const applied = applyQuestionImport(bank, prepared, 'merge');
    expect(applied.ok).toBe(true);
    if (!applied.ok) return;
    expect(applied.bank.questions).toHaveLength(58);
    expect(applied.bank.questions.find((question) => question.id === 'math-01')).toEqual(oldMathOne);
    expect(applied.bank.questions.find((question) => question.id === 'math-501')).toEqual(newQuestion);
    expect(applied.summary).toEqual({ importedCount: 1, skippedCount: 1, errorCount: 0 });
  });

  it('skips repeated ids inside one file and keeps the first valid record', () => {
    const secondCopy = { ...newQuestion, text: 'Second copy with the same id.' };
    const prepared = preparedFrom(fileText([newQuestion, secondCopy]));
    expect(prepared.questions).toEqual([newQuestion]);
    expect(prepared.newQuestions).toEqual([newQuestion]);
    expect(prepared.skipped).toHaveLength(1);
    expect(prepared.skipped[0]).toMatchObject({ id: 'math-501', scope: 'file' });
    expect(prepared.skipped[0]?.reason).toContain('more than once in the file');
    expect(prepared.summary).toEqual({ importedCount: 1, skippedCount: 1, errorCount: 0 });
  });

  it('reports invalid records with question numbers and keeps valid records importable', () => {
    const prepared = preparedFrom(fileText([newQuestion, invalidQuestion]));
    expect(prepared.questions).toEqual([newQuestion]);
    expect(prepared.newQuestions).toEqual([newQuestion]);
    expect(prepared.errorCount).toBe(1);
    expect(prepared.errors.join('\n')).toContain('Question 2: Choose the correct answer.');
    expect(prepared.summary).toEqual({ importedCount: 1, skippedCount: 0, errorCount: 1 });

    const bank = seedBank();
    const merged = applyQuestionImport(bank, prepared, 'merge');
    expect(merged.ok).toBe(true);
    if (!merged.ok) return;
    expect(merged.bank.questions).toHaveLength(58);
    expect(merged.bank.questions.some((question) => question.id === 'bad-1')).toBe(false);
    expect(merged.bank.questions.slice(0, 57)).toEqual(bank.questions);
    expect(merged.summary).toEqual({ importedCount: 1, skippedCount: 0, errorCount: 1 });
  });

  it('refuses a whole-bank replace while the file has invalid records', () => {
    const bank = seedBank();
    const prepared = preparedFrom(fileText([newQuestion, invalidQuestion]), bank);
    const applied = applyQuestionImport(bank, prepared, 'replace');
    expect(applied.ok).toBe(false);
    if (applied.ok) return;
    expect(applied.errors[0]).toContain('Fix the invalid questions');
  });

  it('rejects malformed JSON and files with a wrong shape without changing anything', () => {
    const bank = seedBank();
    const snapshot = JSON.parse(JSON.stringify(bank)) as QuestionBank;

    const badJson = prepareQuestionImport('{not json', bank);
    expect(badJson.ok).toBe(false);
    if (!badJson.ok) expect(badJson.errors[0]).toContain('not valid JSON');

    const notObject = prepareQuestionImport('[]', bank);
    expect(notObject.ok).toBe(false);
    if (!notObject.ok) expect(notObject.errors[0]).toContain('not a question bank object');

    const badSchema = prepareQuestionImport(JSON.stringify({ schema: 'other', version: 1, questions: [newQuestion] }), bank);
    expect(badSchema.ok).toBe(false);
    if (!badSchema.ok) expect(badSchema.errors.join(' ')).toContain('"schema" field');

    const badVersion = prepareQuestionImport(JSON.stringify({ schema: QUESTION_BANK_SCHEMA, version: 'one', questions: [newQuestion] }), bank);
    expect(badVersion.ok).toBe(false);
    if (!badVersion.ok) expect(badVersion.errors.join(' ')).toContain('"version" field');

    const badList = prepareQuestionImport(JSON.stringify({ schema: QUESTION_BANK_SCHEMA, version: 1, questions: {} }), bank);
    expect(badList.ok).toBe(false);
    if (!badList.ok) expect(badList.errors.join(' ')).toContain('"questions" field');

    const empty = prepareQuestionImport(JSON.stringify({ schema: QUESTION_BANK_SCHEMA, version: 1, questions: [] }), bank);
    expect(empty.ok).toBe(false);
    if (!empty.ok) expect(empty.errors[0]).toContain('empty');

    expect(bank).toEqual(snapshot);
  });
});

describe('applying a question import', () => {
  it('merge keeps the saved questions and adds only new ids', () => {
    const bank = seedBank();
    const prepared = preparedFrom(fileText([changedExisting, newQuestion, { ...newQuestion }]), bank);
    const applied = applyQuestionImport(bank, prepared, 'merge');
    expect(applied.ok).toBe(true);
    if (!applied.ok) return;

    expect(applied.bank.questions).toHaveLength(58);
    expect(applied.bank.questions.slice(0, 57)).toEqual(bank.questions);
    expect(applied.bank.questions[57]).toEqual(newQuestion);
    expect(applied.bank.schema).toBe(QUESTION_BANK_SCHEMA);
    expect(applied.bank.version).toBe(1);
    expect(applied.bank.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(applied.summary).toEqual({ importedCount: 1, skippedCount: 2, errorCount: 0 });
    expect(bank.questions).toHaveLength(57);
  });

  it('replace swaps the whole bank and preserves the question ids from the file', () => {
    const prepared = preparedFrom(fileText([newQuestion, { ...newQuestion }]));
    const applied = applyQuestionImport(seedBank(), prepared, 'replace');
    expect(applied.ok).toBe(true);
    if (!applied.ok) return;

    expect(applied.bank.questions).toEqual([newQuestion]);
    expect(applied.bank.questions[0]?.id).toBe('math-501');
    expect(applied.summary).toEqual({ importedCount: 1, skippedCount: 1, errorCount: 0 });
  });

  it('round-trips an exported bank through the import preparation in the same format', () => {
    const bank = seedBank();
    const text = serializeQuestionBank(bank);
    const raw = JSON.parse(text) as Record<string, unknown>;
    expect(raw.schema).toBe('study-island-questions');
    expect(raw.version).toBe(1);
    expect(raw.questions).toHaveLength(57);

    const prepared = preparedFrom(text, seedBank());
    expect(prepared.questions).toEqual(bank.questions);
    expect(prepared.skipped).toHaveLength(57);
    expect(prepared.summary).toEqual({ importedCount: 0, skippedCount: 57, errorCount: 0 });

    const replaced = applyQuestionImport(seedBank(), prepared, 'replace');
    expect(replaced.ok).toBe(true);
    if (replaced.ok) expect(replaced.bank.questions).toEqual(bank.questions);
  });
});
