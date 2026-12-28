import { describe, expect, it, vi } from 'vitest';
import { addQuestion, bankStats, deleteQuestion, nextQuestionId, updateQuestion } from '@/core/questions/actions';
import { BASELINE_QUESTIONS, seedBank } from '@/core/questions/baseline';
import { DEFAULT_FILTERS, filterQuestions, hasActiveFilters } from '@/core/questions/filter';
import {
  QUESTION_BANK_SCHEMA,
  emptyQuestionDraft,
  parseQuestionBank,
  serializeQuestionBank,
  validateQuestion,
  validateQuestionBank,
  type Question,
  type QuestionBank,
} from '@/core/questions/schema';
import {
  TEACHER_STORAGE_KEY,
  loadBank,
  resetBank,
  saveBank,
  type StorageLike,
} from '@/core/storage/questionStore';

class MemoryStorage implements StorageLike {
  readonly data = new Map<string, string>();
  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
}

function freshStorage(): MemoryStorage {
  return new MemoryStorage();
}

function bankWith(questions: Question[]): QuestionBank {
  return { schema: QUESTION_BANK_SCHEMA, version: 1, updatedAt: '2026-12-26', questions };
}

const sample: Question = {
  id: 'math-90',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'medium',
  text: 'What is 9 + 6?',
  choices: ['14', '15', '16', '17'],
  answer: 1,
  why: '9 + 6 = 15.',
  source: 'Unit test',
};

describe('shared starter bank', () => {
  it('seeds 57 questions from shared/questions.json with unique ids', () => {
    expect(BASELINE_QUESTIONS).toHaveLength(57);
    const ids = new Set(BASELINE_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(57);
    for (const question of BASELINE_QUESTIONS) {
      expect(question.choices).toHaveLength(4);
      expect(question.answer).toBeGreaterThanOrEqual(0);
      expect(question.answer).toBeLessThan(4);
      expect(['easy', 'medium', 'hard']).toContain(question.difficulty);
    }
  });

  it('seedBank returns a fresh copy that can be edited safely', () => {
    const a = seedBank();
    const b = seedBank();
    expect(a.questions).toHaveLength(57);
    a.questions[0]!.choices.push('extra');
    a.questions.pop();
    expect(b.questions).toHaveLength(57);
    expect(b.questions[0]!.choices).toHaveLength(4);
  });
});

describe('question validation', () => {
  it('accepts a complete multiple choice question', () => {
    const result = validateQuestion(sample);
    expect(result.errors).toEqual([]);
    expect(result.question).toEqual(sample);
  });

  it('reports each missing or wrong field', () => {
    expect(validateQuestion({}).errors.join(' ')).toContain('Id is missing');
    expect(validateQuestion({ ...sample, id: 'bad id!' }).errors.join(' ')).toContain('may only use letters');
    expect(validateQuestion({ ...sample, topic: '' }).errors.join(' ')).toContain('Topic is missing');
    expect(validateQuestion({ ...sample, text: '   ' }).errors.join(' ')).toContain('Question text is missing');
    expect(validateQuestion({ ...sample, answer: 4 }).errors.join(' ')).toContain('Choose the correct answer');
    expect(validateQuestion({ ...sample, choices: ['a', 'a', 'b'] }).errors.join(' ')).toContain('must be different');
    expect(validateQuestion({ ...sample, choices: ['a', ''] }).errors.join(' ')).toContain('must not be empty');
    expect(validateQuestion({ ...sample, choices: ['one'] }).errors.join(' ')).toContain('2 to 6 answer choices');
    expect(validateQuestion({ ...sample, type: 'short-answer' }).errors.join(' ')).toContain('not supported');
    expect(validateQuestion({ ...sample, difficulty: 'extreme' }).errors.join(' ')).toContain('Difficulty');
  });

  it('accepts true / false with choices True and False only', () => {
    expect(validateQuestion({ ...sample, type: 'true-false', choices: ['True', 'False'], answer: 1 }).errors).toEqual([]);
    const bad = validateQuestion({ ...sample, type: 'true-false', choices: ['Yes', 'No'], answer: 0 });
    expect(bad.errors.join(' ')).toContain('True / false questions need');
  });

  it('allows an empty explanation but trims and keeps source optional', () => {
    const result = validateQuestion({ ...sample, why: '  ', source: '  ' });
    expect(result.errors).toEqual([]);
    expect(result.question?.why).toBe('');
    expect(result.question?.source).toBeUndefined();
  });

  it('validates a whole bank and reports question numbers', () => {
    const ok = validateQuestionBank(JSON.parse(serializeQuestionBank(bankWith([sample, { ...sample, id: 'math-91' }]))));
    expect(ok.ok).toBe(true);

    expect(validateQuestionBank(null).ok).toBe(false);
    expect(validateQuestionBank({ schema: 'other', version: 1, questions: [sample] }).ok).toBe(false);
    expect(validateQuestionBank({ schema: QUESTION_BANK_SCHEMA, version: 1, questions: [] }).ok).toBe(false);

    const problems = validateQuestionBank({
      schema: QUESTION_BANK_SCHEMA,
      version: 1,
      questions: [sample, { ...sample, answer: 9 }, { ...sample }],
    });
    expect(problems.ok).toBe(false);
    if (!problems.ok) {
      const text = problems.errors.join('\n');
      expect(text).toContain('Question 2: Choose the correct answer.');
      expect(text).toContain('Question 3: id "math-90" is used more than once.');
    }
  });

  it('parses JSON text and gives readable errors for bad JSON', () => {
    const ok = parseQuestionBank(serializeQuestionBank(bankWith([sample])));
    expect(ok.ok).toBe(true);
    const bad = parseQuestionBank('{not json');
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.errors[0]).toContain('not valid JSON');
  });

  it('serializes in the canonical format with the schema and version', () => {
    const text = serializeQuestionBank(bankWith([sample]));
    const raw = JSON.parse(text) as Record<string, unknown>;
    expect(raw.schema).toBe('study-island-questions');
    expect(raw.version).toBe(1);
    expect(text.endsWith('\n')).toBe(true);
    expect(raw.questions).toEqual([sample]);
  });

  it('gives a blank draft with the main fields', () => {
    const draft = emptyQuestionDraft('science');
    expect(draft).toMatchObject({ topic: 'science', type: 'multiple-choice', difficulty: 'easy', answer: 0 });
    expect(draft.choices).toHaveLength(4);
    expect(draft.id).toBe('');
  });
});

describe('question actions', () => {
  it('makes the next free id for a topic', () => {
    const bank = seedBank();
    expect(nextQuestionId(bank, 'math')).toBe('math-13');
    expect(nextQuestionId(bank, 'science')).toBe('science-12');
    expect(nextQuestionId(bank, 'art')).toBe('art-01');
    expect(nextQuestionId(bankWith([{ ...sample, id: 'math-07' }]), 'math')).toBe('math-08');
  });

  it('adds a question with an automatic id and leaves the old bank unchanged', () => {
    // Fixed old date so the test does not depend on today's date.
    const bank = { ...seedBank(), updatedAt: '2000-01-01' };
    const input = { ...sample, id: undefined, topic: 'math', text: 'New question?' };
    const result = addQuestion(bank, input);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.question.id).toBe('math-13');
    expect(result.bank.questions).toHaveLength(58);
    expect(bank.questions).toHaveLength(57);
    expect(bank.updatedAt).toBe('2000-01-01');
    expect(result.bank.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(result.bank.updatedAt).not.toBe('2000-01-01');
  });

  it('does not add an invalid question or a duplicate id', () => {
    const bank = seedBank();
    const invalid = addQuestion(bank, { ...sample, why: '', id: 'math-50', text: '', choices: ['a'] });
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) {
      expect(invalid.errors.length).toBeGreaterThan(1);
      expect(invalid.bank).toBe(bank);
    }
    const duplicate = addQuestion(bank, { ...sample, id: 'math-01' });
    expect(duplicate.ok).toBe(false);
    if (!duplicate.ok) expect(duplicate.errors[0]).toContain('already used');
  });

  it('adds a true / false question', () => {
    const bank = seedBank();
    const result = addQuestion(bank, { ...sample, id: 'science-90', topic: 'science', type: 'true-false', choices: ['True', 'False'], answer: 0 });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.bank.questions.at(-1)).toMatchObject({ type: 'true-false', choices: ['True', 'False'] });
  });

  it('updates one question and can change its id', () => {
    const bank = seedBank();
    const result = updateQuestion(bank, 'math-01', { ...sample, id: 'math-01', text: 'Updated text', answer: 2 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.bank.questions).toHaveLength(57);
    expect(result.bank.questions.find((q) => q.id === 'math-01')?.text).toBe('Updated text');
    expect(result.bank.questions.find((q) => q.id === 'math-01')?.answer).toBe(2);

    const moved = updateQuestion(bank, 'math-01', { ...sample, id: 'math-01-new' });
    expect(moved.ok).toBe(true);
    if (moved.ok) {
      expect(moved.bank.questions.some((q) => q.id === 'math-01')).toBe(false);
      expect(moved.bank.questions.some((q) => q.id === 'math-01-new')).toBe(true);
    }
  });

  it('rejects a bad update, an unknown id and a clashing new id', () => {
    const bank = seedBank();
    const bad = updateQuestion(bank, 'math-01', { ...sample, id: 'math-01', choices: ['only one'] });
    expect(bad.ok).toBe(false);
    const missing = updateQuestion(bank, 'math-999', sample);
    expect(missing.ok).toBe(false);
    const clash = updateQuestion(bank, 'math-01', { ...sample, id: 'math-02' });
    expect(clash.ok).toBe(false);
    if (!clash.ok) expect(clash.errors[0]).toContain('already used');
  });

  it('deletes a question and ignores unknown ids', () => {
    const bank = seedBank();
    const next = deleteQuestion(bank, 'math-01');
    expect(next.questions).toHaveLength(56);
    expect(next.questions.some((q) => q.id === 'math-01')).toBe(false);
    expect(deleteQuestion(bank, 'nope')).toBe(bank);
  });
});

describe('search and filters', () => {
  const bank = seedBank();

  it('filters by topic and difficulty', () => {
    const math = filterQuestions(bank.questions, { ...DEFAULT_FILTERS, topic: 'math' });
    expect(math.length).toBe(12);
    expect(math.every((q) => q.topic === 'math')).toBe(true);
    const easyMath = filterQuestions(bank.questions, { ...DEFAULT_FILTERS, topic: 'math', difficulty: 'easy' });
    expect(easyMath.length).toBeGreaterThan(0);
    expect(easyMath.every((q) => q.topic === 'math' && q.difficulty === 'easy')).toBe(true);
  });

  it('filters by question type using the saved type field', () => {
    const questions: Question[] = [...bank.questions, { ...sample, id: 'science-92', topic: 'science', type: 'true-false', choices: ['True', 'False'], answer: 0 }];
    const multiple = filterQuestions(questions, { ...DEFAULT_FILTERS, type: 'multiple-choice' });
    const trueFalse = filterQuestions(questions, { ...DEFAULT_FILTERS, type: 'true-false' });
    expect(multiple).toHaveLength(57);
    expect(multiple.every((q) => q.type === 'multiple-choice')).toBe(true);
    expect(trueFalse.map((q) => q.id)).toEqual(['science-92']);
    expect(filterQuestions(bank.questions, { ...DEFAULT_FILTERS, type: 'true-false' })).toEqual([]);
  });

  it('searches inside answer options as well as the question text', () => {
    const questions: Question[] = [
      { ...sample, id: 'math-91', text: 'Pick a warm color', choices: ['Red', 'Green', 'Blue', 'Yellow'], answer: 3 },
      { ...sample, id: 'math-92', text: 'Pick a letter', choices: ['A', 'B'], answer: 1 },
    ];
    expect(filterQuestions(questions, { ...DEFAULT_FILTERS, search: 'yellow' }).map((q) => q.id)).toEqual(['math-91']);
    expect(filterQuestions(questions, { ...DEFAULT_FILTERS, search: '  YELLOW ' }).map((q) => q.id)).toEqual(['math-91']);
    expect(filterQuestions(questions, { ...DEFAULT_FILTERS, search: 'yellow', type: 'true-false' })).toEqual([]);
  });

  it('searches text, id, choices, explanation and source', () => {
    const byId = filterQuestions(bank.questions, { ...DEFAULT_FILTERS, search: 'science-03' });
    expect(byId.map((q) => q.id)).toEqual(['science-03']);
    const byText = filterQuestions(bank.questions, { ...DEFAULT_FILTERS, search: 'what is 7' });
    expect(byText.length).toBeGreaterThan(0);
    expect(byText.every((q) => (q.text + q.choices.join(' ') + q.why).toLowerCase().includes('what is 7'))).toBe(true);
    expect(filterQuestions(bank.questions, { ...DEFAULT_FILTERS, search: 'zzzz-no-match' })).toEqual([]);
  });

  it('filters by status: needs an explanation', () => {
    const questions = [...bank.questions, sample, { ...sample, id: 'math-91', why: '' }];
    const ready = filterQuestions(questions, { ...DEFAULT_FILTERS, status: 'ready' });
    const needs = filterQuestions(questions, { ...DEFAULT_FILTERS, status: 'needs-review' });
    expect(ready).toHaveLength(58);
    expect(needs.map((q) => q.id)).toEqual(['math-91']);
  });

  it('reports when filters are active', () => {
    expect(hasActiveFilters(DEFAULT_FILTERS)).toBe(false);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, search: ' ' })).toBe(false);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, topic: 'math' })).toBe(true);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, type: 'true-false' })).toBe(true);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, status: 'needs-review' })).toBe(true);
  });
});

describe('dashboard stats', () => {
  it('counts totals, topics, difficulty and missing explanations', () => {
    const artQuestion: Question = { ...sample, id: 'art-01', topic: 'art', difficulty: 'hard' };
    const questions = [...seedBank().questions, { ...sample, id: 'math-92', why: '' }, artQuestion];
    const stats = bankStats(bankWith(questions));
    expect(stats.total).toBe(59);
    expect(stats.ready).toBe(58);
    expect(stats.needsWork).toBe(1);
    expect(stats.byTopic.find((t) => t.id === 'math')?.count).toBe(13);
    expect(stats.byDifficulty.hard).toBeGreaterThan(0);
    expect(stats.otherTopics).toEqual([{ id: 'art', count: 1 }]);
  });
});

describe('local storage adapter', () => {
  it('seeds the starter bank when nothing is saved', () => {
    const storage = freshStorage();
    const loaded = loadBank(storage);
    expect(loaded.source).toBe('seed');
    expect(loaded.bank.questions).toHaveLength(57);
    expect(loaded.notice).toBeUndefined();
  });

  it('saves and loads the bank from local storage', () => {
    const storage = freshStorage();
    const bank = addQuestion(seedBank(), { ...sample, id: 'math-77' });
    expect(bank.ok).toBe(true);
    if (!bank.ok) return;
    expect(saveBank(bank.bank, storage)).toBe(true);
    expect(storage.getItem(TEACHER_STORAGE_KEY)).toContain('"math-77"');

    const loaded = loadBank(storage);
    expect(loaded.source).toBe('saved');
    expect(loaded.bank.questions).toHaveLength(58);
    expect(loaded.bank.questions.some((q) => q.id === 'math-77')).toBe(true);
  });

  it('falls back to the starter bank when saved data is broken or invalid', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    const broken = freshStorage();
    broken.setItem(TEACHER_STORAGE_KEY, '{broken');
    const fromBroken = loadBank(broken);
    expect(fromBroken.source).toBe('seed');
    expect(fromBroken.bank.questions).toHaveLength(57);
    expect(fromBroken.notice).toContain('starter bank');
    expect(broken.getItem(TEACHER_STORAGE_KEY)).toBeNull();

    const invalid = freshStorage();
    invalid.setItem(TEACHER_STORAGE_KEY, JSON.stringify({ schema: QUESTION_BANK_SCHEMA, version: 1, questions: [{ id: 'x', answer: 4 }] }));
    const fromInvalid = loadBank(invalid);
    expect(fromInvalid.source).toBe('seed');
    expect(fromInvalid.bank.questions).toHaveLength(57);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('keeps the storage key and loads older saved questions without newer optional fields', () => {
    expect(TEACHER_STORAGE_KEY).toBe('study-island-teacher-questions-v1');
    const storage = freshStorage();
    const legacyQuestion = {
      id: 'math-90',
      topic: 'math',
      type: 'multiple-choice',
      text: 'What is 9 + 6?',
      choices: ['14', '15', '16', '17'],
      answer: 1,
    };
    storage.setItem(
      TEACHER_STORAGE_KEY,
      JSON.stringify({ schema: QUESTION_BANK_SCHEMA, version: 1, questions: [legacyQuestion] }),
    );
    const loaded = loadBank(storage);
    expect(loaded.source).toBe('saved');
    expect(loaded.bank.questions).toHaveLength(1);
    expect(loaded.bank.questions[0]).toMatchObject({
      id: 'math-90',
      difficulty: 'medium',
      why: '',
      choices: ['14', '15', '16', '17'],
    });
    expect(loaded.bank.questions[0]?.source).toBeUndefined();
  });

  it('resetBank stores a fresh starter bank', () => {
    const storage = freshStorage();
    saveBank(bankWith([sample]), storage);
    const fresh = resetBank(storage);
    expect(fresh.questions).toHaveLength(57);
    expect(loadBank(storage).bank.questions).toHaveLength(57);
  });

  it('reports when storage is not available', () => {
    const loaded = loadBank(null);
    expect(loaded.source).toBe('seed');
    expect(saveBank(seedBank(), null)).toBe(false);
  });
});
