import { el } from './dom';
import { buildFeaturePreview } from './featurePreview';
import { FEATURE_SCREENS, type PlaceholderFeatureId } from './featureScreens';
import { hudIconSvg } from './icons';

export interface FeaturePanelHandlers {
  onClose(): void;
}

/**
 * Reusable placeholder overlay for features that are not built yet (Game, League, Friends,
 * Club, Daily). It explains the feature, shows a layout preview and has a clear close/back
 * action. It is not modal over the game logic by itself: the controller decides when it can open.
 */
export class FeaturePanel {
  private readonly overlay: HTMLElement;
  private open = false;
  private currentId: PlaceholderFeatureId | null = null;

  constructor(container: HTMLElement, private readonly handlers: FeaturePanelHandlers) {
    this.overlay = el('div', 'overlay feature-overlay');
    this.overlay.hidden = true;
    this.overlay.dataset.testid = 'feature-layer';
    this.overlay.addEventListener('pointerdown', (event) => {
      if (event.target === this.overlay) this.handlers.onClose();
    });
    container.append(this.overlay);
  }

  isOpen(): boolean {
    return this.open;
  }

  current(): PlaceholderFeatureId | null {
    return this.currentId;
  }

  show(id: PlaceholderFeatureId): void {
    const def = FEATURE_SCREENS[id];
    this.open = true;
    this.currentId = id;
    this.render(def.id);
    this.overlay.hidden = false;
    this.overlay.querySelector<HTMLElement>('.feature-panel')?.focus({ preventScroll: true });
  }

  hide(): void {
    this.open = false;
    this.currentId = null;
    this.overlay.hidden = true;
  }

  private render(id: PlaceholderFeatureId): void {
    const def = FEATURE_SCREENS[id];
    const panel = el('div', `panel feature-panel tone-${def.tone}`);
    panel.dataset.featurePanel = id;
    panel.tabIndex = -1;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'feature-panel-title');

    // Header
    const header = el('div', 'panel-header feature-header');
    const headIcon = el('div', 'feature-head-icon');
    headIcon.innerHTML = hudIconSvg(def.icon);
    headIcon.setAttribute('aria-hidden', 'true');
    const headText = el('div', 'feature-head-text');
    const title = el('h2', 'panel-title feature-title', def.title);
    title.id = 'feature-panel-title';
    headText.append(title, el('p', 'panel-sub', def.tagline));
    const close = el('button', 'close-btn feature-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close and go back to the island');
    close.dataset.testid = 'feature-close';
    close.addEventListener('click', () => this.handlers.onClose());
    header.append(headIcon, headText, close);

    // Body
    const body = el('div', 'panel-body feature-body');

    const statusRow = el('div', 'feature-status-row');
    const badge = el('span', 'feature-badge');
    badge.dataset.testid = 'feature-status';
    badge.append(el('span', 'feature-badge-dot'), document.createTextNode(def.status));
    statusRow.append(badge, el('span', 'feature-preview-tag', 'Layout preview'));
    body.append(statusRow);

    const purposeSection = el('section', 'feature-section');
    purposeSection.append(
      el('h3', '', 'What it is for'),
      el('p', 'feature-purpose', def.purpose),
    );
    body.append(purposeSection);

    const previewSection = el('section', 'feature-section feature-preview-section');
    previewSection.append(el('h3', '', 'Layout preview'));
    previewSection.append(buildFeaturePreview(def.preview));
    previewSection.append(el('p', 'feature-preview-note', def.previewNote));
    body.append(previewSection);

    const plannedSection = el('section', 'feature-section');
    plannedSection.append(el('h3', '', 'Planned'));
    const list = el('ul', 'feature-planned');
    for (const item of def.planned) list.append(el('li', '', item));
    plannedSection.append(list);
    body.append(plannedSection);

    // Footer
    const footer = el('div', 'panel-footer feature-footer');
    footer.append(
      el('span', 'feature-footer-note', 'This screen is a preview. Study, Build and your island work as before.'),
    );
    const back = el('button', 'btn btn-blue feature-back-btn', 'Back to the island');
    back.type = 'button';
    back.dataset.testid = 'feature-back';
    back.addEventListener('click', () => this.handlers.onClose());
    footer.append(back);

    panel.append(header, body, footer);
    this.overlay.replaceChildren(panel);
  }
}
