import {
  QUESTION_TYPE_LABEL,
  SUPPORTED_TYPES,
  type Question,
} from '@/core/questions/schema';

/** The question types that the current Question Bank editor supports. */
export const SELECTABLE_QUESTION_TYPES = SUPPORTED_TYPES;

/** Shared question type labels. Re-exported here for the test components. */
export { QUESTION_TYPE_LABEL };

export const QUESTION_SELECTOR_ALL_SUBJECTS = '__all_subjects__';
export const QUESTION_SELECTOR_ALL_TYPES = '__all_types__';

export interface QuestionSelectorFilters {
  search: string;
  subject: string;
  type: string;
}

export const DEFAULT_QUESTION_SELECTOR_FILTERS: QuestionSelectorFilters = {
  search: '',
  subject: QUESTION_SELECTOR_ALL_SUBJECTS,
  type: QUESTION_SELECTOR_ALL_TYPES,
};

export function hasActiveQuestionSelectorFilters(filters: QuestionSelectorFilters): boolean {
  return (
    filters.search.trim() !== '' ||
    filters.subject !== QUESTION_SELECTOR_ALL_SUBJECTS ||
    filters.type !== QUESTION_SELECTOR_ALL_TYPES
  );
}

/**
 * Filters the existing Question Bank list for the test question picker.
 * The saved `topic` is the question subject, so one filter covers both.
 */
export function filterSelectableQuestions(
  questions: readonly Question[],
  filters: QuestionSelectorFilters,
): Question[] {
  const query = filters.search.trim().replace(/\s+/g, ' ').toLowerCase();
  return questions.filter((question) => {
    if (filters.subject !== QUESTION_SELECTOR_ALL_SUBJECTS && question.topic !== filters.subject) return false;
    if (filters.type !== QUESTION_SELECTOR_ALL_TYPES && question.type !== filters.type) return false;
    if (query === '') return true;
    const text = [
      question.id,
      question.topic,
      question.text,
      question.why,
      question.source ?? '',
      ...question.choices,
    ]
      .join(' ')
      .toLowerCase();
    return text.includes(query);
  });
}

/** Adds one question to the end of the selection. A selected question is not added twice. */
export function addQuestionToSelection(selectedIds: readonly string[], questionId: string): string[] {
  if (selectedIds.includes(questionId)) return [...selectedIds];
  return [...selectedIds, questionId];
}

/** Removes one question from the selection and keeps the order of the others. */
export function removeQuestionFromSelection(selectedIds: readonly string[], questionId: string): string[] {
  return selectedIds.filter((id) => id !== questionId);
}

/** Moves one selected question one place up or down. */
export function moveQuestionInSelection(
  selectedIds: readonly string[],
  questionId: string,
  direction: 'up' | 'down',
): string[] {
  const index = selectedIds.indexOf(questionId);
  if (index === -1) return [...selectedIds];
  const nextIndex = direction === 'up' ? index - 1 : index + 1;
  if (nextIndex < 0 || nextIndex >= selectedIds.length) return [...selectedIds];

  const next = [...selectedIds];
  const moving = next[index]!;
  next[index] = next[nextIndex]!;
  next[nextIndex] = moving;
  return next;
}

export interface ResolvedTestQuestion {
  questionId: string;
  /** Null when the question was deleted from the Question Bank or is missing. */
  question: Question | null;
}

export interface ResolvedTestQuestions {
  entries: ResolvedTestQuestion[];
  missingIds: string[];
}

/** Resolves selected ids in order without changing the Question Bank. Missing ids stay visible. */
export function resolveTestQuestions(
  questionIds: readonly string[],
  questions: readonly Question[],
): ResolvedTestQuestions {
  const byId = new Map(questions.map((question) => [question.id, question]));
  const entries: ResolvedTestQuestion[] = [];
  const missingIds: string[] = [];

  for (const questionId of questionIds) {
    const question = byId.get(questionId) ?? null;
    if (!question) missingIds.push(questionId);
    entries.push({ questionId, question });
  }

  return { entries, missingIds };
}
