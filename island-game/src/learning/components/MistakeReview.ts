import { el } from '@/ui/dom';
import { findQuestion, topicTitle } from '../learning-data';
import { retryMistake } from '../mistake-review-service';
import type { LearningProgressState, MistakeRecord } from '../types';
import { formatLearningTime } from './viewHelpers';

export interface MistakeRetryState {
  mistakeId: string;
  selectedIndex: number | null;
}

export interface MistakeReviewHandlers {
  onRetryOpen(mistakeId: string): void;
  onRetryAgain(mistakeId: string): void;
  onRetryClose(): void;
  onRetrySelect(choiceIndex: number): void;
  onMarkReviewed(mistakeId: string, reviewed: boolean): void;
}

function mistakeTime(timestamp: string): string {
  return formatLearningTime(timestamp);
}

/** Saved wrong answers, with correct answer, explanation, retry and reviewed status. */
export function renderMistakeReview(
  progress: LearningProgressState,
  retry: MistakeRetryState | null,
  handlers: MistakeReviewHandlers,
): HTMLElement {
  const wrap = el('div', 'learning-mistakes');
  wrap.dataset.testid = 'learning-mistakes';

  const unreviewed = progress.mistakes.filter((mistake) => !mistake.reviewed).length;
  const reviewed = progress.mistakes.length - unreviewed;
  const summary = el(
    'p',
    'learning-mistakes-summary',
    `To review: ${unreviewed} · Reviewed: ${reviewed} · Total: ${progress.mistakes.length}`,
  );
  summary.dataset.testid = 'learning-mistakes-summary';
  wrap.append(summary);

  if (progress.mistakes.length === 0) {
    const empty = el('div', 'learning-empty');
    empty.dataset.testid = 'learning-mistakes-empty';
    empty.append(
      el('strong', '', 'No mistakes to review'),
      el('p', '', 'When you answer a quiz question incorrectly, it appears here with your answer, the correct answer and the explanation.'),
    );
    wrap.append(empty);
    return wrap;
  }

  const sorted: MistakeRecord[] = [...progress.mistakes].sort((a, b) => {
    if (a.reviewed !== b.reviewed) return a.reviewed ? 1 : -1;
    return Date.parse(b.timestamp) - Date.parse(a.timestamp);
  });

  const list = el('div', 'learning-mistake-list');
  for (const mistake of sorted) {
    const question = findQuestion(mistake.topicId, mistake.questionId);
    const card = el('article', `learning-mistake-card${mistake.reviewed ? ' reviewed' : ''}`);
    card.dataset.testid = `learning-mistake-${mistake.id}`;
    card.dataset.mistakeId = mistake.id;
    card.dataset.questionId = mistake.questionId;
    card.dataset.reviewed = mistake.reviewed ? 'true' : 'false';

    const head = el('div', 'learning-mistake-head');
    head.append(
      el('span', 'learning-topic-tag', topicTitle(mistake.topicId)),
      el(
        'span',
        `mastery-badge ${mistake.reviewed ? 'mastery-mastered' : 'mastery-practicing'}`,
        mistake.reviewed ? 'Reviewed' : 'Needs review',
      ),
    );
    card.append(head);
    card.append(el('h4', 'learning-mistake-question', question?.text ?? 'This question is no longer in the lesson data.'));
    const yours = el('p', 'learning-mistake-answer wrong');
    yours.append(el('strong', '', 'Your answer: '), document.createTextNode(mistake.selectedAnswer));
    const correct = el('p', 'learning-mistake-answer correct');
    correct.append(el('strong', '', 'Correct answer: '), document.createTextNode(mistake.correctAnswer));
    const why = el('p', 'feedback-why learning-mistake-why', mistake.explanation);
    const time = el('p', 'learning-mistake-time', `Answered ${mistakeTime(mistake.timestamp)}`);
    card.append(yours, correct, why, time);

    const activeRetry = retry?.mistakeId === mistake.id;
    const actions = el('div', 'learning-mistake-actions');
    const retryBtn = el('button', 'btn btn-blue btn-small', activeRetry ? 'Close retry' : 'Retry question');
    retryBtn.type = 'button';
    retryBtn.dataset.testid = `learning-mistake-retry-${mistake.id}`;
    retryBtn.addEventListener('click', () => {
      if (activeRetry) handlers.onRetryClose();
      else handlers.onRetryOpen(mistake.id);
    });
    const mark = el(
      'button',
      `btn btn-small ${mistake.reviewed ? 'btn-blue' : 'btn-green'}`,
      mistake.reviewed ? 'Mark as not reviewed' : 'Mark as reviewed',
    );
    mark.type = 'button';
    mark.dataset.testid = `learning-mistake-mark-${mistake.id}`;
    mark.addEventListener('click', () => handlers.onMarkReviewed(mistake.id, !mistake.reviewed));
    actions.append(retryBtn, mark);
    card.append(actions);

    if (activeRetry && retry) {
      const retryBox = el('div', 'learning-mistake-retry');
      retryBox.dataset.testid = `learning-mistake-retry-panel-${mistake.id}`;
      if (!question) {
        retryBox.append(el('p', 'learning-hint', 'This question cannot be retried because its content is missing.'));
      } else {
        retryBox.append(el('p', 'learning-hint', 'Try the question again. This practice does not change your quiz attempts.'));
        const choices = el('div', 'quiz-choices learning-choices');
        const keys = ['A', 'B', 'C', 'D'];
        question.choices.forEach((choice, index) => {
          let className = 'choice learning-choice';
          if (retry.selectedIndex !== null) {
            if (index === question.answer) className += ' correct';
            else if (index === retry.selectedIndex) className += ' wrong';
          }
          const button = el('button', className);
          button.type = 'button';
          button.disabled = retry.selectedIndex !== null;
          button.dataset.testid = `learning-mistake-choice-${mistake.id}-${index}`;
          button.append(el('span', 'choice-key', keys[index] ?? String(index + 1)), el('span', 'learning-choice-text', choice));
          button.addEventListener('click', () => handlers.onRetrySelect(index));
          choices.append(button);
        });
        retryBox.append(choices);
        if (retry.selectedIndex !== null) {
          const result = retryMistake(question, retry.selectedIndex);
          if (result) {
            const box = el('div', `feedback learning-feedback ${result.correct ? 'good' : 'bad'}`);
            box.dataset.testid = `learning-mistake-feedback-${mistake.id}`;
            box.append(
              el('p', 'feedback-title', result.correct ? 'Correct!' : `Not quite. The correct answer is: ${result.correctAnswer}`),
              el('p', 'feedback-why', result.explanation),
            );
            retryBox.append(box);
            const again = el('button', 'btn btn-blue btn-small', 'Try again');
            again.type = 'button';
            again.dataset.testid = `learning-mistake-again-${mistake.id}`;
            again.addEventListener('click', () => handlers.onRetryAgain(mistake.id));
            retryBox.append(again);
          }
        }
      }
      card.append(retryBox);
    }

    list.append(card);
  }
  wrap.append(list);
  return wrap;
}
