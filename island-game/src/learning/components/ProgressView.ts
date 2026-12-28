import { el } from '@/ui/dom';
import { LEARNING_TOPICS, SUBJECTS, topicsForSubject } from '../learning-data';
import { masteryLevel, summarizeLearning } from '../mastery-service';
import { MASTERY_LABEL, type LearningProgressState } from '../types';
import { formatLearningTime, scoreText } from './viewHelpers';

export interface ProgressViewHandlers {
  onResetStart(): void;
  onResetCancel(): void;
  onResetConfirm(): void;
}

/** Learning progress summary, per-topic statistics and an explicit reset with confirmation. */
export function renderProgressView(
  progress: LearningProgressState,
  resetConfirming: boolean,
  handlers: ProgressViewHandlers,
): HTMLElement {
  const wrap = el('div', 'learning-progress');
  wrap.dataset.testid = 'learning-progress';
  const summary = summarizeLearning(progress, LEARNING_TOPICS);

  const stats = el('div', 'learning-stats');
  const addStat = (key: string, label: string, value: string): void => {
    const box = el('div', 'learning-stat');
    const val = el('span', 'learning-stat-value', value);
    val.dataset.testid = `learning-stat-${key}`;
    box.append(val, el('span', 'learning-stat-label', label));
    stats.append(box);
  };
  addStat('topics-started', 'Topics started', `${summary.topicsStarted}/${summary.totalTopics}`);
  addStat('topics-completed', 'Topics completed', `${summary.topicsCompleted}/${summary.totalTopics}`);
  addStat('lessons-completed', 'Lessons completed', `${summary.lessonsCompleted}/${summary.totalTopics}`);
  addStat('topics-mastered', 'Topics mastered', `${summary.topicsMastered}/${summary.totalTopics}`);
  addStat('quiz-attempts', 'Quiz attempts', String(summary.quizAttempts));
  addStat('best-score', 'Best quiz score', scoreText(summary.bestScore));
  addStat('latest-score', 'Latest quiz score', scoreText(summary.latestScore));
  addStat('correct-answers', 'Correct answers', String(summary.correctAnswers));
  addStat('incorrect-answers', 'Incorrect answers', String(summary.incorrectAnswers));
  wrap.append(stats);

  wrap.append(
    el(
      'p',
      'learning-hint',
      'Mastery levels: Not Started → Learning → Practicing → Mastered. A topic is Mastered when your best quiz score is at least 80%. A topic is completed when you finish its lesson and try its quiz.',
    ),
  );

  const list = el('div', 'learning-progress-list');
  for (const subject of SUBJECTS) {
    const group = el('section', 'learning-progress-group');
    group.append(el('h4', 'learning-progress-subject', subject.title));
    for (const topic of topicsForSubject(subject.id)) {
      const entry = progress.topics[topic.id];
      const mastery = masteryLevel(entry);
      const row = el('div', `learning-progress-row status-${mastery}`);
      row.dataset.testid = `learning-progress-topic-${topic.id}`;
      const top = el('div', 'learning-progress-row-head');
      top.append(
        el('span', 'learning-progress-topic', topic.title),
        el('span', `mastery-badge mastery-${mastery}`, MASTERY_LABEL[mastery]),
      );
      const facts = el(
        'p',
        'learning-progress-facts',
        entry
          ? `Lesson: ${entry.lessonCompleted ? 'Completed' : 'Started'} · Attempts: ${entry.quizAttempts} · Best: ${scoreText(entry.bestScore)} · Latest: ${scoreText(entry.latestScore)} · Correct: ${entry.correctAnswers} · Incorrect: ${entry.incorrectAnswers} · Last attempt: ${formatLearningTime(entry.lastAttemptAt)}`
          : 'Not started · Lesson: Not started · Attempts: 0 · Best: - · Latest: - · Correct: 0 · Incorrect: 0',
      );
      row.append(top, facts);
      group.append(row);
    }
    list.append(group);
  }
  wrap.append(list);

  const danger = el('section', 'learning-reset');
  danger.append(el('h4', 'learning-block-title', 'Reset learning progress'));
  danger.append(
    el(
      'p',
      'learning-hint',
      'Deletes lessons, quiz attempts, mastery and mistake review saved in this browser. Your island progress and quests are not changed.',
    ),
  );
  if (resetConfirming) {
    const box = el('div', 'confirm-box learning-reset-box');
    box.dataset.testid = 'learning-reset-box';
    box.append(el('p', 'confirm-text', 'Reset all learning progress? You cannot undo this.'));
    const actions = el('div', 'learning-reset-actions');
    const cancel = el('button', 'btn btn-blue btn-small', 'Cancel');
    cancel.type = 'button';
    cancel.dataset.testid = 'learning-reset-cancel';
    cancel.addEventListener('click', () => handlers.onResetCancel());
    const confirm = el('button', 'btn btn-danger btn-small', 'Yes, reset learning');
    confirm.type = 'button';
    confirm.dataset.testid = 'learning-reset-confirm';
    confirm.addEventListener('click', () => handlers.onResetConfirm());
    actions.append(cancel, confirm);
    box.append(actions);
    danger.append(box);
  } else {
    const start = el('button', 'btn btn-danger btn-small learning-reset-start', 'Reset learning progress');
    start.type = 'button';
    start.dataset.testid = 'learning-reset-start';
    start.addEventListener('click', () => handlers.onResetStart());
    danger.append(start);
  }
  wrap.append(danger);
  return wrap;
}
