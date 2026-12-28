import { townBonusPercent, xpForLevel } from '@/core/rules';
import type { GameState } from '@/core/types';
import { el } from './dom';

const STAR_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17l-5.9 3 1.2-6.5L2.5 8.9 9.1 8z" fill="#ffe15a" stroke="#a56b00" stroke-width="1.6" stroke-linejoin="round"/></svg>';

/** Top-left student level panel: badge, level, XP bar, XP numbers, town bonus and next unlock. */
export class LevelHud {
  readonly element: HTMLElement;
  private readonly levelNumber: HTMLElement;
  private readonly levelTitle: HTMLElement;
  private readonly xpBar: HTMLElement;
  private readonly xpFill: HTMLElement;
  private readonly xpLabel: HTMLElement;
  private readonly bonusLabel: HTMLElement;
  private readonly nextLabel: HTMLElement;
  private lastLevel: number | null = null;
  private levelUpTimer: number | null = null;

  constructor() {
    const card = el('div', 'level-hud');
    card.dataset.testid = 'level-panel';

    const badge = el('div', 'level-emblem');
    badge.dataset.testid = 'level-badge';
    this.levelNumber = el('span', 'level-number', '1');
    const star = el('span', 'level-star');
    star.innerHTML = STAR_SVG;
    badge.append(this.levelNumber, star);

    const info = el('div', 'level-info');
    const top = el('div', 'level-top');
    this.levelTitle = el('div', 'level-title', 'Level 1');
    this.xpLabel = el('div', 'xp-count', '0 / 60 XP');
    top.append(this.levelTitle, this.xpLabel);

    this.xpBar = el('div', 'xp-track');
    this.xpBar.setAttribute('role', 'progressbar');
    this.xpBar.setAttribute('aria-label', 'Experience to the next level');
    this.xpBar.setAttribute('aria-valuemin', '0');
    this.xpFill = el('div', 'xp-progress');
    this.xpBar.append(this.xpFill);

    const meta = el('div', 'level-meta');
    this.bonusLabel = el('div', 'level-bonus', 'Town bonus +20%');
    this.nextLabel = el('div', 'level-next', '');
    meta.append(this.bonusLabel, this.nextLabel);

    info.append(top, this.xpBar, meta);
    card.append(badge, info);
    this.element = card;
  }

  setState(state: GameState): void {
    const leveledUp = this.lastLevel !== null && state.level > this.lastLevel;
    this.lastLevel = state.level;
    this.levelNumber.textContent = String(state.level);
    this.levelTitle.textContent = `Level ${state.level}`;
    const need = xpForLevel(state.level);
    const ratio = Math.max(0, Math.min(1, state.xp / need));
    this.xpFill.style.width = `${Math.round(ratio * 100)}%`;
    this.xpLabel.textContent = `${state.xp} / ${need} XP`;
    this.xpBar.setAttribute('aria-valuemax', String(need));
    this.xpBar.setAttribute('aria-valuenow', String(Math.max(0, Math.min(need, state.xp))));
    this.xpBar.setAttribute('aria-valuetext', `${state.xp} of ${need} XP`);
    this.bonusLabel.textContent = `Town bonus +${townBonusPercent(state)}%`;
    if (leveledUp) this.playLevelUp();
  }

  /** Brief badge and card pop when the student reaches a new level. */
  private playLevelUp(): void {
    const card = this.element;
    card.classList.remove('level-up');
    void card.offsetWidth;
    card.classList.add('level-up');
    if (this.levelUpTimer !== null) window.clearTimeout(this.levelUpTimer);
    this.levelUpTimer = window.setTimeout(() => {
      card.classList.remove('level-up');
      this.levelUpTimer = null;
    }, 950);
  }

  /** Small line in the level card that shows the next unlock. */
  setNextUnlock(text: string): void {
    this.nextLabel.textContent = text;
  }
}
