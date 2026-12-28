import topicData from '../../../../shared/english-topics.json';
import type { EnglishCategory, EnglishTopic, QuestionType } from './types';

export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  'multiple-choice': 'Multiple Choice',
  'true-false': 'True / False',
  'fill-in-blank': 'Fill in the Blank',
  'matching-words': 'Matching Words',
};

export const QUESTION_TYPES: readonly QuestionType[] = [
  'multiple-choice',
  'true-false',
  'fill-in-blank',
  'matching-words',
];

export const DIFFICULTY_LABEL: Record<string, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

export const ENGLISH_CATEGORIES: readonly { id: EnglishCategory; title: string; description: string }[] = [
  { id: 'vocabulary', title: 'Vocabulary', description: 'Everyday, school, technology and academic words.' },
  { id: 'grammar', title: 'Grammar', description: 'Tenses, articles, prepositions, modals and comparisons.' },
  { id: 'reading', title: 'Reading', description: 'Daily life, school life, science and short stories.' },
];

export const ENGLISH_TOPICS: readonly EnglishTopic[] = topicData as EnglishTopic[];

export const ENGLISH_TOPIC_BY_ID: Readonly<Record<string, EnglishTopic>> = Object.fromEntries(
  ENGLISH_TOPICS.map((topic) => [topic.id, topic]),
);

export function topicsInCategory(categoryId: EnglishCategory | ''): readonly EnglishTopic[] {
  if (!categoryId) return ENGLISH_TOPICS;
  return ENGLISH_TOPICS.filter((topic) => topic.categoryId === categoryId);
}
