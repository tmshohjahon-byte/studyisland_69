import { afterEach, describe, expect, it, vi } from 'vitest';
import type { SchoolClass } from '@/core/classes/schoolClass';
import { deleteClass, updateClass } from '@/core/classes/actions';
import { deleteQuestion } from '@/core/questions/actions';
import {
  QUESTION_BANK_SCHEMA,
  type Question,
  type QuestionBank,
} from '@/core/questions/schema';
import {
  createTest,
  deleteTest,
  nextTestId,
  reconcileTestClasses,
  testsReferencingQuestion,
  updateTest,
} from '@/core/tests/actions';
import {
  DEFAULT_QUESTION_SELECTOR_FILTERS,
  QUESTION_SELECTOR_ALL_SUBJECTS,
  QUESTION_SELECTOR_ALL_TYPES,
  QUESTION_TYPE_LABEL,
  addQuestionToSelection,
  filterSelectableQuestions,
  hasActiveQuestionSelectorFilters,
  moveQuestionInSelection,
  removeQuestionFromSelection,
  resolveTestQuestions,
  type QuestionSelectorFilters,
} from '@/core/tests/testQuestions';
import {
  DEFAULT_TEST_FILTERS,
  TEST_FILTER_ALL_GRADES,
  TEST_FILTER_ALL_SUBJECTS,
  TEST_STATUS_LABEL,
  filterTests,
  hasActiveTestFilters,
  questionCountLabel,
  validateTeacherTest,
  validateTestInput,
  type TeacherTest,
  type TestInput,
} from '@/core/tests/teacherTest';
import {
  TEST_STORAGE_KEY,
  TEST_STORAGE_SCHEMA,
  TEST_STORAGE_VERSION,
  loadTests,
  parseStoredTests,
  saveTests,
  serializeTests,
} from '@/core/storage/testStorage';
import { loadClasses, saveClasses, CLASS_STORAGE_KEY } from '@/core/storage/classStorage';
import { loadStudents, saveStudents, STUDENT_STORAGE_KEY } from '@/core/storage/studentStorage';
import { TEACHER_STORAGE_KEY } from '@/core/storage/questionStore';
import type { StorageLike } from '@/core/storage/browserStorage';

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

const CREATED_AT = '2026-12-27T10:00:00.000Z';
const EDITED_AT = '2026-12-28T11:30:00.000Z';

const classes: SchoolClass[] = [
  {
    id: 'class-001',
    name: 'Grade 5 Math',
    grade: 'Grade 5',
    subject: 'math',
    description: 'Fractions and decimals.',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  {
    id: 'class-002',
    name: 'Grade 5 Science',
    grade: 'Grade 5',
    subject: 'science',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  {
    id: 'class-003',
    name: 'Grade 6 Math',
    grade: 'Grade 6',
    subject: 'math',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
];

const mathOne: Question = {
  id: 'math-01',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'easy',
  text: 'What is 7 × 8?',
  choices: ['48', '56', '64', '72'],
  answer: 1,
  why: '7 × 8 = 56.',
};

const mathTwo: Question = {
  id: 'math-02',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'medium',
  text: 'What is 25% of 80?',
  choices: ['20', '25', '30', '40'],
  answer: 0,
  why: '25% of 80 is 20.',
};

const scienceOne: Question = {
  id: 'science-01',
  topic: 'science',
  type: 'multiple-choice',
  difficulty: 'easy',
  text: 'What is the chemical formula for water?',
  choices: ['CO2', 'H2O', 'O2', 'NaCl'],
  answer: 1,
  why: 'Water is H2O.',
};

const scienceTrueFalse: Question = {
  id: 'science-02',
  topic: 'science',
  type: 'true-false',
  difficulty: 'easy',
  text: 'Water freezes at 0 °C at normal pressure.',
  choices: ['True', 'False'],
  answer: 0,
  why: 'Pure water freezes at 0 °C at normal pressure.',
};

const bank: QuestionBank = {
  schema: QUESTION_BANK_SCHEMA,
  version: 1,
  questions: [mathOne, mathTwo, scienceOne, scienceTrueFalse],
};

const validInput: TestInput = {
  title: '  Grade 5   Fractions Quiz ',
  subject: ' math ',
  grade: ' Grade 5 ',
  description: '  Covers fractions and decimals.  ',
  instructions: '  Read each question and choose one answer.  ',
  classId: 'class-001',
  timeLimitMinutes: ' 20 ',
  questionIds: ['math-01', 'math-02', 'science-01'],
};

const sampleTest: TeacherTest = {
  id: 'test-001',
  title: 'Grade 5 Fractions Quiz',
  subject: 'math',
  grade: 'Grade 5',
  description: 'Covers fractions and decimals.',
  instructions: 'Read each question and choose one answer.',
  classId: 'class-001',
  timeLimitMinutes: 20,
  questionIds: ['math-01', 'math-02', 'science-01'],
  status: 'draft',
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

const secondTest: TeacherTest = {
  id: 'test-002',
  title: 'Grade 5 Science Check',
  subject: 'science',
  grade: 'Grade 5',
  classId: null,
  timeLimitMinutes: null,
  questionIds: ['science-01'],
  status: 'draft',
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

function freshStorage(): MemoryStorage {
  return new MemoryStorage();
}

function freezeTime(iso: string): void {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(iso));
}

function makeTest(
  current: TeacherTest[] = [],
  input: TestInput = validInput,
  schoolClasses: SchoolClass[] = classes,
  questions: QuestionBank = bank,
): TeacherTest {
  const result = createTest(current, questions, schoolClasses, input);
  if (!result.ok) throw new Error(result.errors.join(' '));
  return result.teacherTest;
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('test validation and helpers', () => {
  it('accepts complete test values, trims spaces and parses the optional time limit', () => {
    const result = validateTestInput(validInput);
    expect(result.errors).toEqual([]);
    expect(result.fields).toEqual({
      title: 'Grade 5 Fractions Quiz',
      subject: 'math',
      grade: 'Grade 5',
      description: 'Covers fractions and decimals.',
      instructions: 'Read each question and choose one answer.',
      classId: 'class-001',
      timeLimitMinutes: 20,
      questionIds: ['math-01', 'math-02', 'science-01'],
    });

    const minimal = validateTestInput({
      title: 'Mini quiz',
      subject: 'math',
      grade: 'Grade 5',
      description: '   ',
      instructions: '',
      classId: null,
      timeLimitMinutes: '',
      questionIds: ['math-01'],
    });
    expect(minimal.errors).toEqual([]);
    expect(minimal.fields).toEqual({
      title: 'Mini quiz',
      subject: 'math',
      grade: 'Grade 5',
      classId: null,
      timeLimitMinutes: null,
      questionIds: ['math-01'],
    });
    expect(minimal.fields).not.toHaveProperty('description');
    expect(minimal.fields).not.toHaveProperty('instructions');

    const numericLimit = validateTestInput({ ...validInput, timeLimitMinutes: 15 });
    expect(numericLimit.errors).toEqual([]);
    expect(numericLimit.fields?.timeLimitMinutes).toBe(15);
    const clearedLimit = validateTestInput({ ...validInput, timeLimitMinutes: null });
    expect(clearedLimit.errors).toEqual([]);
    expect(clearedLimit.fields?.timeLimitMinutes).toBeNull();
  });

  it('normalizes test titles and keeps line breaks inside descriptions and instructions', () => {
    const result = validateTestInput({
      ...validInput,
      title: '  Grade   5\tFractions\nQuiz  ',
      description: '  Line one.\nLine two.  ',
      instructions: '  First step.\nSecond step.  ',
    });
    expect(result.errors).toEqual([]);
    expect(result.fields?.title).toBe('Grade 5 Fractions Quiz');
    expect(result.fields?.description).toBe('Line one.\nLine two.');
    expect(result.fields?.instructions).toBe('First step.\nSecond step.');
  });

  it('reports required fields, selected questions and an invalid time limit', () => {
    const missing = validateTestInput({
      title: '   ',
      subject: '',
      grade: '  ',
      classId: null,
      timeLimitMinutes: null,
      questionIds: [],
    });
    expect(missing.fields).toBeUndefined();
    expect(missing.errors).toEqual([
      'Test title is required.',
      'Subject is required.',
      'Grade is required.',
      'Select at least one question.',
    ]);

    for (const badLimit of ['0', '-5', '1.5', 'abc', 0, -2, 2.5]) {
      const result = validateTestInput({ ...validInput, timeLimitMinutes: badLimit });
      expect(result.fields).toBeUndefined();
      expect(result.errors).toContain('Time limit must be a whole number of minutes greater than 0.');
    }
  });

  it('rejects duplicate question ids in one test', () => {
    const result = validateTestInput({
      ...validInput,
      questionIds: ['math-01', 'math-02', 'math-01'],
    });
    expect(result.fields).toBeUndefined();
    expect(result.errors).toContain('A question can only be selected once.');
  });

  it('validates one saved test, including ids, question ids, status and dates', () => {
    expect(validateTeacherTest(sampleTest)).toEqual({ errors: [], teacherTest: sampleTest });
    expect(validateTeacherTest(secondTest)).toEqual({ errors: [], teacherTest: secondTest });
    const published = validateTeacherTest({ ...sampleTest, status: 'published' });
    expect(published.errors).toEqual([]);
    expect(published.teacherTest?.status).toBe('published');

    const bad = validateTeacherTest({
      id: 'Bad Id!',
      title: '',
      subject: '',
      grade: '',
      description: 42,
      instructions: 7,
      classId: 99,
      timeLimitMinutes: 'soon',
      questionIds: 'math-01',
      status: 'archived',
      createdAt: 'not-a-date',
      updatedAt: '',
    });
    expect(bad.teacherTest).toBeUndefined();
    const text = bad.errors.join(' ');
    expect(text).toContain('unsupported characters');
    expect(text).toContain('Test description must be text.');
    expect(text).toContain('Test instructions must be text.');
    expect(text).toContain('Test class must be a class id or null.');
    expect(text).toContain('Test questions must be a list.');
    expect(text).toContain('Test title is required.');
    expect(text).toContain('Subject is required.');
    expect(text).toContain('Grade is required.');
    expect(text).toContain('Time limit must be a whole number of minutes greater than 0.');
    expect(text).toContain('Test status must be "draft" or "published".');
    expect(text).toContain('Test creation date is not valid.');
    expect(text).toContain('Test update date is not valid.');
  });

  it('accepts a saved test whose referenced question is no longer in the bank', () => {
    const missingQuestion = { ...sampleTest, questionIds: ['math-01', 'ghost-99'] };
    const result = validateTeacherTest(missingQuestion);
    expect(result.errors).toEqual([]);
    expect(result.teacherTest?.questionIds).toEqual(['math-01', 'ghost-99']);
  });

  it('filters tests by title, subject and grade', () => {
    const tests = [sampleTest, secondTest, { ...secondTest, id: 'test-003', title: 'Grade 6 Math Quiz', subject: 'math', grade: 'Grade 6' }];
    expect(filterTests(tests, DEFAULT_TEST_FILTERS)).toEqual(tests);
    expect(filterTests(tests, { ...DEFAULT_TEST_FILTERS, search: '  fractions ' })).toEqual([sampleTest]);
    expect(filterTests(tests, { ...DEFAULT_TEST_FILTERS, search: 'check' })).toEqual([secondTest]);
    expect(filterTests(tests, { ...DEFAULT_TEST_FILTERS, subject: 'math' })).toEqual([tests[0], tests[2]]);
    expect(filterTests(tests, { ...DEFAULT_TEST_FILTERS, grade: 'Grade 6' })).toEqual([tests[2]]);
    expect(filterTests(tests, { ...DEFAULT_TEST_FILTERS, search: 'grade 6', subject: 'science' })).toEqual([]);
    expect(tests).toHaveLength(3);

    expect(hasActiveTestFilters(DEFAULT_TEST_FILTERS)).toBe(false);
    expect(hasActiveTestFilters({ ...DEFAULT_TEST_FILTERS, search: '   ' })).toBe(false);
    expect(hasActiveTestFilters({ ...DEFAULT_TEST_FILTERS, search: 'quiz' })).toBe(true);
    expect(hasActiveTestFilters({ ...DEFAULT_TEST_FILTERS, subject: TEST_FILTER_ALL_SUBJECTS })).toBe(false);
    expect(hasActiveTestFilters({ ...DEFAULT_TEST_FILTERS, subject: 'math' })).toBe(true);
    expect(hasActiveTestFilters({ ...DEFAULT_TEST_FILTERS, grade: TEST_FILTER_ALL_GRADES })).toBe(false);
    expect(hasActiveTestFilters({ ...DEFAULT_TEST_FILTERS, grade: 'Grade 5' })).toBe(true);
  });

  it('provides small label helpers for counts and status', () => {
    expect(questionCountLabel(0)).toBe('0 questions');
    expect(questionCountLabel(1)).toBe('1 question');
    expect(questionCountLabel(3)).toBe('3 questions');
    expect(TEST_STATUS_LABEL).toEqual({ draft: 'Draft', published: 'Published' });
  });
});

describe('question selection and ordering', () => {
  it('filters Question Bank questions by search, subject and type', () => {
    expect(filterSelectableQuestions(bank.questions, DEFAULT_QUESTION_SELECTOR_FILTERS)).toEqual(bank.questions);

    const search: QuestionSelectorFilters = { ...DEFAULT_QUESTION_SELECTOR_FILTERS, search: ' 7 × 8 ' };
    expect(filterSelectableQuestions(bank.questions, search)).toEqual([mathOne]);
    expect(
      filterSelectableQuestions(bank.questions, { ...DEFAULT_QUESTION_SELECTOR_FILTERS, search: 'science-02' }),
    ).toEqual([scienceTrueFalse]);
    expect(
      filterSelectableQuestions(bank.questions, { ...DEFAULT_QUESTION_SELECTOR_FILTERS, subject: 'science' }),
    ).toEqual([scienceOne, scienceTrueFalse]);
    expect(
      filterSelectableQuestions(bank.questions, {
        ...DEFAULT_QUESTION_SELECTOR_FILTERS,
        type: 'true-false',
      }),
    ).toEqual([scienceTrueFalse]);
    expect(
      filterSelectableQuestions(bank.questions, {
        ...DEFAULT_QUESTION_SELECTOR_FILTERS,
        subject: 'math',
        type: 'true-false',
      }),
    ).toEqual([]);
    expect(bank.questions).toHaveLength(4);

    expect(hasActiveQuestionSelectorFilters(DEFAULT_QUESTION_SELECTOR_FILTERS)).toBe(false);
    expect(hasActiveQuestionSelectorFilters({ ...DEFAULT_QUESTION_SELECTOR_FILTERS, search: 'water' })).toBe(true);
    expect(
      hasActiveQuestionSelectorFilters({ ...DEFAULT_QUESTION_SELECTOR_FILTERS, subject: QUESTION_SELECTOR_ALL_SUBJECTS }),
    ).toBe(false);
    expect(
      hasActiveQuestionSelectorFilters({ ...DEFAULT_QUESTION_SELECTOR_FILTERS, type: QUESTION_SELECTOR_ALL_TYPES }),
    ).toBe(false);
    expect(QUESTION_TYPE_LABEL['multiple-choice']).toBe('Multiple choice');
    expect(QUESTION_TYPE_LABEL['true-false']).toBe('True / false');
  });

  it('adds and removes selected questions without changing the original list', () => {
    const original = ['math-01'];
    const added = addQuestionToSelection(original, 'math-02');
    expect(added).toEqual(['math-01', 'math-02']);
    expect(original).toEqual(['math-01']);
    expect(added).not.toBe(original);

    const duplicate = addQuestionToSelection(added, 'math-01');
    expect(duplicate).toEqual(added);
    expect(duplicate).not.toBe(added);
    expect(new Set(duplicate).size).toBe(duplicate.length);

    const removed = removeQuestionFromSelection(added, 'math-01');
    expect(removed).toEqual(['math-02']);
    expect(added).toEqual(['math-01', 'math-02']);
    expect(removeQuestionFromSelection(added, 'missing-id')).toEqual(added);
  });

  it('moves selected questions up and down and ignores moves past the ends', () => {
    const ids = ['math-01', 'math-02', 'science-01'];
    expect(moveQuestionInSelection(ids, 'math-02', 'up')).toEqual(['math-02', 'math-01', 'science-01']);
    expect(moveQuestionInSelection(ids, 'math-02', 'down')).toEqual(['math-01', 'science-01', 'math-02']);
    expect(moveQuestionInSelection(ids, 'math-01', 'up')).toEqual(ids);
    expect(moveQuestionInSelection(ids, 'science-01', 'down')).toEqual(ids);
    expect(moveQuestionInSelection(ids, 'ghost-99', 'up')).toEqual(ids);
    expect(moveQuestionInSelection(ids, 'math-02', 'up')).not.toBe(ids);
    expect(ids).toEqual(['math-01', 'math-02', 'science-01']);
  });

  it('resolves questions in the saved order and reports missing references safely', () => {
    const resolved = resolveTestQuestions(['science-01', 'ghost-99', 'math-01'], bank.questions);
    expect(resolved.entries.map((entry) => entry.questionId)).toEqual(['science-01', 'ghost-99', 'math-01']);
    expect(resolved.entries[0]?.question).toEqual(scienceOne);
    expect(resolved.entries[1]?.question).toBeNull();
    expect(resolved.entries[2]?.question).toEqual(mathOne);
    expect(resolved.missingIds).toEqual(['ghost-99']);

    const duplicated = resolveTestQuestions(['math-01', 'math-01'], bank.questions);
    expect(duplicated.entries).toHaveLength(2);
    expect(duplicated.missingIds).toEqual([]);
    expect(resolveTestQuestions([], bank.questions)).toEqual({ entries: [], missingIds: [] });
  });
});

describe('creating tests', () => {
  it('creates a draft test with a stable id, trimmed values and ISO dates', () => {
    freezeTime(CREATED_AT);
    const current: TeacherTest[] = [];
    const result = createTest(current, bank, classes, validInput);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.teacherTest).toEqual(sampleTest);
    expect(result.teacherTest.status).toBe('draft');
    expect(result.tests).toEqual([sampleTest]);
    expect(result.tests).not.toBe(current);
    expect(current).toEqual([]);
  });

  it('allows a test without optional fields, class or time limit', () => {
    freezeTime(CREATED_AT);
    const test = makeTest([sampleTest], {
      title: '  Grade 5   Science Check ',
      subject: 'science',
      grade: 'Grade 5',
      classId: null,
      timeLimitMinutes: null,
      questionIds: ['science-01'],
    });
    expect(test).toEqual(secondTest);
    expect(test).not.toHaveProperty('description');
    expect(test).not.toHaveProperty('instructions');
  });

  it('uses the next free internal test id', () => {
    expect(nextTestId([])).toBe('test-001');
    expect(nextTestId([sampleTest])).toBe('test-002');
    expect(nextTestId([sampleTest, { ...secondTest, id: 'test-007' }])).toBe('test-008');
    expect(nextTestId([{ ...sampleTest, id: 'custom-1' }])).toBe('test-001');
  });

  it('blocks missing fields without changing the test list', () => {
    const current = [sampleTest];
    const result = createTest(current, bank, classes, {
      title: '   ',
      subject: '',
      grade: '',
      classId: null,
      timeLimitMinutes: null,
      questionIds: [],
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.tests).toBe(current);
    expect(result.errors).toEqual([
      'Test title is required.',
      'Subject is required.',
      'Grade is required.',
      'Select at least one question.',
    ]);
  });

  it('prevents duplicate questions and requires at least one question', () => {
    const current = [sampleTest];
    const duplicate = createTest(current, bank, classes, {
      ...validInput,
      questionIds: ['math-01', 'math-01'],
    });
    expect(duplicate.ok).toBe(false);
    if (!duplicate.ok) {
      expect(duplicate.errors).toEqual(['A question can only be selected once.']);
      expect(duplicate.tests).toBe(current);
    }

    const empty = createTest(current, bank, classes, { ...validInput, questionIds: [] });
    expect(empty.ok).toBe(false);
    if (!empty.ok) expect(empty.errors).toContain('Select at least one question.');
    expect(current).toHaveLength(1);
  });

  it('rejects an assigned class that does not exist or has a different grade', () => {
    const current: TeacherTest[] = [];
    const missingClass = createTest(current, bank, classes, { ...validInput, classId: 'class-404' });
    expect(missingClass.ok).toBe(false);
    if (!missingClass.ok) {
      expect(missingClass.errors).toEqual(['The selected class does not exist.']);
      expect(missingClass.tests).toBe(current);
    }

    const wrongGrade = createTest(current, bank, classes, { ...validInput, classId: 'class-003' });
    expect(wrongGrade.ok).toBe(false);
    if (!wrongGrade.ok) {
      expect(wrongGrade.errors[0]).toContain('The selected class is for Grade 6.');
      expect(wrongGrade.errors[0]).toContain('Grade 5 class');
      expect(wrongGrade.tests).toBe(current);
    }
  });

  it('rejects question ids that are not in the Question Bank', () => {
    const current = [sampleTest];
    const result = createTest(current, bank, classes, {
      ...validInput,
      questionIds: ['math-01', 'ghost-99'],
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toEqual([
      'Question "ghost-99" is not in the Question Bank. Remove it before saving.',
    ]);
    expect(result.tests).toBe(current);
  });

  it('stores question ids without copying or changing Question Bank content', () => {
    freezeTime(CREATED_AT);
    const bankSnapshot = JSON.parse(JSON.stringify(bank)) as QuestionBank;
    const first = makeTest([], validInput);
    const second = makeTest([first], {
      ...validInput,
      title: 'Grade 5 Math Retake',
      classId: 'class-001',
      questionIds: ['math-01', 'science-01'],
    });
    expect(first.questionIds).toEqual(['math-01', 'math-02', 'science-01']);
    expect(second.questionIds).toEqual(['math-01', 'science-01']);
    expect(first).not.toHaveProperty('questions');
    expect(second).not.toHaveProperty('questions');
    expect(bank).toEqual(bankSnapshot);
    expect(bank.questions).toEqual(bankSnapshot.questions);
  });
});

describe('editing tests', () => {
  it('updates fields, questions and class while keeping id, status and creation date', () => {
    const original = sampleTest;
    const current = [original, secondTest];
    freezeTime(EDITED_AT);
    const result = updateTest(current, bank, classes, original.id, {
      title: '  Grade 5   Math Review ',
      subject: 'math',
      grade: 'Grade 5',
      description: 'Updated description',
      instructions: 'Show your work.',
      classId: 'class-002',
      timeLimitMinutes: ' 30 ',
      questionIds: ['science-01', 'math-02', 'math-01'],
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.teacherTest).toEqual({
      id: 'test-001',
      title: 'Grade 5 Math Review',
      subject: 'math',
      grade: 'Grade 5',
      description: 'Updated description',
      instructions: 'Show your work.',
      classId: 'class-002',
      timeLimitMinutes: 30,
      questionIds: ['science-01', 'math-02', 'math-01'],
      status: 'draft',
      createdAt: CREATED_AT,
      updatedAt: EDITED_AT,
    });
    expect(result.tests).toEqual([result.teacherTest, secondTest]);
    expect(current[0]).toBe(original);
    expect(current).toHaveLength(2);
  });

  it('can clear optional text, class and time limit', () => {
    freezeTime(EDITED_AT);
    const result = updateTest([sampleTest], bank, classes, sampleTest.id, {
      title: sampleTest.title,
      subject: sampleTest.subject,
      grade: sampleTest.grade,
      description: '   ',
      instructions: '',
      classId: null,
      timeLimitMinutes: '',
      questionIds: ['math-01'],
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.teacherTest.title).toBe('Grade 5 Fractions Quiz');
    expect(result.teacherTest.description).toBeUndefined();
    expect(result.teacherTest.instructions).toBeUndefined();
    expect(result.teacherTest).not.toHaveProperty('description');
    expect(result.teacherTest).not.toHaveProperty('instructions');
    expect(result.teacherTest.classId).toBeNull();
    expect(result.teacherTest.timeLimitMinutes).toBeNull();
    expect(result.teacherTest.questionIds).toEqual(['math-01']);
  });

  it('rejects unknown tests, invalid fields, duplicate questions and bad references', () => {
    const current = [sampleTest];

    const missing = updateTest(current, bank, classes, 'test-404', validInput);
    expect(missing.ok).toBe(false);
    if (!missing.ok) expect(missing.errors[0]).toContain('no longer saved');

    const invalidFields = updateTest(current, bank, classes, sampleTest.id, {
      ...validInput,
      title: '',
      questionIds: [],
    });
    expect(invalidFields.ok).toBe(false);
    if (!invalidFields.ok) {
      expect(invalidFields.errors).toContain('Test title is required.');
      expect(invalidFields.errors).toContain('Select at least one question.');
      expect(invalidFields.tests).toBe(current);
    }

    const duplicateQuestion = updateTest(current, bank, classes, sampleTest.id, {
      ...validInput,
      questionIds: ['math-01', 'math-01'],
    });
    expect(duplicateQuestion.ok).toBe(false);
    if (!duplicateQuestion.ok) {
      expect(duplicateQuestion.errors).toEqual(['A question can only be selected once.']);
      expect(duplicateQuestion.tests).toBe(current);
    }

    const unknownQuestion = updateTest(current, bank, classes, sampleTest.id, {
      ...validInput,
      questionIds: ['math-01', 'ghost-99'],
    });
    expect(unknownQuestion.ok).toBe(false);
    if (!unknownQuestion.ok) {
      expect(unknownQuestion.errors[0]).toContain('"ghost-99" is not in the Question Bank');
    }

    const missingClass = updateTest(current, bank, classes, sampleTest.id, {
      ...validInput,
      classId: 'class-404',
    });
    expect(missingClass.ok).toBe(false);
    if (!missingClass.ok) expect(missingClass.errors).toEqual(['The selected class does not exist.']);

    const wrongGrade = updateTest(current, bank, classes, sampleTest.id, {
      ...validInput,
      grade: 'Grade 6',
      classId: 'class-001',
    });
    expect(wrongGrade.ok).toBe(false);
    if (!wrongGrade.ok) expect(wrongGrade.errors[0]).toContain('The selected class is for Grade 5.');

    expect(current).toEqual([sampleTest]);
    expect(sampleTest.questionIds).toEqual(['math-01', 'math-02', 'science-01']);
  });
});

describe('deleting tests and keeping class links consistent', () => {
  it('removes one test and leaves the list and other tests unchanged', () => {
    const current = [sampleTest, secondTest];
    const next = deleteTest(current, sampleTest.id);
    expect(next).toEqual([secondTest]);
    expect(current).toHaveLength(2);
    expect(deleteTest(current, 'test-404')).toBe(current);
    expect(deleteTest([], 'test-001')).toEqual([]);
  });

  it('lists tests that use a question and keeps those tests unchanged after the question is deleted', () => {
    const thirdTest: TeacherTest = {
      ...secondTest,
      id: 'test-003',
      title: 'Grade 5 Science Retake',
      questionIds: ['science-01', 'math-02'],
    };
    const tests = [sampleTest, secondTest, thirdTest];

    expect(testsReferencingQuestion(tests, 'math-01')).toEqual([sampleTest]);
    expect(testsReferencingQuestion(tests, 'science-01')).toEqual([sampleTest, secondTest, thirdTest]);
    expect(testsReferencingQuestion(tests, 'ghost-99')).toEqual([]);
    expect(testsReferencingQuestion([], 'math-01')).toEqual([]);

    const nextBank = deleteQuestion(bank, 'math-01');
    expect(nextBank.questions.some((question) => question.id === 'math-01')).toBe(false);
    expect(nextBank.questions).toHaveLength(3);
    expect(tests).toEqual([sampleTest, secondTest, thirdTest]);
    expect(sampleTest.questionIds).toEqual(['math-01', 'math-02', 'science-01']);
    expect(testsReferencingQuestion(tests, 'math-01')).toEqual([sampleTest]);

    const resolved = resolveTestQuestions(sampleTest.questionIds, nextBank.questions);
    expect(resolved.missingIds).toEqual(['math-01']);
    expect(resolved.entries[0]?.question).toBeNull();
    expect(resolved.entries[1]?.question).toEqual(mathTwo);
  });

  it('clears class links for missing classes or a different class grade', () => {
    freezeTime(EDITED_AT);
    const ghost = { ...secondTest, id: 'test-003', classId: 'class-404' };
    const wrongGradeClass = { ...secondTest, id: 'test-004', classId: 'class-003' };
    const tests = [sampleTest, ghost, wrongGradeClass];
    const result = reconcileTestClasses(tests, classes);

    expect(result.unassignedCount).toBe(2);
    expect(result.tests[0]).toBe(sampleTest);
    expect(result.tests[1]).toEqual({ ...ghost, classId: null, updatedAt: EDITED_AT });
    expect(result.tests[2]).toEqual({ ...wrongGradeClass, classId: null, updatedAt: EDITED_AT });
    expect(result.tests).not.toBe(tests);

    const cleanTests = [sampleTest, secondTest];
    const alreadyClean = reconcileTestClasses(cleanTests, classes);
    expect(alreadyClean.unassignedCount).toBe(0);
    expect(alreadyClean.tests).toEqual(cleanTests);
    expect(alreadyClean.tests).toBe(cleanTests);
  });

  it('unassigns tests when a class is deleted or its grade changes', () => {
    freezeTime(EDITED_AT);
    const tests = [sampleTest, secondTest];

    const afterGradeChange = updateClass(classes, 'class-001', {
      name: 'Grade 5 Math',
      grade: 'Grade 6',
      subject: 'math',
    });
    expect(afterGradeChange.ok).toBe(true);
    if (!afterGradeChange.ok) return;
    const reconciledAfterGrade = reconcileTestClasses(tests, afterGradeChange.classes);
    expect(reconciledAfterGrade.unassignedCount).toBe(1);
    expect(reconciledAfterGrade.tests[0]).toEqual({
      ...sampleTest,
      classId: null,
      updatedAt: EDITED_AT,
    });
    expect(reconciledAfterGrade.tests[1]).toBe(secondTest);

    const remainingClasses = deleteClass(classes, 'class-001');
    const reconciledAfterDelete = reconcileTestClasses(tests, remainingClasses);
    expect(reconciledAfterDelete.unassignedCount).toBe(1);
    expect(reconciledAfterDelete.tests[0]?.classId).toBeNull();
    expect(reconciledAfterDelete.tests[1]).toBe(secondTest);
    expect(tests[0]).toBe(sampleTest);
  });
});

describe('test storage', () => {
  it('uses the dedicated versioned test storage key and envelope', () => {
    expect(TEST_STORAGE_KEY).toBe('study-island-teacher-tests-v1');
    const storage = freshStorage();
    const tests = [sampleTest, secondTest];
    expect(saveTests(tests, storage)).toBe(true);

    const raw = JSON.parse(storage.getItem(TEST_STORAGE_KEY) ?? '{}') as Record<string, unknown>;
    expect(raw.schema).toBe(TEST_STORAGE_SCHEMA);
    expect(raw.schema).toBe('study-island-tests');
    expect(raw.version).toBe(TEST_STORAGE_VERSION);
    expect(raw.version).toBe(1);
    expect(raw.tests).toEqual(tests);

    const savedTest = (raw.tests as Array<Record<string, unknown>>)[0]!;
    expect(savedTest.questionIds).toEqual(['math-01', 'math-02', 'science-01']);
    expect(savedTest).not.toHaveProperty('questions');
    expect(savedTest).not.toHaveProperty('choices');

    const loaded = loadTests(storage);
    expect(loaded.source).toBe('saved');
    expect(loaded.notice).toBeUndefined();
    expect(loaded.tests).toEqual(tests);
  });

  it('keeps question, class, student and test storage separate', () => {
    const storage = freshStorage();
    const questionRaw = JSON.stringify({ schema: 'study-island-questions', version: 1, questions: [mathOne] });
    storage.setItem(TEACHER_STORAGE_KEY, questionRaw);
    saveClasses([classes[0]!], storage);
    const classRaw = storage.getItem(CLASS_STORAGE_KEY);
    saveStudents(
      [
        {
          id: 'student-001',
          studentNumber: 'STU-1001',
          fullName: 'Maya Patel',
          grade: 'Grade 5',
          classId: 'class-001',
          createdAt: CREATED_AT,
          updatedAt: CREATED_AT,
        },
      ],
      storage,
    );
    const studentRaw = storage.getItem(STUDENT_STORAGE_KEY);
    expect(saveTests([sampleTest, secondTest], storage)).toBe(true);

    expect(storage.getItem(TEACHER_STORAGE_KEY)).toBe(questionRaw);
    expect(storage.getItem(CLASS_STORAGE_KEY)).toBe(classRaw);
    expect(storage.getItem(STUDENT_STORAGE_KEY)).toBe(studentRaw);
    expect(storage.getItem(TEST_STORAGE_KEY)).not.toContain('What is 7 × 8?');
    expect(loadClasses(storage).classes).toEqual([classes[0]]);
    expect(loadStudents(storage).students.map((student) => student.fullName)).toEqual(['Maya Patel']);
    expect(loadTests(storage).tests).toEqual([sampleTest, secondTest]);
  });

  it('treats an empty test list as valid saved data and handles missing storage', () => {
    const storage = freshStorage();
    expect(loadTests(storage)).toEqual({ tests: [], source: 'empty' });
    expect(saveTests([], storage)).toBe(true);
    expect(loadTests(storage)).toEqual({ tests: [], source: 'saved' });
    expect(loadTests(null)).toEqual({ tests: [], source: 'empty' });
    expect(saveTests([sampleTest], null)).toBe(false);
  });

  it('handles storage reads and writes that fail', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const blocked: StorageLike = {
      getItem() {
        throw new Error('blocked');
      },
      setItem() {
        throw new Error('blocked');
      },
      removeItem() {
        throw new Error('blocked');
      },
    };
    const loaded = loadTests(blocked);
    expect(loaded.tests).toEqual([]);
    expect(loaded.notice).toContain('could not be read');
    expect(saveTests([sampleTest], blocked)).toBe(false);
    expect(warn).toHaveBeenCalled();
  });

  it('removes broken JSON, a bad shape or an invalid test instead of crashing', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    const broken = freshStorage();
    broken.setItem(TEST_STORAGE_KEY, '{broken');
    const fromBroken = loadTests(broken);
    expect(fromBroken.tests).toEqual([]);
    expect(fromBroken.source).toBe('empty');
    expect(fromBroken.notice).toContain('not valid');
    expect(broken.getItem(TEST_STORAGE_KEY)).toBeNull();

    const wrongShape = freshStorage();
    wrongShape.setItem(TEST_STORAGE_KEY, JSON.stringify({ schema: 'other', version: 1, tests: [] }));
    expect(loadTests(wrongShape).tests).toEqual([]);
    expect(wrongShape.getItem(TEST_STORAGE_KEY)).toBeNull();

    const wrongVersion = parseStoredTests(
      JSON.stringify({ schema: TEST_STORAGE_SCHEMA, version: 2, tests: [] }),
    );
    expect(wrongVersion.ok).toBe(false);
    if (!wrongVersion.ok) expect(wrongVersion.errors.join(' ')).toContain('version must be 1');

    const badTest = freshStorage();
    badTest.setItem(
      TEST_STORAGE_KEY,
      JSON.stringify({
        schema: TEST_STORAGE_SCHEMA,
        version: TEST_STORAGE_VERSION,
        tests: [{ ...sampleTest, title: '', status: 'published', createdAt: 'bad' }],
      }),
    );
    const fromBadTest = loadTests(badTest);
    expect(fromBadTest.tests).toEqual([]);
    expect(fromBadTest.notice).toContain('No tests are loaded');
    expect(badTest.getItem(TEST_STORAGE_KEY)).toBeNull();
    expect(warn).toHaveBeenCalled();
  });

  it('rejects duplicate test ids and duplicate question ids inside saved data', () => {
    const duplicateId = parseStoredTests(serializeTests([sampleTest, { ...secondTest, id: 'test-001' }]));
    expect(duplicateId.ok).toBe(false);
    if (!duplicateId.ok) expect(duplicateId.errors.join(' ')).toContain('id "test-001" is used more than once');

    const duplicateQuestion = parseStoredTests(
      serializeTests([{ ...sampleTest, questionIds: ['math-01', 'math-01'] }]),
    );
    expect(duplicateQuestion.ok).toBe(false);
    if (!duplicateQuestion.ok) expect(duplicateQuestion.errors.join(' ')).toContain('can only be selected once');

    const missingQuestionIds = parseStoredTests(
      JSON.stringify({
        schema: TEST_STORAGE_SCHEMA,
        version: TEST_STORAGE_VERSION,
        tests: [{ ...sampleTest, questionIds: 'math-01' }],
      }),
    );
    expect(missingQuestionIds.ok).toBe(false);
    if (!missingQuestionIds.ok) expect(missingQuestionIds.errors.join(' ')).toContain('Test questions must be a list.');

    const savedText = serializeTests([sampleTest, secondTest]);
    expect(savedText.endsWith('\n')).toBe(true);
    expect(parseStoredTests(savedText)).toEqual({ ok: true, tests: [sampleTest, secondTest] });
  });

  it('keeps saved tests and their question order after reload, even with missing references', () => {
    const storage = freshStorage();
    const missingQuestion = {
      ...secondTest,
      id: 'test-003',
      classId: 'class-404',
      questionIds: ['science-01', 'ghost-99', 'math-01'],
      updatedAt: EDITED_AT,
    };
    const tests = [sampleTest, missingQuestion];
    saveClasses(classes, storage);
    expect(saveTests(tests, storage)).toBe(true);

    const loadedClasses = loadClasses(storage);
    const loadedTests = loadTests(storage);
    expect(loadedTests.source).toBe('saved');
    expect(loadedTests.notice).toBeUndefined();
    expect(loadedTests.tests).toEqual(tests);

    const reconciled = reconcileTestClasses(loadedTests.tests, loadedClasses.classes);
    expect(reconciled.unassignedCount).toBe(1);
    expect(reconciled.tests[0]).toEqual(sampleTest);
    expect(reconciled.tests[1]?.classId).toBeNull();
    expect(reconciled.tests[1]?.questionIds).toEqual(['science-01', 'ghost-99', 'math-01']);

    // Question content comes from the current bank; it is not copied into the test record.
    const currentBank: QuestionBank = {
      ...bank,
      questions: [
        { ...mathOne, text: 'What is 7 times 8?' },
        scienceOne,
        scienceTrueFalse,
      ],
    };
    const resolved = resolveTestQuestions(reconciled.tests[0]!.questionIds, currentBank.questions);
    expect(resolved.entries.map((entry) => entry.questionId)).toEqual(['math-01', 'math-02', 'science-01']);
    expect(resolved.entries[0]?.question?.text).toBe('What is 7 times 8?');
    expect(resolved.entries[1]?.question).toBeNull();
    expect(resolved.entries[2]?.question).toEqual(scienceOne);
    expect(resolved.missingIds).toEqual(['math-02']);
  });
});
