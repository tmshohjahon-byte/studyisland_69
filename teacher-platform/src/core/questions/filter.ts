import { isReady, type Question } from './schema';

export type StatusFilter = 'all' | 'ready' | 'needs-review';

export interface QuestionFilters {
  search: string;
  topic: string;
  type: string;
  difficulty: string;
  status: StatusFilter;
}

export const DEFAULT_FILTERS: QuestionFilters = {
  search: '',
  topic: 'all',
  type: 'all',
  difficulty: 'all',
  status: 'all',
};

/** Applies the search box, topic, type, difficulty and status filters to a question list. */
export function filterQuestions(questions: readonly Question[], filters: QuestionFilters): Question[] {
  const search = filters.search.trim().toLowerCase();
  return questions.filter((question) => {
    if (filters.topic !== 'all' && question.topic !== filters.topic) return false;
    if (filters.type !== 'all' && question.type !== filters.type) return false;
    if (filters.difficulty !== 'all' && question.difficulty !== filters.difficulty) return false;
    if (filters.status === 'ready' && !isReady(question)) return false;
    if (filters.status === 'needs-review' && isReady(question)) return false;
    if (search === '') return true;
    const haystack = [question.id, question.topic, question.text, question.why, question.source ?? '', ...question.choices]
      .join(' ')
      .toLowerCase();
    return haystack.includes(search);
  });
}

/** True when any filter is different from its default. */
export function hasActiveFilters(filters: QuestionFilters): boolean {
  return (
    filters.search.trim() !== '' ||
    filters.topic !== 'all' ||
    filters.type !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.status !== 'all'
  );
}
