import { el } from './dom';
import { hudIconSvg, type HudIconKind } from './icons';

export interface ActionBarHandlers {
  onStudy(): void;
  onQuest(): void;
  onBuild(): void;
}

function makeActionButton(
  className: string,
  testId: string,
  icon: HudIconKind,
  label: string,
  sub: string | null,
  ariaLabel: string,
): HTMLButtonElement {
  const button = el('button', `action-btn ${className}`);
  button.type = 'button';
  button.dataset.testid = testId;
  button.setAttribute('aria-label', ariaLabel);

  const iconNode = el('span', 'btn-icon');
  iconNode.innerHTML = hudIconSvg(icon);
  iconNode.setAttribute('aria-hidden', 'true');

  const text = el('span', 'btn-text');
  text.append(el('span', 'btn-label', label));
  if (sub) text.append(el('span', 'btn-sub', sub));

  button.append(iconNode, text);
  return button;
}

/** Bottom action buttons: Study (left), Quest (next to Study) and Build (right). */
export class ActionBar {
  readonly element: HTMLElement;

  constructor(handlers: ActionBarHandlers) {
    const layer = el('div', 'action-layer');

    const left = el('div', 'action-left');

    const study = makeActionButton(
      'action-study',
      'study-btn',
      'study',
      'Study',
      'Start a round',
      'Study: start a round of questions',
    );
    study.addEventListener('click', () => handlers.onStudy());

    const quest = makeActionButton('action-quest', 'quest-btn', 'quest', 'Quest', null, 'Quests: open the quest panel');
    quest.addEventListener('click', () => handlers.onQuest());

    left.append(study, quest);

    const build = makeActionButton(
      'action-build',
      'build-btn',
      'build',
      'Build',
      'Grow your island',
      'Build: open the build panel',
    );
    build.addEventListener('click', () => handlers.onBuild());

    layer.append(left, build);
    this.element = layer;
  }
}
