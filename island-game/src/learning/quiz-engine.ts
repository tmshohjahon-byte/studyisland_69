import type {
  AnswerFeedback,
  LearningQuestion,
  LearningTopic,
  QuizAnswer,
  QuizResult,
  QuizSession,
} from './types';

/** Pure quiz rules: answer checking, sessions, scoring and retry. No UI or storage code. */

export interface QuizSessionOptions {
  now?: Date;
  attemptId?: string;
}

/** True only when the selected index is a valid choice and matches the stored answer. */
export function checkAnswer(question: LearningQuestion, selectedIndex: number): boolean {
  if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= question.choices.length) return false;
  return selectedIndex === question.answer;
}

/** Creates a fresh quiz session for a topic. Every session gets its own attempt id. */
export function createQuizSession(topic: LearningTopic, options: QuizSessionOptions = {}): QuizSession {
  const now = options.now ?? new Date();
  const attemptId = options.attemptId ?? `${topic.id}-${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    topicId: topic.id,
    attemptId,
    questions: topic.quiz.map((question) => ({ ...question, choices: [...question.choices] })),
    index: 0,
    selectedIndex: null,
    answered: false,
    answers: [],
    startedAt: now.toISOString(),
    completedAt: null,
  };
}

/** A retry starts a brand-new session with a new attempt id, so old answers cannot leak in. */
export function retryQuiz(topic: LearningTopic, options: QuizSessionOptions = {}): QuizSession {
  return createQuizSession(topic, options);
}

/**
 * Answers the current question. Returns null for a repeated answer, a completed quiz,
 * an unknown question or an out-of-range choice. That prevents accidental duplicate submission.
 */
export function answerQuestion(
  session: QuizSession,
  selectedIndex: number,
): { session: QuizSession; feedback: AnswerFeedback } | null {
  if (session.completedAt !== null || session.answered) return null;
  const question = session.questions[session.index];
  if (!question) return null;
  if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= question.choices.length) return null;

  const correctIndex = question.answer;
  const correct = selectedIndex === correctIndex;
  const answer: QuizAnswer = { questionId: question.id, selectedIndex, correct };
  const next: QuizSession = {
    ...session,
    selectedIndex,
    answered: true,
    answers: [...session.answers, answer],
  };
  const feedback: AnswerFeedback = {
    question,
    index: session.index,
    total: session.questions.length,
    selectedIndex,
    correctIndex,
    correct,
    selectedAnswer: question.choices[selectedIndex] ?? '',
    correctAnswer: question.choices[correctIndex] ?? '',
    explanation: question.explanation,
    isLast: session.index === session.questions.length - 1,
  };
  return { session: next, feedback };
}

/** Feedback for the current answered question, or null when it is not answered yet. */
export function currentFeedback(session: QuizSession): AnswerFeedback | null {
  if (!session.answered) return null;
  const question = session.questions[session.index];
  if (!question || session.selectedIndex === null) return null;
  const correctIndex = question.answer;
  const selectedIndex = session.selectedIndex;
  return {
    question,
    index: session.index,
    total: session.questions.length,
    selectedIndex,
    correctIndex,
    correct: selectedIndex === correctIndex,
    selectedAnswer: question.choices[selectedIndex] ?? '',
    correctAnswer: question.choices[correctIndex] ?? '',
    explanation: question.explanation,
    isLast: session.index === session.questions.length - 1,
  };
}

/**
 * Moves to the next question after the current one has been answered. On the last question
 * it marks the session completed exactly once. Returns null when the step is not allowed.
 */
export function advanceQuiz(session: QuizSession, now: Date = new Date()): { session: QuizSession; done: boolean } | null {
  if (!session.answered || session.completedAt !== null) return null;
  if (session.index >= session.questions.length - 1) {
    return { session: { ...session, completedAt: now.toISOString() }, done: true };
  }
  return {
    session: { ...session, index: session.index + 1, selectedIndex: null, answered: false },
    done: false,
  };
}

export interface QuizScore {
  total: number;
  correct: number;
  incorrect: number;
  scorePercent: number;
}

/** Score of a quiz session. `total` is the number of questions in the quiz. */
export function scoreQuiz(session: QuizSession): QuizScore {
  const total = session.questions.length;
  const correct = session.answers.filter((answer) => answer.correct).length;
  const incorrect = total - correct;
  const scorePercent = total === 0 ? 0 : Math.round((correct / total) * 100);
  return { total, correct, incorrect, scorePercent };
}

/** Final result for a completed session, or null while the quiz is still open. */
export function buildQuizResult(session: QuizSession): QuizResult | null {
  if (session.completedAt === null) return null;
  const score = scoreQuiz(session);
  return {
    topicId: session.topicId,
    attemptId: session.attemptId,
    total: score.total,
    correct: score.correct,
    incorrect: score.incorrect,
    scorePercent: score.scorePercent,
    answers: session.answers.map((answer) => ({ ...answer })),
    completedAt: session.completedAt,
  };
}
