import { el } from './dom';
import { NAV_ITEMS, NAV_ORDER, type FeatureId } from './featureScreens';
import { hudIconSvg } from './icons';

export interface NavRailHandlers {
  onOpen(id: FeatureId): void;
}

/** Left-side navigation rail: Game, Learning, League, Friends, Club and Daily. */
export class NavRail {
  readonly element: HTMLElement;
  private readonly buttons = new Map<FeatureId, HTMLButtonElement>();

  constructor(handlers: NavRailHandlers) {
    const nav = el('nav', 'nav-rail');
    nav.setAttribute('aria-label', 'Study Island menu');

    for (const id of NAV_ORDER) {
      const def = NAV_ITEMS[id];
      const button = el('button', `nav-btn nav-${id}`);
      button.type = 'button';
      button.dataset.feature = id;
      button.dataset.testid = `nav-${id}`;
      button.title = `${def.title}: ${def.tagline}`;
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-expanded', 'false');

      const icon = el('span', 'nav-icon');
      icon.innerHTML = hudIconSvg(def.icon);
      icon.setAttribute('aria-hidden', 'true');
      button.append(icon, el('span', 'nav-label', def.label));
      button.addEventListener('click', () => handlers.onOpen(id));

      nav.append(button);
      this.buttons.set(id, button);
    }

    this.element = nav;
  }

  /** Marks the button of the open feature panel (null clears all marks). */
  setActive(id: FeatureId | null): void {
    for (const [key, button] of this.buttons) {
      const on = key === id;
      button.classList.toggle('active', on);
      button.setAttribute('aria-expanded', on ? 'true' : 'false');
    }
  }
}
