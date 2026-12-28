import type { GameState } from '@/core/types';
import { ActionBar, type ActionBarHandlers } from './actionButtons';
import { el } from './dom';
import type { FeatureId } from './featureScreens';
import { hudIconSvg } from './icons';
import { LevelHud } from './levelHud';
import { NavRail } from './navRail';
import { ResourceHud } from './resourceHud';

export interface HudHandlers extends ActionBarHandlers {
  onCancelPlacement(): void;
  onSettings(): void;
  onNavigate(id: FeatureId): void;
}

export type ToastTone = 'info' | 'good' | 'warn';

const HINT_SHOW_MS = 12000;

/**
 * Game HUD: level panel, resource holders, navigation rail, action buttons, placement bar, tips
 * and toasts. Each part lives in its own component and is composed here.
 */
export class Hud {
  private readonly level = new LevelHud();
  private readonly resources = new ResourceHud();
  private readonly nav: NavRail;
  private readonly tip: HTMLElement;
  private readonly hint: HTMLElement;
  private readonly placementBar: HTMLElement;
  private readonly placementText: HTMLElement;
  private readonly placementState: HTMLElement;
  private readonly toastLayer: HTMLElement;
  private hintTimer: number | null = null;

  constructor(container: HTMLElement, handlers: HudHandlers) {
    const hud = el('div', 'hud');

    // Settings gear, top-left corner next to the level panel.
    const settings = el('button', 'hud-gear');
    settings.type = 'button';
    settings.title = 'Settings';
    settings.setAttribute('aria-label', 'Settings');
    settings.dataset.testid = 'settings-btn';
    settings.innerHTML = hudIconSvg('gear');
    settings.addEventListener('click', () => handlers.onSettings());

    this.nav = new NavRail({ onOpen: (id) => handlers.onNavigate(id) });
    const actions = new ActionBar({
      onStudy: handlers.onStudy,
      onQuest: handlers.onQuest,
      onBuild: handlers.onBuild,
    });

    hud.append(settings, this.level.element, this.resources.element, this.nav.element, actions.element);

    // Hover tip and control hint
    this.tip = el('div', 'hud-tip');
    hud.append(this.tip);
    this.hint = el(
      'div',
      'hud-hint',
      'Drag to rotate · Scroll to zoom · Click a glowing spot to build · Double-click to reset the view',
    );
    hud.append(this.hint);

    // Placement bar
    this.placementBar = el('div', 'placement-bar');
    this.placementBar.hidden = true;
    this.placementText = el('span', 'placement-text', '');
    this.placementState = el('span', 'placement-state', '');
    this.placementState.dataset.testid = 'placement-state';
    this.placementState.setAttribute('role', 'status');
    const cancel = el('button', 'placement-cancel', 'Cancel');
    cancel.type = 'button';
    cancel.dataset.testid = 'placement-cancel';
    cancel.addEventListener('click', () => handlers.onCancelPlacement());
    this.placementBar.append(this.placementText, this.placementState, cancel);
    hud.append(this.placementBar);

    this.toastLayer = el('div', 'toast-layer');
    this.toastLayer.setAttribute('aria-live', 'polite');
    hud.append(this.toastLayer);

    container.append(hud);
  }

  setState(state: GameState): void {
    this.level.setState(state);
    this.resources.setResources(state);
  }

  /** Shared HUD toast area, also used by quest notifications so they stay visible. */
  toastHost(): HTMLElement {
    return this.toastLayer;
  }

  /** Small line in the level card that shows the next unlock. */
  setNextUnlock(text: string): void {
    this.level.setNextUnlock(text);
  }

  /** Highlights the navigation button of the open feature panel (null clears it). */
  setActiveFeature(id: FeatureId | null): void {
    this.nav.setActive(id);
  }

  toast(text: string, tone: ToastTone = 'info'): void {
    const node = el('div', `toast ${tone}`, text);
    this.toastLayer.append(node);
    while (this.toastLayer.children.length > 4) {
      this.toastLayer.firstElementChild?.remove();
    }
    window.setTimeout(() => {
      node.classList.add('out');
      window.setTimeout(() => node.remove(), 340);
    }, 3200);
  }

  setTip(text: string | null): void {
    if (text) {
      this.tip.textContent = text;
      this.tip.classList.add('show');
    } else {
      this.tip.classList.remove('show');
    }
  }

  /** Shows or hides the placement bar while a building or decoration is being placed. */
  setPlacement(active: boolean, name = ''): void {
    this.placementBar.hidden = !active;
    this.hint.style.display = active ? 'none' : '';
    if (active) {
      this.placementText.textContent = `Placing ${name}:`;
      this.setPlacementState(true, '');
      this.setTip(null);
    }
  }

  /**
   * Text state of the current spot. Valid and invalid spots are told with words,
   * not only with the ring color.
   */
  setPlacementState(valid: boolean, reason: string): void {
    this.placementBar.classList.toggle('invalid', !valid);
    this.placementBar.classList.toggle('valid', valid);
    this.placementState.textContent = valid
      ? 'Spot is free. Click to place.'
      : `Cannot place here: ${reason} Click another spot or Cancel.`;
  }

  /** Slowly hides the control hint after the player had time to read it. */
  fadeHint(): void {
    if (this.hintTimer !== null) return;
    this.hintTimer = window.setTimeout(() => {
      this.hint.classList.add('fade');
      this.hintTimer = null;
    }, HINT_SHOW_MS);
  }
}
