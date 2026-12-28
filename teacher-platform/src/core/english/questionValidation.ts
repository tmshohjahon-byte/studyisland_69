import type { EnglishDifficulty, EnglishQuestionInput, EnglishTestInput, QuestionType } from './types';

/** Client-side checks that mirror the backend rules. The server validates again. */

export const DIFFICULTIES: readonly EnglishDifficulty[] = ['easy', 'medium', 'hard'];
export const QUESTION_TYPE_VALUES: readonly QuestionType[] = [
  'multiple-choice',
  'true-false',
  'fill-in-blank',
  'matching-words',
];
const QUESTION_ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,79}$/;

export function normalizeQuestionText(value: string): string {
  return value.replace(/\s+/g, ' ').trim().toLowerCase();
}

export function validateQuestionInput(raw: EnglishQuestionInput, index: number): string[] {
  const prefix = `Question ${index + 1}`;
  const errors: string[] = [];
  const qid = (raw.id ?? '').trim().toLowerCase();
  if (qid && !QUESTION_ID_PATTERN.test(qid)) {
    errors.push(`${prefix}: id may only use letters, numbers, "-" and "_".`);
  }
  const type = raw.type;
  if (!QUESTION_TYPE_VALUES.includes(type)) {
    errors.push(`${prefix}: type "${String(type)}" is not supported.`);
  }
  const text = raw.text.trim().replace(/[ \t]+/g, ' ');
  if (!text) errors.push(`${prefix}: question text is required.`);
  if (type === 'fill-in-blank' && !text.includes('___')) {
    errors.push(`${prefix}: fill-in-the-blank text must contain ___ for the missing word.`);
  }
  if (!raw.explanation.trim()) errors.push(`${prefix}: an explanation is required.`);
  if (!DIFFICULTIES.includes(raw.difficulty)) errors.push(`${prefix}: difficulty must be easy, medium or hard.`);

  if (type === 'true-false') {
    const choices = raw.choices.map((item) => item.trim().toLowerCase());
    if (choices.join('|') !== 'true|false') errors.push(`${prefix}: true / false choices must be ["True", "False"].`);
  } else {
    if (!Array.isArray(raw.choices) || raw.choices.length < 2 || raw.choices.length > 6) {
      errors.push(`${prefix}: needs 2 to 6 answer choices.`);
    }
    const choices = (raw.choices ?? []).map((item) => item.trim());
    if (choices.some((choice) => choice === '')) errors.push(`${prefix}: answer choices must not be empty.`);
    const nonEmpty = choices.filter(Boolean);
    if (new Set(nonEmpty.map((choice) => choice.toLowerCase())).size !== nonEmpty.length) {
      errors.push(`${prefix}: answer choices must be different.`);
    }
  }
  const choices = type === 'true-false' ? ['True', 'False'] : raw.choices;
  if (!Number.isInteger(raw.answer) || raw.answer < 0 || raw.answer >= choices.length) {
    errors.push(`${prefix}: choose a valid correct answer.`);
  }
  return errors;
}

export function validateTestInput(raw: EnglishTestInput, topicIds: readonly string[], classIds: readonly string[]): string[] {
  const errors: string[] = [];
  const title = raw.title.replace(/\s+/g, ' ').trim();
  if (!title) errors.push('Test title is required.');
  else if (title.length > 200) errors.push('Test title must be 200 characters or fewer.');
  if (raw.description.length > 2000) errors.push('Description must be 2000 characters or fewer.');
  if (raw.instructions.length > 2000) errors.push('Instructions must be 2000 characters or fewer.');
  if (!topicIds.includes(raw.topicId)) errors.push('Choose a valid English topic.');
  if (!DIFFICULTIES.includes(raw.difficulty)) errors.push('Difficulty must be easy, medium or hard.');
  if (!raw.classId) errors.push('Choose an assigned class.');
  else if (!classIds.includes(raw.classId)) errors.push('The selected class does not exist for this teacher.');
  if (!Array.isArray(raw.questions) || raw.questions.length === 0) {
    errors.push('Add at least one question.');
  } else if (raw.questions.length > 50) {
    errors.push('A test can have at most 50 questions.');
  } else {
    const seenIds = new Set<string>();
    const seenTexts = new Set<string>();
    raw.questions.forEach((question, index) => {
      errors.push(...validateQuestionInput(question, index));
      const qid = (question.id ?? '').trim().toLowerCase();
      if (qid) {
        if (seenIds.has(qid)) errors.push(`Question ${index + 1}: id "${qid}" is used more than once.`);
        seenIds.add(qid);
      }
      const norm = normalizeQuestionText(question.text);
      if (seenTexts.has(norm)) errors.push(`Question ${index + 1}: this question text is already in the test.`);
      seenTexts.add(norm);
    });
  }
  return errors;
}

/** Keeps only unique questions (by id or text) from a list of generated or imported candidates. */
export function dedupeQuestions(
  existing: readonly EnglishQuestionInput[],
  candidates: readonly EnglishQuestionInput[],
): EnglishQuestionInput[] {
  const ids = new Set(existing.map((question) => (question.id ?? '').toLowerCase()).filter(Boolean));
  const texts = new Set(existing.map((question) => normalizeQuestionText(question.text)));
  const added: EnglishQuestionInput[] = [];
  for (const candidate of candidates) {
    const id = (candidate.id ?? '').toLowerCase();
    const norm = normalizeQuestionText(candidate.text);
    if ((id && ids.has(id)) || texts.has(norm)) continue;
    if (id) ids.add(id);
    texts.add(norm);
    added.push(candidate);
  }
  return added;
}
