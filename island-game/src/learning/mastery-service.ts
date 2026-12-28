import type { LearningProgressState, LearningTopic, MasteryLevel, TopicProgress } from './types';

/** A topic is Mastered when the best quiz score is at least this percent. */
export const MASTERY_THRESHOLD = 80;

/**
 * Mastery rules, used everywhere:
 * - Mastered: best quiz score is at least 80%.
 * - Practicing: at least one quiz attempt exists, best score is below 80%.
 * - Learning: lesson started, but no quiz attempt yet.
 * - Not Started: no activity.
 */
export function masteryLevel(progress: TopicProgress | undefined): MasteryLevel {
  if (!progress || (!progress.lessonStarted && progress.quizAttempts === 0)) return 'not-started';
  if (progress.bestScore !== null && progress.bestScore >= MASTERY_THRESHOLD) return 'mastered';
  if (progress.quizAttempts > 0) return 'practicing';
  return 'learning';
}

/** A topic is completed when its lesson is finished and at least one quiz attempt exists. */
export function isTopicCompleted(progress: TopicProgress | undefined): boolean {
  return Boolean(progress && progress.lessonCompleted && progress.quizAttempts > 0);
}

export function isTopicStarted(progress: TopicProgress | undefined): boolean {
  return Boolean(progress && (progress.lessonStarted || progress.quizAttempts > 0));
}

export interface LearningSummary {
  totalTopics: number;
  topicsStarted: number;
  topicsCompleted: number;
  topicsMastered: number;
  lessonsCompleted: number;
  quizAttempts: number;
  correctAnswers: number;
  incorrectAnswers: number;
  bestScore: number | null;
  latestScore: number | null;
  totalMistakes: number;
  unreviewedMistakes: number;
}

/** Overall counts for the Progress view, built from saved per-topic progress. */
export function summarizeLearning(progress: LearningProgressState, topics: readonly LearningTopic[]): LearningSummary {
  let topicsStarted = 0;
  let topicsCompleted = 0;
  let topicsMastered = 0;
  let lessonsCompleted = 0;
  let quizAttempts = 0;
  let correctAnswers = 0;
  let incorrectAnswers = 0;
  let bestScore: number | null = null;
  let latestScore: number | null = null;
  let latestTime = -Infinity;

  for (const topic of topics) {
    const entry = progress.topics[topic.id];
    if (!entry) continue;
    if (isTopicStarted(entry)) topicsStarted += 1;
    if (isTopicCompleted(entry)) topicsCompleted += 1;
    if (masteryLevel(entry) === 'mastered') topicsMastered += 1;
    if (entry.lessonCompleted) lessonsCompleted += 1;
    quizAttempts += entry.quizAttempts;
    correctAnswers += entry.correctAnswers;
    incorrectAnswers += entry.incorrectAnswers;
    if (entry.bestScore !== null && (bestScore === null || entry.bestScore > bestScore)) bestScore = entry.bestScore;
    if (entry.latestScore !== null) {
      const time = entry.lastAttemptAt ? Date.parse(entry.lastAttemptAt) : -Infinity;
      if (latestScore === null || time > latestTime) {
        latestScore = entry.latestScore;
        latestTime = time;
      }
    }
  }

  return {
    totalTopics: topics.length,
    topicsStarted,
    topicsCompleted,
    topicsMastered,
    lessonsCompleted,
    quizAttempts,
    correctAnswers,
    incorrectAnswers,
    bestScore,
    latestScore,
    totalMistakes: progress.mistakes.length,
    unreviewedMistakes: progress.mistakes.filter((mistake) => !mistake.reviewed).length,
  };
}
