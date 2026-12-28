import { MAX_BUILDING_LEVEL } from '@/core/balance';
import { buildingLevel, canAfford, costForLevel, purchaseBlocker } from '@/core/rules';
import type { BuildingDef, GameState, ResourceKey } from '@/core/types';
import { el } from './dom';
import { buildingIconSvg, iconSvg } from './icons';

export interface BuildingPanelHandlers {
  onUpgrade(id: BuildingDef['id']): void;
  onClose(): void;
}

const COST_KEYS: readonly ResourceKey[] = ['coins', 'wood', 'stone', 'gems'];

/** Info panel of one built building: level, description, next level and the upgrade button. */
export class BuildingPanel {
  private readonly overlay: HTMLElement;
  private readonly panel: HTMLElement;
  private def: BuildingDef | null = null;
  private open = false;

  constructor(container: HTMLElement, private readonly handlers: BuildingPanelHandlers) {
    this.overlay = el('div', 'overlay');
    this.overlay.hidden = true;
    this.panel = el('div', 'panel info-panel');
    this.overlay.append(this.panel);
    this.overlay.addEventListener('pointerdown', (event) => {
      if (event.target === this.overlay) this.handlers.onClose();
    });
    container.append(this.overlay);
  }

  isOpen(): boolean {
    return this.open;
  }

  show(state: GameState, def: BuildingDef): void {
    this.def = def;
    this.open = true;
    this.render(state);
    this.overlay.hidden = false;
  }

  hide(): void {
    this.open = false;
    this.overlay.hidden = true;
  }

  /** Redraws the open panel (for example after an upgrade). */
  render(state: GameState): void {
    const def = this.def;
    if (!this.open || !def) return;
    const current = buildingLevel(state, def);
    const maxed = current >= MAX_BUILDING_LEVEL;
    const nextLevel = Math.min(MAX_BUILDING_LEVEL, current + 1);
    const blocker = purchaseBlocker(state, def);
    const cost = maxed ? null : costForLevel(def.cost, nextLevel);
    const affordable = cost ? canAfford(state, cost) : false;

    this.panel.replaceChildren();

    const header = el('div', 'panel-header');
    const titleRow = el('div', 'info-title-row');
    const icon = el('span', 'info-icon');
    icon.innerHTML = buildingIconSvg(def.id);
    const titles = el('div');
    titles.append(el('h2', 'panel-title', def.name), el('p', 'panel-sub', def.fixed ? 'Landmark of the island' : `Level ${current} of ${MAX_BUILDING_LEVEL}`));
    titleRow.append(icon, titles);
    const close = el('button', 'close-btn', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.dataset.testid = 'info-close';
    close.addEventListener('click', () => this.handlers.onClose());
    header.append(titleRow, close);

    const body = el('div', 'panel-body');

    const levelRow = el('div', 'info-levels');
    levelRow.append(el('span', 'info-level-label', `Level ${current}`));
    const pips = el('span', 'build-levels');
    for (let i = 1; i <= MAX_BUILDING_LEVEL; i += 1) {
      pips.append(el('span', `level-pip${i <= current ? ' on' : ''}`));
    }
    levelRow.append(pips);
    body.append(levelRow);

    body.append(el('p', 'info-desc', def.desc));
    body.append(el('p', 'info-note', def.levelNotes[Math.min(MAX_BUILDING_LEVEL, current) - 1] ?? ''));

    const upgradeBox = el('div', 'info-upgrade');
    if (state.level < def.unlockLevel) {
      upgradeBox.append(el('p', 'info-status warn', `Unlocks at level ${def.unlockLevel}.`));
    } else if (maxed) {
      upgradeBox.append(el('p', 'info-status good', 'Top level reached. This building is complete!'));
    } else {
      upgradeBox.append(el('div', 'info-next-title', `Next: Level ${nextLevel}`));
      upgradeBox.append(el('p', 'info-note', def.levelNotes[nextLevel - 1] ?? ''));
      const costRow = el('div', 'build-cost info-cost');
      for (const key of COST_KEYS) {
        const amount = cost?.[key];
        if (!amount) continue;
        const chip = el('span', `cost-chip${state[key] < amount ? ' short' : ''}`);
        const chipIcon = el('span', 'res-icon');
        chipIcon.innerHTML = iconSvg(key);
        chip.append(chipIcon, el('span', '', String(amount)));
        costRow.append(chip);
      }
      upgradeBox.append(costRow);
      const needMore = blocker === 'cost';
      if (needMore) upgradeBox.append(el('p', 'info-status warn', 'Not enough resources yet. Study to earn more.'));
      const button = el('button', `btn ${affordable ? 'btn-green' : 'btn-blue'}`, `Upgrade to ${nextLevel}`);
      button.type = 'button';
      button.dataset.testid = 'info-upgrade';
      button.disabled = !affordable;
      button.addEventListener('click', () => this.handlers.onUpgrade(def.id));
      upgradeBox.append(button);
    }
    body.append(upgradeBox);

    const footer = el('div', 'panel-footer');
    const done = el('button', 'btn btn-blue', 'Back to the island');
    done.type = 'button';
    done.dataset.testid = 'info-done';
    done.addEventListener('click', () => this.handlers.onClose());
    footer.append(done);
    body.append(footer);

    this.panel.append(header, body);
  }
}
