import type { GameState, ResourceKey } from '@/core/types';
import { el } from './dom';
import { resourceArtSvg } from './icons';

const RESOURCES: readonly { key: ResourceKey; name: string }[] = [
  { key: 'coins', name: 'Coins' },
  { key: 'wood', name: 'Wood' },
  { key: 'stone', name: 'Stone' },
  { key: 'gems', name: 'Gems' },
];

/**
 * Top-right resource HUD. Each resource has its own illustrated holder (gold coin stack, log
 * stack, stone pile, glowing crystals) and the real value from the game state.
 */
export class ResourceHud {
  readonly element: HTMLElement;
  private readonly items = new Map<ResourceKey, { root: HTMLElement; value: HTMLElement; name: string }>();
  private readonly last = new Map<ResourceKey, number>();

  constructor() {
    const wrap = el('div', 'resource-tray');
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Resources');

    for (const { key, name } of RESOURCES) {
      const root = el('div', `resource-item ${key}`);
      root.dataset.key = key;
      root.dataset.testid = `resource-${key}`;

      const holder = el('span', 'res-holder');
      holder.setAttribute('aria-hidden', 'true');
      holder.innerHTML = resourceArtSvg(key);

      const meter = el('span', 'res-meter');
      const nameEl = el('span', 'res-name', name);
      const value = el('span', 'res-value', '0');
      meter.append(nameEl, value);

      root.append(holder, meter);
      root.setAttribute('aria-label', `${name}: 0`);
      wrap.append(root);
      this.items.set(key, { root, value, name });
    }

    this.element = wrap;
  }

  /** Updates the shown values. Increases bump the holder and float a "+N" pop; spends dip it. */
  setResources(state: GameState): void {
    for (const [key, item] of this.items) {
      const next = state[key];
      const previous = this.last.get(key);
      if (item.value.textContent !== String(next)) item.value.textContent = String(next);
      item.root.setAttribute('aria-label', `${item.name}: ${next}`);
      if (previous !== undefined) {
        if (next > previous) this.playGain(item.root, next - previous);
        else if (next < previous) this.playSpend(item.root);
      }
      this.last.set(key, next);
    }
  }

  private playGain(root: HTMLElement, delta: number): void {
    root.classList.remove('bump', 'spend');
    void root.offsetWidth;
    root.classList.add('bump');
    window.setTimeout(() => root.classList.remove('bump'), 460);

    root.querySelector('.res-pop')?.remove();
    const pop = el('span', 'res-pop', `+${delta}`);
    root.append(pop);
    window.setTimeout(() => pop.remove(), 920);
  }

  private playSpend(root: HTMLElement): void {
    root.classList.remove('bump', 'spend');
    void root.offsetWidth;
    root.classList.add('spend');
    window.setTimeout(() => root.classList.remove('spend'), 280);
  }
}
