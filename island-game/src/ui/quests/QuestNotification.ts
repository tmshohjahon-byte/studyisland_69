import { el } from '../dom';
import { hudIconSvg } from '../icons';

export type QuestNoticeKind = 'accepted' | 'objective' | 'quest' | 'unlock';

export interface QuestNotice {
  kind: QuestNoticeKind;
  /** Stable key used to avoid repeated identical notices. */
  key: string;
  title: string;
  detail: string;
}

const SHOW_MS = 3400;
const OUT_MS = 300;
const DEDUPE_MS = 5000;
const MAX_VISIBLE = 3;

/**
 * Brief non-blocking quest notifications shown in the HUD toast area.
 * They never take pointer input and repeated identical notices are suppressed.
 */
export class QuestNotification {
  private readonly lastShown = new Map<string, number>();

  constructor(private readonly host: HTMLElement) {}

  /** Shows one notice. Returns false when the same notice was shown very recently. */
  show(notice: QuestNotice): boolean {
    const now = performance.now();
    for (const [key, at] of this.lastShown) {
      if (now - at > DEDUPE_MS * 4) this.lastShown.delete(key);
    }
    const last = this.lastShown.get(notice.key);
    if (last !== undefined && now - last < DEDUPE_MS) return false;
    if (this.host.querySelector(`[data-notice-key="${cssEscape(notice.key)}"]`)) return false;
    this.lastShown.set(notice.key, now);

    const node = el('div', `toast quest-notification kind-${notice.kind}`);
    node.dataset.testid = 'quest-notification';
    node.dataset.kind = notice.kind;
    node.dataset.noticeKey = notice.key;
    node.setAttribute('role', 'status');

    const icon = el('span', 'qn-icon');
    icon.innerHTML = hudIconSvg('quest');
    icon.setAttribute('aria-hidden', 'true');
    const text = el('span', 'qn-text');
    text.append(el('strong', 'qn-title', notice.title), el('span', 'qn-detail', notice.detail));
    node.append(icon, text);
    this.host.append(node);

    const current = [...this.host.querySelectorAll<HTMLElement>('.quest-notification')];
    while (current.length > MAX_VISIBLE) current.shift()?.remove();

    window.setTimeout(() => {
      node.classList.add('out');
      window.setTimeout(() => node.remove(), OUT_MS);
    }, SHOW_MS);
    return true;
  }

  /** Removes all notices and forgetting dedupe keys (used by reset). */
  clear(): void {
    this.lastShown.clear();
    for (const node of this.host.querySelectorAll('.quest-notification')) node.remove();
  }
}

function cssEscape(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') return CSS.escape(value);
  return value.replace(/["\\]/g, '\\$&');
}
