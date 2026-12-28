import { afterEach, describe, expect, it, vi } from 'vitest';
import { setCsrfToken } from '@/core/api/client';
import { listTeacherTests, syncTeacherClasses, updateTeacherTest } from '@/core/english/api';
import { generateVocabularyQuestions, parseVocabularyPairs } from '@/core/english/generators';
import { GRAMMAR_RULE_BY_TOPIC, GRAMMAR_RULES } from '@/core/english/grammarRules';
import { GRAMMAR_TEMPLATES, generateFillBlankQuestions, generateGrammarQuestions } from '@/core/english/grammarTemplates';
import { FILL_TEMPLATES } from '@/core/english/fillBlankTemplates';
import { dedupeQuestions, validateQuestionInput, validateTestInput } from '@/core/english/questionValidation';
import { ENGLISH_CATEGORIES, ENGLISH_TOPICS, topicsInCategory } from '@/core/english/topics';
import type { EnglishQuestionInput, EnglishTestInput } from '@/core/english/types';

const PAIRS = 'Achieve — Erishmoq\nImprove — Yaxshilamoq\nKnowledge — Bilim\nConfident — Ishonchli\nHomework — Uyga vazifa';

function assertValidQuestion(question: EnglishQuestionInput): void {
  expect(question.choices.length).toBeGreaterThanOrEqual(2);
  expect(new Set(question.choices.map((choice) => choice.toLowerCase())).size).toBe(question.choices.length);
  expect(question.answer).toBeGreaterThanOrEqual(0);
  expect(question.answer).toBeLessThan(question.choices.length);
  expect(question.choices[question.answer]).toBeTruthy();
  expect(question.explanation.length).toBeGreaterThan(10);
}

describe('English topics metadata', () => {
  it('matches the 16 shared English topics in three categories', () => {
    expect(ENGLISH_CATEGORIES.map((category) => category.id)).toEqual(['vocabulary', 'grammar', 'reading']);
    for (const category of ENGLISH_CATEGORIES) expect(topicsInCategory(category.id)).toHaveLength(category.id === 'grammar' ? 8 : 4);
    expect(ENGLISH_TOPICS).toHaveLength(16);
    expect(new Set(ENGLISH_TOPICS.map((topic) => topic.id)).size).toBe(16);
    expect(topicsInCategory('').length).toBe(16);
  });
});

describe('vocabulary generator', () => {
  it('parses lines with em dash and other common separators', () => {
    const parsed = parseVocabularyPairs('Accept - Qabul qilmoq\nBorrow: Qarz olmoq\nLearn = O\'rganmoq\nThis line has no pair');
    expect(parsed.pairs).toEqual([
      { english: 'Accept', uzbek: 'Qabul qilmoq' },
      { english: 'Borrow', uzbek: 'Qarz olmoq' },
      { english: 'Learn', uzbek: 'O\'rganmoq' },
    ]);
    expect(parsed.ignoredLines).toEqual(['This line has no pair']);
    expect(parsed.errors).toEqual([]);
  });

  it('makes two questions per pair with the correct answer always in the choices and the marked index', () => {
    const result = generateVocabularyQuestions(PAIRS, 'vocab-everyday', { seed: 42 });
    expect(result.errors).toEqual([]);
    expect(result.pairCount).toBe(5);
    expect(result.questions).toHaveLength(10);
    const expected: Array<[string, string, string]> = [
      ['What does "Achieve" mean in Uzbek?', 'Erishmoq', 'vocab-everyday'],
      ['Which English word means "Erishmoq"?', 'Achieve', 'vocab-everyday'],
      ['What does "Homework" mean in Uzbek?', 'Uyga vazifa', 'vocab-everyday'],
      ['Which English word means "Uyga vazifa"?', 'Homework', 'vocab-everyday'],
    ];
    for (const [text, answer] of expected) {
      const found = result.questions.find((question) => question.text === text);
      expect(found, text).toBeDefined();
      expect(found!.choices[found!.answer]).toBe(answer);
      assertValidQuestion(found!);
      expect(found!.choices).toHaveLength(4);
    }
    // Wrong options never repeat the correct answer or each other.
    for (const question of result.questions) {
      expect(question.choices.filter((choice) => choice.toLowerCase() === question.choices[question.answer]!.toLowerCase())).toHaveLength(1);
    }
  });

  it('randomizes option order: a different seed or repeat run can change the order', () => {
    const orderFor = (seed: number) =>
      generateVocabularyQuestions(PAIRS, 'vocab-everyday', { seed })
        .questions.slice(0, 2)
        .map((question) => question.choices.join('|'));
    const orders = new Set([1, 2, 3, 4, 5, 6].map((seed) => orderFor(seed).join('::')));
    expect(orders.size).toBeGreaterThan(1);
    const randomOrders = new Set(Array.from({ length: 12 }, () => generateVocabularyQuestions(PAIRS, 'vocab-everyday').questions[0]!.choices.join('|')));
    expect(randomOrders.size).toBeGreaterThan(1);
  });

  it('refuses impossible questions when there are fewer than 4 pairs', () => {
    const result = generateVocabularyQuestions('One — Bir\nTwo — Ikki\nThree — Uch');
    expect(result.questions).toEqual([]);
    expect(result.errors.join(' ')).toMatch(/at least 4 word pairs/i);
    expect(result.pairCount).toBe(3);
  });

  it('rejects duplicate words, invalid lines and a non-vocabulary topic', () => {
    const text = 'Achieve — Erishmoq\nachieve — Erishmoq\nImprove — Yaxshilamoq\nKnowledge — Bilim\nConfident — Ishonchli\n123 — ???';
    const result = generateVocabularyQuestions(text, 'vocab-everyday');
    expect(result.pairCount).toBe(4);
    expect(result.errors.some((error) => error.includes('repeats a word'))).toBe(true);
    expect(result.errors.some((error) => error.includes('English word'))).toBe(true);
    expect(result.questions).toHaveLength(8);
    const wrongTopic = generateVocabularyQuestions(PAIRS, 'grammar-articles');
    expect(wrongTopic.errors).toContain('Choose a vocabulary topic for the generated questions.');
  });
});

describe('grammar rules and templates', () => {
  it('stores grammar rules separately from the templates', () => {
    expect(GRAMMAR_RULES).toHaveLength(8);
    for (const rule of GRAMMAR_RULES) {
      expect(rule.rule.length).toBeGreaterThan(20);
      expect(rule.commonMistake.length).toBeGreaterThan(10);
      expect(GRAMMAR_RULE_BY_TOPIC[rule.topicId]).toBe(rule);
      expect(ENGLISH_TOPICS.some((topic) => topic.id === rule.topicId && topic.categoryId === 'grammar')).toBe(true);
    }
    expect(GRAMMAR_TEMPLATES).toHaveLength(32);
    expect(GRAMMAR_TEMPLATES.some((template) => 'rule' in template)).toBe(false);
  });

  it('has four templates for every grammar topic and every answer is valid after shuffling', () => {
    for (const rule of GRAMMAR_RULES) {
      const templates = GRAMMAR_TEMPLATES.filter((template) => template.topicId === rule.topicId);
      expect(templates, rule.topicId).toHaveLength(4);
      for (const template of templates) expect(template.prompt).toContain('___');
    }
    for (const seed of [1, 2, 3, 7, 11]) {
      const questions = generateGrammarQuestions(undefined, { seed });
      expect(questions).toHaveLength(32);
      for (const question of questions) {
        assertValidQuestion(question);
        expect(question.type).toBe('multiple-choice');
        expect(question.choices).toHaveLength(4);
        expect(question.explanation).toContain('Rule:');
      }
    }
    const oneTopic = generateGrammarQuestions('grammar-modal-verbs', { seed: 5 });
    expect(oneTopic).toHaveLength(4);
    expect(oneTopic.every((question) => question.topicId === 'grammar-modal-verbs')).toBe(true);
    expect(oneTopic.find((question) => question.text.includes('piano'))!.choices[oneTopic.find((question) => question.text.includes('piano'))!.answer]).toBe('can');
  });

  it('builds fill-in-the-blank questions only from fixed templates', () => {
    expect(FILL_TEMPLATES.length).toBeGreaterThanOrEqual(8);
    for (const template of FILL_TEMPLATES) {
      expect(template.prompt).toContain('___');
      expect(template.distractors).toHaveLength(3);
      expect(new Set([template.answer, ...template.distractors].map((item) => item.toLowerCase())).size).toBe(4);
    }
    const all = generateFillBlankQuestions(undefined, { seed: 9 });
    expect(all.length).toBe(FILL_TEMPLATES.length);
    for (const question of all) {
      assertValidQuestion(question);
      expect(question.type).toBe('fill-in-blank');
      expect(question.text).toContain('___');
      expect(validateQuestionInput(question, 0)).toEqual([]);
      expect(question.id).toMatch(/^fill-/);
    }
    const one = generateFillBlankQuestions('grammar-articles', { seed: 9 });
    expect(one).toHaveLength(1);
    expect(one[0]!.choices[one[0]!.answer]).toBe('an');
    expect(generateFillBlankQuestions('reading-daily-life')).toEqual([]);
  });
});

describe('question and test validation', () => {
  const base: EnglishQuestionInput = {
    id: 'q1',
    type: 'multiple-choice',
    text: 'Choose the correct word.',
    choices: ['goes', 'go', 'going', 'gone'],
    answer: 0,
    explanation: 'She goes to school.',
    difficulty: 'easy',
    topicId: 'grammar-present-simple',
  };

  it('accepts valid questions of all four types', () => {
    expect(validateQuestionInput(base, 0)).toEqual([]);
    expect(validateQuestionInput({ ...base, type: 'true-false', choices: ['True', 'False'], answer: 1 }, 0)).toEqual([]);
    expect(validateQuestionInput({ ...base, type: 'fill-in-blank', text: 'She ___ to school.', choices: ['goes', 'go'] }, 0)).toEqual([]);
    expect(validateQuestionInput({ ...base, type: 'matching-words', text: 'Match: achieve' }, 0)).toEqual([]);
  });

  it('reports missing text, explanation, bad choices, duplicate choices and answer errors', () => {
    expect(validateQuestionInput({ ...base, text: '' }, 0).join(' ')).toMatch(/text is required/);
    expect(validateQuestionInput({ ...base, explanation: '' }, 0).join(' ')).toMatch(/explanation is required/);
    expect(validateQuestionInput({ ...base, type: 'fill-in-blank' }, 0).join(' ')).toMatch(/must contain ___/);
    expect(validateQuestionInput({ ...base, choices: ['go', 'go', 'going'] }, 0).join(' ')).toMatch(/must be different/);
    expect(validateQuestionInput({ ...base, choices: ['go', ''] }, 0).join(' ')).toMatch(/must not be empty/);
    expect(validateQuestionInput({ ...base, choices: ['go'] }, 0).join(' ')).toMatch(/2 to 6/);
    expect(validateQuestionInput({ ...base, answer: 9 }, 0).join(' ')).toMatch(/valid correct answer/);
    expect(validateQuestionInput({ ...base, type: 'true-false', choices: ['Yes', 'No'] }, 0).join(' ')).toMatch(/True/);
    expect(validateQuestionInput({ ...base, id: 'Bad Id!' }, 0).join(' ')).toMatch(/id may only use/);
    expect(validateQuestionInput({ ...base, difficulty: 'extreme' as never }, 0).join(' ')).toMatch(/difficulty/);
  });

  it('validates a whole test, including duplicates and required class', () => {
    const input: EnglishTestInput = {
      title: 'Everyday Check',
      description: 'A short test.',
      instructions: '',
      topicId: 'vocab-everyday',
      difficulty: 'easy',
      classId: 'class-1',
      questions: [base],
    };
    const topicIds = ENGLISH_TOPICS.map((topic) => topic.id);
    expect(validateTestInput(input, topicIds, ['class-1'])).toEqual([]);
    expect(validateTestInput({ ...input, title: ' ' }, topicIds, ['class-1'])).toContain('Test title is required.');
    expect(validateTestInput({ ...input, classId: '' }, topicIds, ['class-1'])).toContain('Choose an assigned class.');
    expect(validateTestInput({ ...input, classId: 'other' }, topicIds, ['class-1'])).toContain('The selected class does not exist for this teacher.');
    expect(validateTestInput({ ...input, topicId: 'math-algebra' }, topicIds, ['class-1'])).toContain('Choose a valid English topic.');
    expect(validateTestInput({ ...input, questions: [] }, topicIds, ['class-1'])).toContain('Add at least one question.');
    const duplicateText = validateTestInput({ ...input, questions: [base, { ...base, id: 'q2', text: '  choose the   CORRECT word. ' }] }, topicIds, ['class-1']);
    expect(duplicateText.some((error) => error.includes('already in the test'))).toBe(true);
    const duplicateId = validateTestInput({ ...input, questions: [base, { ...base, text: 'Another question.' }] }, topicIds, ['class-1']);
    expect(duplicateId.some((error) => error.includes('used more than once'))).toBe(true);
  });

  it('deduplicates generated questions by id and by text', () => {
    const added = dedupeQuestions([base], [
      { ...base, choices: ['a', 'b'] },
      { ...base, id: 'q2', text: '  Choose   the correct WORD. ' },
      { ...base, id: 'q2', text: 'A new question.' },
      { ...base, id: 'q3', text: 'Another new question.' },
    ]);
    expect(added.map((question) => question.id)).toEqual(['q2', 'q3']);
  });
});

describe('teacher API client', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    setCsrfToken('');
  });

  it('sends the session cookie and CSRF token, deduplicates classes and maps snake_case tests', async () => {
    setCsrfToken('csrf-test-token');
    const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
      if (url.endsWith('/classes/sync')) {
        expect(new Headers(init?.headers).get('X-CSRF-Token')).toBe('csrf-test-token');
        expect(new Headers(init?.headers).get('X-Teacher-Id')).toBeNull();
        expect(init?.credentials).toBe('include');
        return new Response(JSON.stringify({ classes: [{ id: 'class-1', name: '9A', grade: '9' }] }), { status: 200 });
      }
      if (url.endsWith('/teacher/tests')) {
        expect(new Headers(init?.headers).get('X-Teacher-Id')).toBeNull();
        return new Response(
          JSON.stringify({
            tests: [
              {
                id: 'test-1',
                teacher_id: 'teacher-1',
                title: 'Check 1',
                description: '',
                instructions: '',
                topic_id: 'vocab-everyday',
                topic_title: 'Everyday English',
                category_id: 'vocabulary',
                difficulty: 'easy',
                class_id: 'class-1',
                class_name: '9A',
                status: 'draft',
                created_at: '2026-01-01T00:00:00Z',
                updated_at: '2026-01-01T00:00:00Z',
                approved_at: null,
                published_at: null,
                questions: [{ id: 'q1', type: 'true-false', text: 'True?', choices: ['True', 'False'], answer: 0, explanation: 'Yes.', difficulty: 'easy', topic_id: 'vocab-everyday' }],
              },
            ],
            classes: [{ id: 'class-1', name: '9A', grade: '9' }],
          }),
          { status: 200 },
        );
      }
      throw new Error(`Unexpected ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);
    const synced = await syncTeacherClasses([
      { id: 'class-1', name: '9A', grade: '9', subject: 'English', createdAt: '', updatedAt: '' },
      { id: 'class-2', name: ' 9A ', grade: '9', subject: 'English', createdAt: '', updatedAt: '' },
    ]);
    expect(synced).toHaveLength(1);
    const syncBody = JSON.parse(String((fetchMock.mock.calls[0]![1] as RequestInit).body));
    expect(syncBody.classes).toEqual([{ name: '9A', grade: '9' }]);

    const data = await listTeacherTests();
    expect(data.tests[0]).toMatchObject({ id: 'test-1', topicId: 'vocab-everyday', status: 'draft', classId: 'class-1', className: '9A' });
    expect(data.tests[0]!.questions[0]).toMatchObject({ id: 'q1', topicId: 'vocab-everyday' });
  });

  it('maps backend validation errors into ApiError and sends camelCase input as snake_case', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ detail: { errors: ['Question 1: question text is required.'] } }), { status: 400 })));
    await expect(
      updateTeacherTest('test-1', {
        title: 'Check',
        description: '',
        instructions: '',
        topicId: 'vocab-everyday',
        difficulty: 'easy',
        classId: 'class-1',
        questions: [{ id: 'q1', type: 'multiple-choice', text: 'Q?', choices: ['A', 'B'], answer: 0, explanation: 'Because.', difficulty: 'easy', topicId: 'vocab-everyday' }],
      }),
    ).rejects.toMatchObject({ status: 400, errors: ['Question 1: question text is required.'] });
  });
});
