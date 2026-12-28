import { el } from './dom';

export interface TutorialStep {
  title: string;
  text: string;
  icon: string;
  nextLabel: string;
}

const ICON_ATTRS = 'viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

export const TUTORIAL_CONTENT: TutorialStep[] = [
  {
    title: 'Welcome to Study Island!',
    text: 'This is your floating island. Learn new things, earn resources and build a town you like. This short guide shows you the buttons.',
    icon: `<svg ${ICON_ATTRS}><path d="M6 30c4-3 8-4 12-2l6 3 6-3c4-2 8-1 12 2"/><path d="M10 34c4 3 9 4 14 2 5 2 10 1 14-2"/><path d="M24 10l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg>`,
    nextLabel: 'Next',
  },
  {
    title: 'Study and earn',
    text: 'Press Study and pick a subject. Each round has 5 questions. A new question gives the full reward: coins, wood, stone and XP. A question you answered before gives a smaller practice reward. Press 1-4 or A-D to answer.',
    icon: `<svg ${ICON_ATTRS}><path d="M8 12c5-2 11-2 16 1 5-3 11-3 16-1v24c-5-2-11-2-16 1-5-3-11-3-16-1z"/><path d="M24 13v24"/><path d="M13 19h6M13 25h6M29 19h6M29 25h6"/></svg>`,
    nextLabel: 'Next',
  },
  {
    title: 'Build on the island',
    text: 'Press Build, choose a building and press Place. A green ring means the spot is free. A red ring means you cannot build there, and the bar at the bottom tells you why. Click a green spot to build.',
    icon: `<svg ${ICON_ATTRS}><path d="M8 24l16-12 16 12"/><path d="M12 22v16h24V22"/><path d="M20 38V28h8v10"/><path d="M36 10l4 4-3 3-4-4z"/></svg>`,
    nextLabel: 'Next',
  },
  {
    title: 'Upgrade and grow',
    text: 'Click a building to see its level and upgrade it up to level 3. Higher student levels open new buildings, areas and decorations. Press the gear button to open Settings at any time.',
    icon: `<svg ${ICON_ATTRS}><path d="M24 8l12 7v16l-12 7-12-7V15z"/><path d="M24 30V18"/><path d="M19 23l5-5 5 5"/></svg>`,
    nextLabel: 'Start playing',
  },
];

export interface TutorialHandlers {
  onNext(): void;
  onSkip(): void;
}

/** Welcome guide overlay. It is modal: the island HUD behind it does not take clicks. */
export class TutorialPanel {
  private readonly overlay: HTMLElement;
  private readonly panel: HTMLElement;
  private open = false;
  private step = 0;

  constructor(container: HTMLElement, private readonly handlers: TutorialHandlers) {
    this.overlay = el('div', 'overlay tutorial-overlay');
    this.overlay.hidden = true;
    this.overlay.dataset.testid = 'tutorial-layer';
    this.panel = el('div', 'panel tutorial-panel');
    this.overlay.append(this.panel);
    container.append(this.overlay);
  }

  isOpen(): boolean {
    return this.open;
  }

  currentStep(): number {
    return this.step;
  }

  show(step: number): void {
    this.open = true;
    this.step = Math.max(0, Math.min(TUTORIAL_CONTENT.length - 1, Math.floor(step)));
    this.render();
    this.overlay.hidden = false;
  }

  hide(): void {
    this.open = false;
    this.overlay.hidden = true;
  }

  private render(): void {
    const content = TUTORIAL_CONTENT[this.step]!;
    const total = TUTORIAL_CONTENT.length;
    this.panel.replaceChildren();

    const header = el('div', 'panel-header');
    const titles = el('div');
    titles.append(
      el('h2', 'panel-title', content.title),
      el('p', 'panel-sub', `Step ${this.step + 1} of ${total}`),
    );
    header.append(titles);

    const body = el('div', 'panel-body tutorial-body');
    const icon = el('div', 'tutorial-icon');
    icon.innerHTML = content.icon;
    body.append(icon, el('p', 'tutorial-text', content.text));

    const dots = el('div', 'tutorial-dots');
    dots.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < total; i += 1) dots.append(el('span', `tutorial-dot${i === this.step ? ' on' : ''}`));
    body.append(dots);

    const footer = el('div', 'panel-footer tutorial-footer');
    const skip = el('button', 'btn btn-blue tutorial-skip', this.step === total - 1 ? 'Close' : 'Skip guide');
    skip.type = 'button';
    skip.dataset.testid = 'tutorial-skip';
    skip.addEventListener('click', () => this.handlers.onSkip());
    const next = el('button', 'btn btn-green', content.nextLabel);
    next.type = 'button';
    next.dataset.testid = 'tutorial-next';
    next.addEventListener('click', () => this.handlers.onNext());
    footer.append(skip, next);
    body.append(footer);

    this.panel.append(header, body);
  }
}
