import type { Quest } from '@/game/quests/Quest';
import { el } from '../dom';
import { hudIconSvg } from '../icons';
import { renderQuestCard } from './QuestCard';

export interface QuestPanelHandlers {
  onAccept(questId: string): void;
  onClose(): void;
}

const STATUS_ORDER: Record<Quest['status'], number> = {
  active: 0,
  available: 1,
  locked: 2,
  completed: 3,
};

/** Quest Panel overlay: all quests, their status, objectives, progress and Accept buttons. */
export class QuestPanel {
  private readonly overlay: HTMLElement;
  private readonly panel: HTMLElement;
  private open = false;
  private quests: Quest[] = [];

  constructor(container: HTMLElement, private readonly handlers: QuestPanelHandlers) {
    this.overlay = el('div', 'overlay quest-overlay');
    this.overlay.hidden = true;
    this.overlay.dataset.testid = 'quest-layer';
    this.overlay.addEventListener('pointerdown', (event) => {
      if (event.target === this.overlay) this.handlers.onClose();
    });
    this.panel = el('div', 'panel quest-panel');
    this.panel.dataset.featurePanel = 'quest';
    this.panel.dataset.testid = 'quest-panel';
    this.panel.tabIndex = -1;
    this.panel.setAttribute('role', 'dialog');
    this.panel.setAttribute('aria-modal', 'true');
    this.panel.setAttribute('aria-labelledby', 'quest-panel-title');
    this.overlay.append(this.panel);
    container.append(this.overlay);
  }

  isOpen(): boolean {
    return this.open;
  }

  show(quests: Quest[]): void {
    this.open = true;
    this.quests = quests;
    this.renderPanel();
    this.overlay.hidden = false;
    this.overlay.querySelector<HTMLElement>('.quest-panel')?.focus({ preventScroll: true });
  }

  /** Updates the open panel without closing it (used after accepting or progressing). */
  render(quests: Quest[]): void {
    this.quests = quests;
    if (!this.open) return;
    this.renderPanel();
  }

  hide(): void {
    this.open = false;
    this.overlay.hidden = true;
  }

  private renderPanel(): void {
    this.panel.replaceChildren();
    const sorted = [...this.quests].sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);
    const activeCount = this.quests.filter((quest) => quest.status === 'active').length;
    const completedCount = this.quests.filter((quest) => quest.status === 'completed').length;
    const availableCount = this.quests.filter((quest) => quest.status === 'available').length;

    // Header
    const header = el('div', 'panel-header');
    const headIcon = el('div', 'quest-head-icon');
    headIcon.innerHTML = hudIconSvg('quest');
    headIcon.setAttribute('aria-hidden', 'true');
    const titles = el('div', 'quest-head-text');
    const title = el('h2', 'panel-title', 'Quests');
    title.id = 'quest-panel-title';
    titles.append(title, el('p', 'panel-sub', 'Short adventures on Study Island.'));
    const close = el('button', 'close-btn quest-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close quests and go back to the island');
    close.dataset.testid = 'quest-close';
    close.addEventListener('click', () => this.handlers.onClose());
    header.append(headIcon, titles, close);

    // Body
    const body = el('div', 'panel-body quest-body');
    const summary = el(
      'div',
      'quest-summary',
      `Active: ${activeCount} · Available: ${availableCount} · Completed: ${completedCount}`,
    );
    summary.dataset.testid = 'quest-summary';
    body.append(summary);

    if (sorted.length === 0) {
      const empty = el('div', 'quest-empty');
      empty.dataset.testid = 'quest-empty';
      empty.append(
        el('strong', '', 'No quests yet'),
        el('p', '', 'New adventures will appear here when they are ready.'),
      );
      body.append(empty);
    } else {
      const list = el('div', 'quest-list');
      for (const quest of sorted) {
        list.append(
          renderQuestCard(quest, {
            onAccept: (id) => this.handlers.onAccept(id),
            titleOf: (id) => this.quests.find((item) => item.id === id)?.title ?? 'another quest',
          }),
        );
      }
      body.append(list);
    }

    // Footer
    const footer = el('div', 'panel-footer quest-panel-footer');
    footer.append(
      el('span', 'quest-footer-note', 'Quest progress is saved in this browser only. It is not cloud sync.'),
    );
    const back = el('button', 'btn btn-blue quest-back', 'Back to the island');
    back.type = 'button';
    back.dataset.testid = 'quest-back';
    back.addEventListener('click', () => this.handlers.onClose());
    footer.append(back);

    this.panel.append(header, body, footer);
  }
}
