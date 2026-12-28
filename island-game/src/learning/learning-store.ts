import { LEARNING_SAVE_KEY, LEARNING_SAVE_VERSION } from '@/core/balance';
import { browserStorage, type StorageLike } from '@/core/storage';
import { LEARNING_TOPICS, TOPIC_BY_ID, topicHasQuestion } from './learning-data';
import type { LearningProgressState, MistakeRecord, TopicProgress } from './types';

/** Learning progress storage: one dedicated versioned key, separate from the island and quest saves. */

const MAX_COUNT = 1_000_000;
const MAX_MISTAKES = 300;

export function createEmptyLearningProgress(): LearningProgressState {
  return { version: LEARNING_SAVE_VERSION, topics: {}, mistakes: [] };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function whole(value: unknown, max: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(0, Math.floor(value)));
}

function cleanScore(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return Math.min(100, Math.max(0, Math.floor(value)));
}

function cleanTimestamp(value: unknown): string | null {
  if (typeof value !== 'string' || value.trim() === '') return null;
  return Number.isNaN(Date.parse(value)) ? null : value;
}

function cleanTopicProgress(raw: unknown): TopicProgress | null {
  if (!isRecord(raw)) return null;
  let lessonStarted = raw.lessonStarted === true;
  let lessonCompleted = raw.lessonCompleted === true;
  const quizAttempts = whole(raw.quizAttempts, MAX_COUNT);
  let bestScore = cleanScore(raw.bestScore);
  let latestScore = cleanScore(raw.latestScore);
  let correctAnswers = whole(raw.correctAnswers, MAX_COUNT * 10);
  let incorrectAnswers = whole(raw.incorrectAnswers, MAX_COUNT * 10);
  let lastAttemptAt = cleanTimestamp(raw.lastAttemptAt);

  if (quizAttempts === 0) {
    // Counts and scores only come from completed quiz attempts.
    bestScore = null;
    latestScore = null;
    correctAnswers = 0;
    incorrectAnswers = 0;
    lastAttemptAt = null;
  } else {
    // A completed quiz attempt means the lesson was completed and started.
    lessonStarted = true;
    lessonCompleted = true;
    if (latestScore === null) latestScore = 0;
    if (bestScore === null) bestScore = latestScore;
    bestScore = Math.max(bestScore, latestScore);
  }
  if (lessonCompleted) lessonStarted = true;
  if (!lessonStarted && !lessonCompleted && quizAttempts === 0) return null;

  return {
    lessonStarted,
    lessonCompleted,
    quizAttempts,
    bestScore,
    latestScore,
    correctAnswers,
    incorrectAnswers,
    lastAttemptAt,
  };
}

/**
 * Turns saved learning data of any shape into safe progress. Data with another version,
 * unknown topics or questions, impossible values and duplicates is dropped or repaired.
 */
export function sanitizeLearningProgress(raw: unknown): LearningProgressState {
  const empty = createEmptyLearningProgress();
  if (!isRecord(raw) || raw.version !== LEARNING_SAVE_VERSION) return empty;

  const topics: Record<string, TopicProgress> = {};
  if (isRecord(raw.topics)) {
    for (const topic of LEARNING_TOPICS) {
      const entry = cleanTopicProgress(raw.topics[topic.id]);
      if (entry) topics[topic.id] = entry;
    }
  }

  const mistakes: MistakeRecord[] = [];
  if (Array.isArray(raw.mistakes)) {
    const seenIds = new Set<string>();
    const seenAttemptQuestions = new Set<string>();
    for (const item of raw.mistakes) {
      if (mistakes.length >= MAX_MISTAKES) break;
      if (!isRecord(item)) continue;
      const { questionId, topicId, attemptId, selectedAnswer, correctAnswer, explanation } = item;
      if (!isNonEmptyString(topicId) || !TOPIC_BY_ID[topicId]) continue;
      if (!isNonEmptyString(questionId) || !topicHasQuestion(topicId, questionId)) continue;
      if (!isNonEmptyString(attemptId)) continue;
      if (!isNonEmptyString(selectedAnswer) || !isNonEmptyString(correctAnswer) || !isNonEmptyString(explanation)) continue;
      const timestamp = cleanTimestamp(item.timestamp);
      if (!timestamp) continue;
      const attemptQuestionKey = `${attemptId}::${questionId}`;
      if (seenAttemptQuestions.has(attemptQuestionKey)) continue;
      let id = isNonEmptyString(item.id) ? item.id : `${attemptId}--${questionId}`;
      if (seenIds.has(id)) {
        const derived = `${attemptId}--${questionId}`;
        if (seenIds.has(derived)) continue;
        id = derived;
      }
      seenIds.add(id);
      seenAttemptQuestions.add(attemptQuestionKey);
      mistakes.push({
        id,
        questionId,
        topicId,
        attemptId,
        selectedAnswer,
        correctAnswer,
        explanation,
        timestamp,
        reviewed: item.reviewed === true,
      });
    }
  }

  return { version: LEARNING_SAVE_VERSION, topics, mistakes };
}

/** Text written to storage. Kept separate so tests and tooling can inspect the exact JSON. */
export function serializeLearningProgress(progress: LearningProgressState): string {
  return JSON.stringify(progress);
}

/** Reads text from storage. Broken text never stops the game and falls back to fresh progress. */
export function parseLearningProgress(text: string): LearningProgressState {
  try {
    return sanitizeLearningProgress(JSON.parse(text) as unknown);
  } catch (error) {
    console.warn('Saved learning progress could not be read. Learning starts fresh.', error);
    return createEmptyLearningProgress();
  }
}

export function loadLearningProgress(storage: StorageLike | null = browserStorage()): LearningProgressState {
  if (!storage) return createEmptyLearningProgress();
  try {
    const raw = storage.getItem(LEARNING_SAVE_KEY);
    if (!raw) return createEmptyLearningProgress();
    return parseLearningProgress(raw);
  } catch (error) {
    console.warn('Saved learning progress could not be read. Learning starts fresh.', error);
    return createEmptyLearningProgress();
  }
}

export function saveLearningProgress(
  progress: LearningProgressState,
  storage: StorageLike | null = browserStorage(),
): void {
  if (!storage) return;
  try {
    storage.setItem(LEARNING_SAVE_KEY, serializeLearningProgress(progress));
  } catch (error) {
    console.warn('Learning progress could not be saved.', error);
  }
}

/** Deletes only the learning progress key and returns fresh progress. */
export function resetLearningProgress(storage: StorageLike | null = browserStorage()): LearningProgressState {
  try {
    storage?.removeItem(LEARNING_SAVE_KEY);
  } catch (error) {
    console.warn('Saved learning progress could not be deleted.', error);
  }
  return createEmptyLearningProgress();
}
