import { QUEST_STATUS_LABEL, type Quest, type QuestObjective, type QuestStatus } from '@/game/quests/Quest';
import { el } from '../dom';
import { hudIconSvg } from '../icons';

export interface QuestCardHandlers {
  onAccept(questId: string): void;
  /** Title of another quest (used to explain a locked prerequisite). */
  titleOf(questId: string): string;
}

const STATUS_LABEL: Record<QuestStatus, string> = {
  locked: QUEST_STATUS_LABEL.locked,
  available: 'Available to accept',
  active: 'Active',
  completed: 'Completed',
};

function renderObjective(objective: QuestObjective, questId: string): HTMLElement {
  const item = el('li', `quest-objective${objective.completed ? ' done' : ''}`);
  item.dataset.objectiveId = objective.id;
  item.dataset.completed = objective.completed ? 'true' : 'false';

  const mark = el('span', 'quest-obj-mark', objective.completed ? '✓' : '○');
  mark.setAttribute('aria-hidden', 'true');

  const text = el('span', 'quest-obj-text', objective.description);
  const count = el('span', 'quest-obj-count', `${objective.currentAmount}/${objective.requiredAmount}`);
  count.dataset.testid = `quest-progress-${questId}-${objective.id}`;
  count.setAttribute('aria-label', `${objective.currentAmount} of ${objective.requiredAmount}`);

  item.append(mark, text, count);
  return item;
}

/** One quest card inside the Quest Panel: status, description, objectives and its action. */
export function renderQuestCard(quest: Quest, handlers: QuestCardHandlers): HTMLElement {
  const card = el('article', `quest-card status-${quest.status}`);
  card.dataset.questId = quest.id;
  card.dataset.status = quest.status;
  card.dataset.testid = `quest-card-${quest.id}`;

  const head = el('div', 'quest-card-head');
  const icon = el('span', 'quest-card-icon');
  icon.innerHTML = hudIconSvg('quest');
  icon.setAttribute('aria-hidden', 'true');

  const titles = el('div', 'quest-card-titles');
  const title = el('h3', 'quest-card-title', quest.title);
  titles.append(title);
  const badge = el('span', `quest-status-badge status-${quest.status}`, STATUS_LABEL[quest.status]);
  badge.dataset.testid = `quest-status-${quest.id}`;
  head.append(icon, titles, badge);

  const desc = el('p', 'quest-desc', quest.description);
  card.append(head, desc);

  if (quest.status === 'locked' && quest.prerequisites.length > 0) {
    const names = quest.prerequisites.map((id) => `"${handlers.titleOf(id)}"`).join(', ');
    const note = el('p', 'quest-locked-note', `Locked. Complete ${names} first.`);
    note.dataset.testid = `quest-locked-${quest.id}`;
    card.append(note);
  }

  const list = el('ul', 'quest-objectives');
  list.setAttribute('aria-label', `Objectives for ${quest.title}`);
  for (const objective of quest.objectives) list.append(renderObjective(objective, quest.id));
  card.append(list);

  const footer = el('div', 'quest-card-footer');
  if (quest.status === 'available') {
    const hint = el('span', 'quest-footer-hint', 'Ready when you are.');
    const accept = el('button', 'btn btn-green btn-small quest-accept', 'Accept Quest');
    accept.type = 'button';
    accept.dataset.testid = `quest-accept-${quest.id}`;
    accept.setAttribute('aria-label', `Accept quest: ${quest.title}`);
    accept.addEventListener('click', () => handlers.onAccept(quest.id));
    footer.append(hint, accept);
  } else if (quest.status === 'active') {
    footer.append(el('span', 'quest-state-tag active', 'Active — follow the HUD tracker'));
  } else if (quest.status === 'completed') {
    footer.append(el('span', 'quest-state-tag completed', 'Completed ✓'));
  } else {
    footer.append(el('span', 'quest-state-tag locked', 'Locked'));
  }
  card.append(footer);
  return card;
}
