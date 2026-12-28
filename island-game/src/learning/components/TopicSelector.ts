import { el } from '@/ui/dom';
import { isTopicCompleted, masteryLevel } from '../mastery-service';
import { MASTERY_LABEL, type LearningProgressState, type LearningTopic, type Subject } from '../types';
import { DIFFICULTY_LABEL, scoreText } from './viewHelpers';

export interface TopicSelectorHandlers {
  onOpen(topicId: string): void;
  titleOf(topicId: string): string;
}

/** Topic cards for the selected subject, with mastery and quiz progress. */
export function renderTopicSelector(
  subject: Subject,
  topics: readonly LearningTopic[],
  progress: LearningProgressState,
  handlers: TopicSelectorHandlers,
): HTMLElement {
  const wrap = el('div', 'learning-topic-section');
  const head = el('div', 'learning-section-head');
  head.append(
    el('h3', 'learning-section-title', `${subject.title} topics`),
    el('span', 'learning-section-count', `${topics.length} topics`),
  );
  wrap.append(head);

  const list = el('div', 'learning-topics');
  for (const topic of topics) {
    const entry = progress.topics[topic.id];
    const mastery = masteryLevel(entry);
    const card = el('article', `learning-topic status-${mastery}`);
    card.dataset.topicId = topic.id;
    card.dataset.testid = `learning-topic-${topic.id}`;

    const top = el('div', 'learning-topic-head');
    const title = el('h4', 'learning-topic-title', topic.title);
    const badge = el('span', `mastery-badge mastery-${mastery}`, MASTERY_LABEL[mastery]);
    badge.dataset.testid = `learning-mastery-${topic.id}`;
    top.append(title, badge);

    const meta = el('div', 'learning-topic-meta');
    const difficulty = el('span', `difficulty-tag ${topic.difficulty}`, DIFFICULTY_LABEL[topic.difficulty]);
    const minutes = el('span', 'learning-meta-text', `${topic.estimatedMinutes} min lesson`);
    const quizCount = el('span', 'learning-meta-text', `${topic.quiz.length} quiz questions`);
    meta.append(difficulty, minutes, quizCount);

    const desc = el('p', 'learning-topic-desc', topic.description);
    card.append(top, meta, desc);

    if (topic.prerequisites && topic.prerequisites.length > 0) {
      const prereq = el(
        'p',
        'learning-prereq',
        `Recommended after: ${topic.prerequisites.map((id) => handlers.titleOf(id)).join(', ')}`,
      );
      card.append(prereq);
    }

    const progressLine = el('div', 'learning-topic-progress');
    progressLine.dataset.testid = `learning-topic-progress-${topic.id}`;
    if (!entry) {
      progressLine.textContent = 'Not started yet · Best score: -';
    } else if (entry.quizAttempts > 0) {
      const completeText = isTopicCompleted(entry) ? 'completed' : 'in progress';
      progressLine.textContent = `Lesson ${completeText} · Attempts: ${entry.quizAttempts} · Best: ${scoreText(entry.bestScore)} · Latest: ${scoreText(entry.latestScore)}`;
    } else {
      progressLine.textContent = entry.lessonCompleted
        ? 'Lesson completed · Quiz not tried yet'
        : 'Lesson started · Quiz not tried yet';
    }
    card.append(progressLine);

    const footer = el('div', 'learning-topic-footer');
    const open = el('button', 'btn btn-blue btn-small learning-open', entry?.lessonStarted ? 'Open lesson again' : 'Open lesson');
    open.type = 'button';
    open.dataset.testid = `learning-open-${topic.id}`;
    open.setAttribute('aria-label', `Open lesson: ${topic.title}`);
    open.addEventListener('click', () => handlers.onOpen(topic.id));
    footer.append(open);
    card.append(footer);
    list.append(card);
  }
  wrap.append(list);
  return wrap;
}
