import type { SchoolClass } from '@/core/classes/schoolClass';
import type { QuestionBank } from '@/core/questions/schema';
import {
  validateTestInput,
  type TeacherTest,
  type TestFields,
  type TestInput,
} from './teacherTest';

export type TestActionResult =
  | { ok: true; tests: TeacherTest[]; teacherTest: TeacherTest }
  | { ok: false; errors: string[]; tests: TeacherTest[] };

export interface ReconcileTestsResult {
  tests: TeacherTest[];
  unassignedCount: number;
}

/** Next free test id: test-001, test-002, ... */
export function nextTestId(tests: readonly TeacherTest[]): string {
  let max = 0;
  for (const test of tests) {
    const match = /^test-(\d+)$/.exec(test.id);
    if (match) max = Math.max(max, Number(match[1]));
  }
  return `test-${String(max + 1).padStart(3, '0')}`;
}

/** Checks the class and question links against the saved data. */
function referenceErrors(
  fields: TestFields,
  bank: QuestionBank,
  classes: readonly SchoolClass[],
): string[] {
  const errors: string[] = [];

  if (fields.classId !== null) {
    const assignedClass = classes.find((schoolClass) => schoolClass.id === fields.classId);
    if (!assignedClass) {
      errors.push('The selected class does not exist.');
    } else if (assignedClass.grade !== fields.grade) {
      errors.push(
        `The selected class is for ${assignedClass.grade}. Choose a ${fields.grade} class or change the test grade.`,
      );
    }
  }

  const availableQuestions = new Set(bank.questions.map((question) => question.id));
  for (const questionId of fields.questionIds) {
    if (!availableQuestions.has(questionId)) {
      errors.push(`Question "${questionId}" is not in the Question Bank. Remove it before saving.`);
    }
  }

  return errors;
}

/** Creates one draft test. It stores Question Bank ids, not copied question content. */
export function createTest(
  tests: TeacherTest[],
  bank: QuestionBank,
  classes: readonly SchoolClass[],
  input: TestInput,
): TestActionResult {
  const result = validateTestInput(input);
  if (!result.fields) return { ok: false, errors: result.errors, tests };

  const errors = referenceErrors(result.fields, bank, classes);
  if (errors.length > 0) return { ok: false, errors, tests };

  const now = new Date().toISOString();
  const teacherTest: TeacherTest = {
    id: nextTestId(tests),
    ...result.fields,
    questionIds: [...result.fields.questionIds],
    status: 'draft',
    createdAt: now,
    updatedAt: now,
  };
  return { ok: true, teacherTest, tests: [...tests, teacherTest] };
}

/** Changes the test fields, class and selected questions. Id and creation date stay the same. */
export function updateTest(
  tests: TeacherTest[],
  bank: QuestionBank,
  classes: readonly SchoolClass[],
  id: string,
  input: TestInput,
): TestActionResult {
  const existing = tests.find((test) => test.id === id);
  if (!existing) {
    return { ok: false, errors: ['This test is no longer saved.'], tests };
  }
  if (existing.status === 'published') {
    return { ok: false, errors: ['Unpublish this test before editing it.'], tests };
  }

  const result = validateTestInput(input);
  if (!result.fields) return { ok: false, errors: result.errors, tests };

  const errors = referenceErrors(result.fields, bank, classes);
  if (errors.length > 0) return { ok: false, errors, tests };

  const teacherTest: TeacherTest = {
    id: existing.id,
    ...result.fields,
    questionIds: [...result.fields.questionIds],
    status: 'draft',
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  return {
    ok: true,
    teacherTest,
    tests: tests.map((item) => (item.id === id ? teacherTest : item)),
  };
}

/**
 * Publishes a valid draft test so eligible students can take it.
 * The test needs valid fields, existing class and question references, and auto-gradable questions.
 */
export function publishTest(
  tests: TeacherTest[],
  bank: QuestionBank,
  classes: readonly SchoolClass[],
  id: string,
): TestActionResult {
  const existing = tests.find((test) => test.id === id);
  if (!existing) {
    return { ok: false, errors: ['This test is no longer saved.'], tests };
  }
  if (existing.status === 'published') {
    return { ok: false, errors: ['This test is already published.'], tests };
  }

  const input = validateTestInput({
    title: existing.title,
    subject: existing.subject,
    grade: existing.grade,
    description: existing.description ?? '',
    instructions: existing.instructions ?? '',
    classId: existing.classId,
    timeLimitMinutes: existing.timeLimitMinutes,
    questionIds: existing.questionIds,
  });
  const errors = input.fields ? referenceErrors(input.fields, bank, classes) : [...input.errors];

  const questionsById = new Map(bank.questions.map((question) => [question.id, question]));
  for (const questionId of existing.questionIds) {
    const question = questionsById.get(questionId);
    if (!question) continue;
    if (question.type !== 'multiple-choice' && question.type !== 'true-false') {
      errors.push(`Question "${questionId}" has a type that cannot be auto-graded. Remove it before publishing.`);
    } else if (
      !Number.isInteger(question.answer) ||
      question.answer < 0 ||
      question.answer >= question.choices.length
    ) {
      errors.push(`Question "${questionId}" has no valid correct answer. Fix it before publishing.`);
    }
  }

  if (errors.length > 0) return { ok: false, errors, tests };

  const teacherTest: TeacherTest = {
    ...existing,
    status: 'published',
    updatedAt: new Date().toISOString(),
  };
  return {
    ok: true,
    teacherTest,
    tests: tests.map((test) => (test.id === id ? teacherTest : test)),
  };
}

/** Moves a published test back to draft so it can be edited again and is hidden from students. */
export function unpublishTest(tests: TeacherTest[], id: string): TestActionResult {
  const existing = tests.find((test) => test.id === id);
  if (!existing) {
    return { ok: false, errors: ['This test is no longer saved.'], tests };
  }
  if (existing.status !== 'published') {
    return { ok: false, errors: ['This test is not published.'], tests };
  }
  const teacherTest: TeacherTest = {
    ...existing,
    status: 'draft',
    updatedAt: new Date().toISOString(),
  };
  return {
    ok: true,
    teacherTest,
    tests: tests.map((test) => (test.id === id ? teacherTest : test)),
  };
}

/** Lists the saved tests that use one question id. The tests are not changed. */
export function testsReferencingQuestion(tests: readonly TeacherTest[], questionId: string): TeacherTest[] {
  return tests.filter((test) => test.questionIds.includes(questionId));
}

/** Deletes one test. Questions in the Question Bank stay the same. */
export function deleteTest(tests: TeacherTest[], id: string): TeacherTest[] {
  if (!tests.some((test) => test.id === id)) return tests;
  return tests.filter((test) => test.id !== id);
}

/**
 * Clears class links that no longer fit the saved classes.
 * A link is cleared when the class is missing or its grade does not match the test grade.
 */
export function reconcileTestClasses(
  tests: TeacherTest[],
  classes: readonly SchoolClass[],
): ReconcileTestsResult {
  const classesById = new Map(classes.map((schoolClass) => [schoolClass.id, schoolClass]));
  const now = new Date().toISOString();
  let unassignedCount = 0;

  const next = tests.map((test) => {
    if (test.classId === null) return test;
    const assignedClass = classesById.get(test.classId);
    if (assignedClass && assignedClass.grade === test.grade) return test;
    unassignedCount += 1;
    return { ...test, classId: null, updatedAt: now };
  });

  return { tests: unassignedCount > 0 ? next : tests, unassignedCount };
}
