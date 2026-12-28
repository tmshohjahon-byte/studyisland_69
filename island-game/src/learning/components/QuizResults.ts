import { el } from '@/ui/dom';
import { masteryLevel } from '../mastery-service';
import { MASTERY_LABEL, type LearningTopic, type QuizResult, type TopicProgress } from '../types';
import { scoreText } from './viewHelpers';

export interface QuizResultsHandlers {
  onRetry(): void;
  onBack(): void;
  onMistakes(): void;
}

/** Final quiz score, mastery status, short answer review and Retry / Back controls. */
export function renderQuizResults(
  topic: LearningTopic,
  result: QuizResult,
  progress: TopicProgress | undefined,
  handlers: QuizResultsHandlers,
): HTMLElement {
  const wrap = el('div', 'learning-results');
  wrap.dataset.testid = 'learning-results';
  wrap.dataset.topicId = topic.id;

  const mastery = masteryLevel(progress);
  const headline =
    mastery === 'mastered' ? 'Topic mastered!' : result.scorePercent >= 60 ? 'Good progress!' : 'Keep practicing!';

  const score = el('div', 'summary-score learning-score');
  const circle = el('div', 'summary-circle', `${result.correct}/${result.total}`);
  const summary = el('div', 'learning-score-text');
  const heading = el('h3', 'quiz-question', headline);
  const scoreLine = el(
    'p',
    'feedback-why learning-score-line',
    `You answered ${result.correct} of ${result.total} correctly (${result.scorePercent}%). Best score: ${scoreText(progress?.bestScore ?? result.scorePercent)} · Latest: ${scoreText(progress?.latestScore ?? result.scorePercent)}.`,
  );
  scoreLine.dataset.testid = 'learning-result-score';
  summary.append(heading, scoreLine);
  score.append(circle, summary);
  wrap.append(score);

  const masteryRow = el('div', 'learning-result-mastery-row');
  const masteryBadge = el('span', `mastery-badge mastery-${mastery}`, MASTERY_LABEL[mastery]);
  masteryBadge.dataset.testid = 'learning-result-mastery';
  const masteryNote = el(
    'p',
    'learning-result-note',
    mastery === 'mastered'
      ? 'Great work! Your best quiz score is at least 80%, so this topic is Mastered.'
      : 'Reach at least 80% on your best quiz to master this topic. You can retry as often as you like.',
  );
  masteryRow.append(masteryBadge, masteryNote);
  wrap.append(masteryRow);

  const review = el('section', 'learning-block learning-result-review');
  review.append(el('h4', 'learning-block-title', 'This attempt'));
  const list = el('ul', 'learning-result-list');
  result.answers.forEach((answer, index) => {
    const question = topic.quiz.find((item) => item.id === answer.questionId);
    const item = el('li', `learning-result-item ${answer.correct ? 'correct' : 'wrong'}`);
    item.dataset.testid = `learning-result-answer-${index}`;
    const mark = el('span', 'learning-result-mark', answer.correct ? '✓' : '✕');
    mark.setAttribute('aria-hidden', 'true');
    const body = el('div', 'learning-result-body');
    body.append(el('span', 'learning-result-question', question?.text ?? answer.questionId));
    if (!answer.correct && question) {
      body.append(el('span', 'learning-result-wrong', `Correct answer: ${question.choices[question.answer] ?? ''}. Saved to Mistake Review.`));
    }
    item.append(mark, body);
    list.append(item);
  });
  review.append(list);
  wrap.append(review);

  const footer = el('div', 'panel-footer learning-results-footer');
  if (result.incorrect > 0) {
    const mistakes = el('button', 'btn btn-blue', 'Review mistakes');
    mistakes.type = 'button';
    mistakes.dataset.testid = 'learning-go-mistakes';
    mistakes.addEventListener('click', () => handlers.onMistakes());
    footer.append(mistakes);
  }
  const back = el('button', 'btn btn-blue', 'Back to topics');
  back.type = 'button';
  back.dataset.testid = 'learning-topics-back';
  back.addEventListener('click', () => handlers.onBack());
  const retry = el('button', 'btn btn-green', 'Retry quiz');
  retry.type = 'button';
  retry.dataset.testid = 'learning-retry';
  retry.addEventListener('click', () => handlers.onRetry());
  footer.append(back, retry);
  wrap.append(footer);
  return wrap;
}
