import baselineRaw from '../../../shared/questions.json';
import { ROUND_SIZE } from './balance';
import { validateQuestionBank } from './questionBank';
import { shuffle } from './random';
import type { LearningState, Question, Topic } from './types';

export const TOPICS: Topic[] = [
  { id: 'mixed', name: 'Mixed' },
  { id: 'math', name: 'Math' },
  { id: 'science', name: 'Science' },
  { id: 'history', name: 'History' },
  { id: 'geography', name: 'Geography' },
  { id: 'language', name: 'Language' },
];

function loadBaseline(): Question[] {
  const result = validateQuestionBank(baselineRaw);
  if (!result.ok) {
    throw new Error(`The shared question bank (shared/questions.json) is not valid: ${result.errors.slice(0, 3).join(' | ')}`);
  }
  return result.bank.questions;
}

/** The 57 questions from shared/questions.json (same wording as the legacy bank). */
export const BASELINE_QUESTIONS: Question[] = loadBaseline();

let activeQuestions: Question[] = BASELINE_QUESTIONS;
let activeSource = 'built-in';

/** The questions used for study rounds (built-in bank or an imported teacher file). */
export function getQuestions(): readonly Question[] {
  return activeQuestions;
}

/** Where the active bank comes from: 'built-in' or 'imported file'. */
export function getQuestionSource(): string {
  return activeSource;
}

export function setActiveQuestions(questions: Question[], source = 'imported file'): void {
  activeQuestions = questions;
  activeSource = source;
}

export function resetActiveQuestions(): void {
  activeQuestions = BASELINE_QUESTIONS;
  activeSource = 'built-in';
}

/** True when the topic exists in the question bank. */
export function hasTopic(id: string): boolean {
  return TOPICS.some((topic) => topic.id === id);
}

/** Number of questions in one topic. 'mixed' counts all questions. */
export function topicCount(id: string): number {
  if (id === 'mixed') return activeQuestions.length;
  return activeQuestions.filter((question) => question.topic === id).length;
}

/** Topic ids (without 'mixed') that have at least one question in the active bank. */
export function topicsWithQuestions(): string[] {
  return TOPICS.filter((topic) => topic.id !== 'mixed' && topicCount(topic.id) > 0).map((topic) => topic.id);
}

/**
 * Picks one study round. Questions without a correct answer yet come first, so the
 * student meets new material; seen questions only fill the round when needed.
 */
export function pickRoundQuestions(
  count: number = ROUND_SIZE,
  random: () => number = Math.random,
  topic: string = 'mixed',
  learning: LearningState = {},
): Question[] {
  const pool = topic === 'mixed' ? activeQuestions : activeQuestions.filter((question) => question.topic === topic);
  const isNew = (question: Question): boolean => (learning[question.id]?.correct ?? 0) === 0;
  const fresh = shuffle(pool.filter(isNew), random);
  const seen = shuffle(pool.filter((question) => !isNew(question)), random);
  return [...fresh, ...seen].slice(0, Math.min(count, pool.length));
}

export function topicName(id: string): string {
  return TOPICS.find((topic) => topic.id === id)?.name ?? id;
}
