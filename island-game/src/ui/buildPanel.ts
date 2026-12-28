import { MAX_BUILDING_LEVEL } from '@/core/balance';
import { buildingLevel, canAfford, costForLevel } from '@/core/rules';
import type { BuildingId, DecorId, GameState, ResourceKey } from '@/core/types';
import { BUILDING_DEFS } from '@/game/buildingDefs';
import { DECOR_DEFS } from '@/game/decorDefs';
import { el } from './dom';
import { buildingIconSvg, decorIconSvg, iconSvg } from './icons';

export interface BuildPanelHandlers {
  /** Start placement for a new building. */
  onPlace(id: BuildingId): void;
  /** Start placement for a decoration item. */
  onPlaceDecor(id: DecorId): void;
  /** Upgrade a built building. */
  onUpgrade(id: BuildingId): void;
  /** Open the info panel of a built building. */
  onInfo(id: BuildingId): void;
  onClose(): void;
}

const COST_KEYS: readonly ResourceKey[] = ['coins', 'wood', 'stone', 'gems'];

/** The build list. Shows every placeable building, its picture, level pips, cost and unlock state. */
export class BuildPanel {
  private readonly overlay: HTMLElement;
  private readonly list: HTMLElement;
  private focusId: BuildingId | null = null;
  private open = false;

  constructor(container: HTMLElement, private readonly handlers: BuildPanelHandlers) {
    this.overlay = el('div', 'overlay');
    this.overlay.hidden = true;

    const panel = el('div', 'panel build-panel');
    const header = el('div', 'panel-header');
    const titles = el('div');
    titles.append(
      el('h2', 'panel-title', 'Build & Upgrade'),
      el('p', 'panel-sub', 'Pick a building, then place it on a free spot of the island.'),
    );
    const close = el('button', 'close-btn', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.dataset.testid = 'build-close';
    close.addEventListener('click', () => this.handlers.onClose());
    header.append(titles, close);

    const body = el('div', 'panel-body');
    this.list = el('div', 'build-list');
    body.append(this.list);
    panel.append(header, body);
    this.overlay.append(panel);

    this.overlay.addEventListener('pointerdown', (event) => {
      if (event.target === this.overlay) this.handlers.onClose();
    });

    container.append(this.overlay);
  }

  isOpen(): boolean {
    return this.open;
  }

  show(state: GameState, focusId?: BuildingId): void {
    this.open = true;
    this.focusId = focusId ?? null;
    this.render(state);
    this.overlay.hidden = false;
    if (this.focusId) {
      const row = this.list.querySelector<HTMLElement>(`.build-row[data-row="${this.focusId}"]`);
      row?.scrollIntoView({ block: 'nearest' });
    }
  }

  hide(): void {
    this.open = false;
    this.overlay.hidden = true;
  }

  render(state: GameState): void {
    if (!this.open) return;
    this.list.replaceChildren();

    for (const def of BUILDING_DEFS) {
      if (def.fixed) continue;
      const current = buildingLevel(state, def);
      const locked = state.level < def.unlockLevel;
      const maxed = current >= MAX_BUILDING_LEVEL;
      const nextLevel = Math.min(MAX_BUILDING_LEVEL, current + 1);
      const cost = costForLevel(def.cost, nextLevel);
      const affordable = canAfford(state, cost);

      const row = el('div', `build-row${locked ? ' locked' : ''}${this.focusId === def.id ? ' focus' : ''}`);
      row.dataset.row = def.id;

      const icon = el('span', 'build-icon');
      icon.innerHTML = buildingIconSvg(def.id);
      row.append(icon);

      const info = el('div', 'build-info');
      const nameRow = el('div', 'build-name');
      nameRow.append(el('span', '', def.name));
      const pips = el('span', 'build-levels');
      for (let i = 1; i <= MAX_BUILDING_LEVEL; i += 1) {
        pips.append(el('span', `level-pip${i <= current ? ' on' : ''}`));
      }
      nameRow.append(pips);
      info.append(nameRow, el('div', 'build-desc', def.desc));

      const costRow = el('div', 'build-cost');
      if (!locked && !maxed) {
        for (const key of COST_KEYS) {
          const amount = cost[key];
          if (!amount) continue;
          const chip = el('span', `cost-chip${state[key] < amount ? ' short' : ''}`);
          const chipIcon = el('span', 'res-icon');
          chipIcon.innerHTML = iconSvg(key);
          chip.append(chipIcon, el('span', '', String(amount)));
          costRow.append(chip);
        }
      }
      info.append(costRow);
      row.append(info);

      const action = el('div', 'build-action');
      if (locked) {
        action.append(el('span', 'build-lock', `Unlocks at level ${def.unlockLevel}`));
      } else if (maxed) {
        action.append(el('span', 'build-lock', 'Top level reached'));
        const infoBtn = el('button', 'btn btn-small btn-blue', 'Info');
        infoBtn.type = 'button';
        infoBtn.dataset.info = def.id;
        infoBtn.addEventListener('click', () => this.handlers.onInfo(def.id));
        action.append(infoBtn);
      } else if (current === 0) {
        const button = el('button', `btn ${affordable ? 'btn-green' : 'btn-blue'}`, 'Place');
        button.type = 'button';
        button.dataset.place = def.id;
        button.disabled = !affordable;
        button.title = affordable ? `Place ${def.name} on the island` : 'Study to earn more resources first';
        button.addEventListener('click', () => this.handlers.onPlace(def.id));
        action.append(button);
      } else {
        const button = el('button', `btn ${affordable ? 'btn-green' : 'btn-blue'}`, `Upgrade to ${nextLevel}`);
        button.type = 'button';
        button.dataset.upgrade = def.id;
        button.disabled = !affordable;
        button.title = affordable ? `Upgrade ${def.name}` : 'Study to earn more resources first';
        button.addEventListener('click', () => this.handlers.onUpgrade(def.id));
        const infoBtn = el('button', 'btn btn-small btn-blue', 'Info');
        infoBtn.type = 'button';
        infoBtn.dataset.info = def.id;
        infoBtn.addEventListener('click', () => this.handlers.onInfo(def.id));
        action.append(button, infoBtn);
      }
      row.append(action);
      this.list.append(row);
    }

    // Decorations: placeable items without town bonus
    this.list.append(el('h3', 'build-section-title', 'Decorations'));
    this.list.append(el('p', 'build-section-sub', 'Small items for the island. They add beauty and give no town bonus.'));
    for (const def of DECOR_DEFS) {
      const locked = state.level < def.unlockLevel;
      const affordable = canAfford(state, def.cost);
      const placed = (state.decorations[def.id] ?? []).length;

      const row = el('div', `build-row decor-row${locked ? ' locked' : ''}`);
      row.dataset.row = `decor-${def.id}`;
      const icon = el('span', 'build-icon');
      icon.innerHTML = decorIconSvg(def.id);
      row.append(icon);

      const info = el('div', 'build-info');
      const nameRow = el('div', 'build-name');
      nameRow.append(el('span', '', def.name));
      if (placed > 0) nameRow.append(el('span', 'build-count', placed === 1 ? '1 placed' : `${placed} placed`));
      info.append(nameRow, el('div', 'build-desc', def.desc));

      const costRow = el('div', 'build-cost');
      if (!locked) {
        for (const key of COST_KEYS) {
          const amount = def.cost[key];
          if (!amount) continue;
          const chip = el('span', `cost-chip${state[key] < amount ? ' short' : ''}`);
          const chipIcon = el('span', 'res-icon');
          chipIcon.innerHTML = iconSvg(key);
          chip.append(chipIcon, el('span', '', String(amount)));
          costRow.append(chip);
        }
      }
      info.append(costRow);
      row.append(info);

      const action = el('div', 'build-action');
      if (locked) {
        action.append(el('span', 'build-lock', `Unlocks at level ${def.unlockLevel}`));
      } else {
        const button = el('button', `btn ${affordable ? 'btn-green' : 'btn-blue'}`, 'Place');
        button.type = 'button';
        button.dataset.placeDecor = def.id;
        button.disabled = !affordable;
        button.title = affordable ? `Place ${def.name} on the island` : 'Study to earn more resources first';
        button.addEventListener('click', () => this.handlers.onPlaceDecor(def.id));
        action.append(button);
      }
      row.append(action);
      this.list.append(row);
    }
  }
}
