import type { AnswerFeedback, LearningQuestion, MistakeRecord } from './types';

/** Pure mistake-review rules, separate from the main quiz flow. */

export function mistakeIdFor(attemptId: string, questionId: string): string {
  return `${attemptId}--${questionId}`;
}

/** Creates a mistake record for a wrong answer. A correct answer creates nothing. */
export function createMistakeRecord(
  feedback: AnswerFeedback,
  attemptId: string,
  timestamp: string,
): MistakeRecord | null {
  if (feedback.correct) return null;
  return {
    id: mistakeIdFor(attemptId, feedback.question.id),
    questionId: feedback.question.id,
    topicId: feedback.question.topicId,
    attemptId,
    selectedAnswer: feedback.selectedAnswer,
    correctAnswer: feedback.correctAnswer,
    explanation: feedback.explanation,
    timestamp,
    reviewed: false,
  };
}

/**
 * Adds one mistake. The same question in the same attempt is never stored twice,
 * even if the function is called again with the same answer.
 */
export function addMistake(
  mistakes: readonly MistakeRecord[],
  record: MistakeRecord,
): { mistakes: MistakeRecord[]; added: boolean } {
  const duplicate = mistakes.some(
    (mistake) =>
      mistake.id === record.id || (mistake.attemptId === record.attemptId && mistake.questionId === record.questionId),
  );
  if (duplicate) return { mistakes: [...mistakes], added: false };
  return { mistakes: [...mistakes, record], added: true };
}

/** Marks one mistake reviewed or not reviewed. Returns the same array when nothing changes. */
export function setMistakeReviewed(
  mistakes: readonly MistakeRecord[],
  id: string,
  reviewed: boolean,
): MistakeRecord[] {
  let changed = false;
  const next = mistakes.map((mistake) => {
    if (mistake.id !== id || mistake.reviewed === reviewed) return mistake;
    changed = true;
    return { ...mistake, reviewed };
  });
  return changed ? next : (mistakes as MistakeRecord[]);
}

export function countUnreviewed(mistakes: readonly MistakeRecord[]): number {
  return mistakes.filter((mistake) => !mistake.reviewed).length;
}

export interface MistakeRetryResult {
  correct: boolean;
  selectedIndex: number;
  correctIndex: number;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
}

/**
 * Checks an answer in the mistake review. Retrying here does not change quiz attempts
 * and does not create extra mistake records.
 */
export function retryMistake(question: LearningQuestion, selectedIndex: number): MistakeRetryResult | null {
  if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= question.choices.length) return null;
  return {
    correct: selectedIndex === question.answer,
    selectedIndex,
    correctIndex: question.answer,
    selectedAnswer: question.choices[selectedIndex] ?? '',
    correctAnswer: question.choices[question.answer] ?? '',
    explanation: question.explanation,
  };
}
