import type { Difficulty } from '@/core/types';

/** Typed models for the Learning System (Game Phase 2). */

export type { Difficulty };

export type SubjectId = 'math' | 'physics' | 'computer-science' | 'english';

export interface Subject {
  id: SubjectId;
  title: string;
  description: string;
  /** Short letter shown on the subject button. */
  badge: string;
}

export type LearningQuestionType = 'multiple-choice' | 'true-false';

export interface LessonSection {
  heading: string;
  paragraphs: string[];
}

export interface LessonExample {
  title: string;
  problem: string;
  solution: string;
}

export interface Lesson {
  title: string;
  explanation: string;
  objectives: string[];
  sections: LessonSection[];
  examples: LessonExample[];
  keyConcepts: string[];
}

export interface LearningQuestion {
  id: string;
  topicId: string;
  type: LearningQuestionType;
  text: string;
  choices: string[];
  /** Index of the correct choice in `choices`. */
  answer: number;
  explanation: string;
  difficulty: Difficulty;
}

export interface LearningTopic {
  id: string;
  subjectId: SubjectId;
  title: string;
  description: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  lesson: Lesson;
  quiz: LearningQuestion[];
  /** Recommended earlier topics. Shown as a hint; they do not lock the topic. */
  prerequisites?: string[];
}

export type MasteryLevel = 'not-started' | 'learning' | 'practicing' | 'mastered';

export const MASTERY_LABEL: Record<MasteryLevel, string> = {
  'not-started': 'Not Started',
  learning: 'Learning',
  practicing: 'Practicing',
  mastered: 'Mastered',
};

/** Saved progress for one topic. */
export interface TopicProgress {
  lessonStarted: boolean;
  lessonCompleted: boolean;
  quizAttempts: number;
  /** Best quiz score in percent (0-100), or null before the first completed quiz. */
  bestScore: number | null;
  /** Latest completed quiz score in percent (0-100). */
  latestScore: number | null;
  correctAnswers: number;
  incorrectAnswers: number;
  /** ISO timestamp of the latest completed quiz attempt. */
  lastAttemptAt: string | null;
}

export interface MistakeRecord {
  id: string;
  questionId: string;
  topicId: string;
  attemptId: string;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
  timestamp: string;
  reviewed: boolean;
}

export interface LearningProgressState {
  version: number;
  topics: Record<string, TopicProgress>;
  mistakes: MistakeRecord[];
}

export interface QuizAnswer {
  questionId: string;
  selectedIndex: number;
  correct: boolean;
}

export interface QuizSession {
  topicId: string;
  attemptId: string;
  questions: LearningQuestion[];
  index: number;
  selectedIndex: number | null;
  answered: boolean;
  answers: QuizAnswer[];
  startedAt: string;
  completedAt: string | null;
}

export interface QuizResult {
  topicId: string;
  attemptId: string;
  total: number;
  correct: number;
  incorrect: number;
  scorePercent: number;
  answers: QuizAnswer[];
  completedAt: string;
}

export interface AnswerFeedback {
  question: LearningQuestion;
  index: number;
  total: number;
  selectedIndex: number;
  correctIndex: number;
  correct: boolean;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
  isLast: boolean;
}

/** Everything the Learning Panel needs to draw its current view. */
export interface LearningSnapshot {
  progress: LearningProgressState;
  session: QuizSession | null;
  result: QuizResult | null;
  feedback: AnswerFeedback | null;
}
