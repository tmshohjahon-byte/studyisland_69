import type { Quest } from '@/game/quests/Quest';
import { el } from '../dom';

/**
 * Compact HUD tracker for active quests only. It is read-only and never shows available
 * or locked quests, so the island stays clear.
 */
export class QuestTracker {
  readonly element: HTMLElement;

  constructor(container: HTMLElement) {
    this.element = el('aside', 'quest-tracker');
    this.element.hidden = true;
    this.element.dataset.testid = 'quest-tracker';
    this.element.setAttribute('aria-label', 'Active quest tracker');
    container.append(this.element);
  }

  /** Draws the active quests and their objective progress. */
  render(quests: Quest[]): void {
    const active = quests.filter((quest) => quest.status === 'active');
    this.element.replaceChildren();
    if (active.length === 0) {
      this.element.hidden = true;
      return;
    }
    this.element.hidden = false;

    for (const quest of active) {
      const card = el('div', 'tracker-quest');
      card.dataset.questId = quest.id;
      card.dataset.testid = `tracker-quest-${quest.id}`;

      const title = el('div', 'tracker-quest-title');
      title.append(el('span', 'tracker-quest-tag', 'Quest'), el('span', 'tracker-quest-name', quest.title));
      card.append(title);

      const list = el('ul', 'tracker-objectives');
      for (const objective of quest.objectives) {
        const item = el('li', `tracker-objective${objective.completed ? ' done' : ''}`);
        item.dataset.objectiveId = objective.id;
        item.dataset.completed = objective.completed ? 'true' : 'false';
        item.dataset.testid = `tracker-objective-${quest.id}-${objective.id}`;

        const mark = el('span', 'tracker-mark', objective.completed ? '✓' : '○');
        mark.setAttribute('aria-hidden', 'true');
        const text = el('span', 'tracker-text', objective.description);
        const count = el('span', 'tracker-count', `${objective.currentAmount}/${objective.requiredAmount}`);
        item.append(mark, text, count);
        list.append(item);
      }
      card.append(list);
      this.element.append(card);
    }
  }
}
