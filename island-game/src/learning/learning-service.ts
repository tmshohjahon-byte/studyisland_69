import { browserStorage, type StorageLike } from '@/core/storage';
import { TOPIC_BY_ID } from './learning-data';
import { masteryLevel } from './mastery-service';
import { loadLearningProgress, resetLearningProgress, saveLearningProgress } from './learning-store';
import { addMistake, createMistakeRecord, setMistakeReviewed } from './mistake-review-service';
import { advanceQuiz, answerQuestion, buildQuizResult, createQuizSession, currentFeedback } from './quiz-engine';
import type {
  AnswerFeedback,
  LearningProgressState,
  LearningSnapshot,
  LearningTopic,
  QuizResult,
  QuizSession,
  TopicProgress,
} from './types';

export interface LearningServiceOptions {
  now?: () => Date;
}

function emptyTopicProgress(): TopicProgress {
  return {
    lessonStarted: false,
    lessonCompleted: false,
    quizAttempts: 0,
    bestScore: null,
    latestScore: null,
    correctAnswers: 0,
    incorrectAnswers: 0,
    lastAttemptAt: null,
  };
}

/**
 * Learning state for one student: lessons, quiz sessions, mastery progress and mistake review.
 * UI components call this service through the game controller. It saves after every change
 * and never touches the island save or quest save.
 */
export class LearningService {
  private progress: LearningProgressState;
  private session: QuizSession | null = null;
  private result: QuizResult | null = null;
  private attemptSerial = 0;

  constructor(
    private readonly storage: StorageLike | null = browserStorage(),
    private readonly options: LearningServiceOptions = {},
  ) {
    this.progress = loadLearningProgress(storage);
  }

  private now(): Date {
    return this.options.now ? this.options.now() : new Date();
  }

  progressState(): LearningProgressState {
    return this.progress;
  }

  sessionState(): QuizSession | null {
    return this.session;
  }

  resultState(): QuizResult | null {
    return this.result;
  }

  feedbackState(): AnswerFeedback | null {
    return this.session ? currentFeedback(this.session) : null;
  }

  snapshot(): LearningSnapshot {
    return {
      progress: this.progress,
      session: this.session,
      result: this.result,
      feedback: this.feedbackState(),
    };
  }

  private save(): void {
    saveLearningProgress(this.progress, this.storage);
  }

  private setTopic(topicId: string, entry: TopicProgress): void {
    this.progress = { ...this.progress, topics: { ...this.progress.topics, [topicId]: entry } };
  }

  /** Marks a topic lesson as started. Returns the topic, or null for an unknown id. */
  startLesson(topicId: string): LearningTopic | null {
    const topic = TOPIC_BY_ID[topicId];
    if (!topic) return null;
    const existing = this.progress.topics[topicId] ?? emptyTopicProgress();
    if (!existing.lessonStarted) {
      this.setTopic(topicId, { ...existing, lessonStarted: true });
      this.save();
    }
    return topic;
  }

  /**
   * Finishes the lesson and starts a new quiz session with a new attempt id.
   * Retrying also uses this method, so each attempt is separate.
   */
  startQuiz(topicId: string): QuizSession | null {
    const topic = TOPIC_BY_ID[topicId];
    if (!topic) return null;
    const existing = this.progress.topics[topicId] ?? emptyTopicProgress();
    this.setTopic(topicId, { ...existing, lessonStarted: true, lessonCompleted: true });
    const now = this.now();
    this.attemptSerial += 1;
    const attemptId = `${topic.id}-${now.getTime().toString(36)}-${this.attemptSerial.toString(36)}`;
    this.session = createQuizSession(topic, { now, attemptId });
    this.result = null;
    this.save();
    return this.session;
  }

  /** Answers the current quiz question. A repeated answer is rejected. */
  answer(selectedIndex: number): AnswerFeedback | null {
    if (!this.session) return null;
    const answered = answerQuestion(this.session, selectedIndex);
    if (!answered) return null;
    this.session = answered.session;
    if (!answered.feedback.correct) {
      const record = createMistakeRecord(answered.feedback, this.session.attemptId, this.now().toISOString());
      if (record) {
        const added = addMistake(this.progress.mistakes, record);
        if (added.added) {
          this.progress = { ...this.progress, mistakes: added.mistakes };
        }
      }
    }
    this.save();
    return answered.feedback;
  }

  /**
   * Moves to the next question, or finishes the attempt after the last answer.
   * The attempt is recorded exactly once when the quiz completes.
   */
  advance(): { done: boolean; result: QuizResult | null } | null {
    if (!this.session) return null;
    const advanced = advanceQuiz(this.session, this.now());
    if (!advanced) return null;
    this.session = advanced.session;
    if (!advanced.done) return { done: false, result: null };
    const result = buildQuizResult(advanced.session);
    if (!result) return { done: false, result: null };
    this.result = result;

    const existing = this.progress.topics[result.topicId] ?? emptyTopicProgress();
    const bestScore =
      existing.bestScore === null ? result.scorePercent : Math.max(existing.bestScore, result.scorePercent);
    this.setTopic(result.topicId, {
      lessonStarted: true,
      lessonCompleted: true,
      quizAttempts: existing.quizAttempts + 1,
      bestScore,
      latestScore: result.scorePercent,
      correctAnswers: existing.correctAnswers + result.correct,
      incorrectAnswers: existing.incorrectAnswers + result.incorrect,
      lastAttemptAt: result.completedAt,
    });
    this.save();
    return { done: true, result };
  }

  /** Starts a fresh attempt of the same topic as the last result or session. */
  retry(): QuizSession | null {
    const topicId = this.result?.topicId ?? this.session?.topicId;
    if (!topicId) return null;
    return this.startQuiz(topicId);
  }

  /** Clears only the in-memory quiz session; saved progress and mistakes stay. */
  clearSession(): void {
    this.session = null;
    this.result = null;
  }

  markMistakeReviewed(id: string, reviewed = true): boolean {
    const next = setMistakeReviewed(this.progress.mistakes, id, reviewed);
    if (next === this.progress.mistakes) return false;
    this.progress = { ...this.progress, mistakes: next };
    this.save();
    return true;
  }

  /** Deletes learning progress and the quiz session. Other storage keys stay untouched. */
  reset(): void {
    this.progress = resetLearningProgress(this.storage);
    this.session = null;
    this.result = null;
    this.attemptSerial = 0;
  }

  /** Small reader for future systems (for example quests). It never changes progress. */
  reader(): { topicProgress(topicId: string): TopicProgress | undefined; masteredCount(): number } {
    return {
      topicProgress: (topicId) => this.progress.topics[topicId],
      masteredCount: () =>
        Object.values(this.progress.topics).filter((entry) => masteryLevel(entry) === 'mastered').length,
    };
  }
}
