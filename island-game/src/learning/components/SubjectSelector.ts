import { el } from '@/ui/dom';
import { topicsForSubject } from '../learning-data';
import { masteryLevel } from '../mastery-service';
import type { LearningProgressState, Subject } from '../types';

export interface SubjectSelectorHandlers {
  onSelect(subjectId: string): void;
}

/** Subject cards at the top of the Learn view. */
export function renderSubjectSelector(
  subjects: readonly Subject[],
  selectedId: string,
  progress: LearningProgressState,
  handlers: SubjectSelectorHandlers,
): HTMLElement {
  const wrap = el('div', 'learning-subjects');
  wrap.setAttribute('role', 'group');
  wrap.setAttribute('aria-label', 'English categories');

  for (const subject of subjects) {
    const topics = topicsForSubject(subject.id);
    const mastered = topics.filter((topic) => masteryLevel(progress.topics[topic.id]) === 'mastered').length;
    const active = subject.id === selectedId;
    const button = el('button', `learning-subject subject-${subject.id}${active ? ' active' : ''}`);
    button.type = 'button';
    button.dataset.subject = subject.id;
    button.dataset.testid = `learning-subject-${subject.id}`;
    button.setAttribute('aria-pressed', active ? 'true' : 'false');

    const badge = el('span', 'subject-badge', subject.badge);
    badge.setAttribute('aria-hidden', 'true');
    const text = el('span', 'subject-text');
    const title = el('span', 'subject-title', subject.title);
    const desc = el('span', 'subject-desc', subject.description);
    const count = el('span', 'subject-progress', `${mastered}/${topics.length} mastered`);
    text.append(title, desc, count);
    button.append(badge, text);
    button.addEventListener('click', () => handlers.onSelect(subject.id));
    wrap.append(button);
  }
  return wrap;
}
