import type { GameState } from '@/core/types';
import type { BankInfo } from '@/core/bankStore';
import { el } from './dom';

export interface ImportOutcome {
  ok: boolean;
  message: string;
}

export interface SettingsHandlers {
  onClose(): void;
  onToggleReducedMotion(on: boolean): void;
  onReplayTutorial(): void;
  onImportQuestions(text: string): ImportOutcome;
  onUseBuiltInQuestions(): ImportOutcome;
  onResetProgress(): void;
}

type TMessage = { text: string; tone: 'good' | 'bad' | 'info' } | null;

/** Settings overlay: reduced motion, tutorial replay, question bank import, reset progress. */
export class SettingsPanel {
  private readonly overlay: HTMLElement;
  private readonly panel: HTMLElement;
  private open = false;
  private confirming = false;
  private state: GameState | null = null;
  private bank: BankInfo | null = null;
  private message: TMessage = null;

  constructor(container: HTMLElement, private readonly handlers: SettingsHandlers) {
    this.overlay = el('div', 'overlay');
    this.overlay.hidden = true;
    this.panel = el('div', 'panel settings-panel');
    this.overlay.append(this.panel);
    this.overlay.addEventListener('pointerdown', (event) => {
      if (event.target === this.overlay) this.handlers.onClose();
    });
    container.append(this.overlay);
  }

  isOpen(): boolean {
    return this.open;
  }

  show(state: GameState, bank: BankInfo): void {
    this.open = true;
    this.confirming = false;
    this.message = null;
    this.state = state;
    this.bank = bank;
    this.renderPanel();
    this.overlay.hidden = false;
  }

  hide(): void {
    this.open = false;
    this.overlay.hidden = true;
  }

  /** Redraws the open panel with new state or bank info. */
  render(state: GameState, bank: BankInfo): void {
    this.state = state;
    this.bank = bank;
    if (!this.open) return;
    this.renderPanel();
  }

  /** Shows a result message inside the open panel. */
  showMessage(text: string, tone: 'good' | 'bad' | 'info'): void {
    this.message = { text, tone };
    if (this.open) this.renderPanel();
  }

  private renderPanel(): void {
    const state = this.state;
    const bank = this.bank;
    if (!state || !bank) return;
    this.panel.replaceChildren();

    // Header
    const header = el('div', 'panel-header');
    const titles = el('div');
    titles.append(
      el('h2', 'panel-title', 'Settings'),
      el('p', 'panel-sub', 'Changes save on this computer.'),
    );
    const close = el('button', 'close-btn', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.dataset.testid = 'settings-close';
    close.addEventListener('click', () => this.handlers.onClose());
    header.append(titles, close);

    const body = el('div', 'panel-body settings-body');

    // Reduced motion
    const motionRow = el('div', 'settings-row');
    const motionText = el('div', 'settings-text');
    const motionLabel = el('label', 'settings-label', 'Reduced motion');
    motionLabel.setAttribute('for', 'setting-reduced-motion');
    motionText.append(
      motionLabel,
      el('p', 'settings-desc', 'Turns off the slow camera sway that waits for input and shortens UI motion.'),
    );
    const checkWrap = el('label', 'switch');
    const checkbox = el('input');
    checkbox.type = 'checkbox';
    checkbox.id = 'setting-reduced-motion';
    checkbox.checked = state.settings.reducedMotion;
    checkbox.dataset.testid = 'settings-reduced-motion';
    checkbox.addEventListener('change', () => this.handlers.onToggleReducedMotion(checkbox.checked));
    checkWrap.append(checkbox, el('span', 'switch-track'));
    motionRow.append(motionText, checkWrap);
    body.append(motionRow);

    // Tutorial replay
    const tutorialRow = el('div', 'settings-row');
    const tutorialText = el('div', 'settings-text');
    tutorialText.append(
      el('div', 'settings-label', 'Welcome guide'),
      el('p', 'settings-desc', 'Show the 4-step guide again.'),
    );
    const tutorialBtn = el('button', 'btn btn-blue btn-small', 'Show guide');
    tutorialBtn.type = 'button';
    tutorialBtn.dataset.testid = 'settings-tutorial';
    tutorialBtn.addEventListener('click', () => this.handlers.onReplayTutorial());
    tutorialRow.append(tutorialText, tutorialBtn);
    body.append(tutorialRow);

    // Question bank
    const bankBox = el('div', 'settings-section');
    bankBox.append(el('h3', 'settings-heading', 'Question bank'));
    const sourceText = bank.custom
      ? `Current bank: imported file · ${bank.count} questions`
      : `Current bank: built-in · ${bank.count} questions`;
    const source = el('p', 'settings-bank-info', sourceText);
    source.dataset.testid = 'bank-source';
    bankBox.append(
      source,
      el(
        'p',
        'settings-desc',
        'Export a question file from Study Island Teacher, then import it here. The file is checked before it is used. Your progress is not changed.',
      ),
    );

    const bankActions = el('div', 'settings-actions');
    const fileInput = el('input');
    fileInput.type = 'file';
    fileInput.accept = '.json,application/json';
    fileInput.className = 'visually-hidden';
    fileInput.dataset.testid = 'settings-import-questions';
    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      void file
        .text()
        .then((text) => {
          const outcome = this.handlers.onImportQuestions(text);
          this.showMessage(outcome.message, outcome.ok ? 'good' : 'bad');
        })
        .catch(() => this.showMessage('The file could not be read.', 'bad'))
        .finally(() => {
          fileInput.value = '';
        });
    });
    const importLabel = el('label', 'btn btn-blue btn-small');
    importLabel.setAttribute('for', 'setting-import-file');
    importLabel.append(el('span', '', 'Import question file'));
    fileInput.id = 'setting-import-file';
    bankActions.append(importLabel, fileInput);

    if (bank.custom) {
      const resetBank = el('button', 'btn btn-blue btn-small', 'Use built-in questions');
      resetBank.type = 'button';
      resetBank.dataset.testid = 'bank-reset';
      resetBank.addEventListener('click', () => {
        const outcome = this.handlers.onUseBuiltInQuestions();
        this.showMessage(outcome.message, outcome.ok ? 'good' : 'bad');
      });
      bankActions.append(resetBank);
    }
    bankBox.append(bankActions);

    if (this.message) {
      const msg = el('p', `settings-message ${this.message.tone}`, this.message.text);
      msg.dataset.testid = 'import-message';
      msg.setAttribute('role', 'status');
      bankBox.append(msg);
    }
    body.append(bankBox);

    // Reset progress
    const danger = el('div', 'settings-section settings-danger');
    danger.append(el('h3', 'settings-heading', 'Reset progress'));
    danger.append(
      el(
        'p',
        'settings-desc',
        'Deletes the island, resources, buildings, decorations, learning progress (lessons, quizzes and mistake review) and quest progress on this computer. The imported question file is kept.',
      ),
    );
    if (this.confirming) {
      const confirmBox = el('div', 'confirm-box');
      confirmBox.dataset.testid = 'reset-confirm-box';
      confirmBox.append(el('p', 'confirm-text', 'Delete all progress? You cannot undo this.'));
      const buttons = el('div', 'settings-actions');
      const yes = el('button', 'btn btn-danger btn-small', 'Yes, delete everything');
      yes.type = 'button';
      yes.dataset.testid = 'reset-confirm';
      yes.addEventListener('click', () => this.handlers.onResetProgress());
      const cancel = el('button', 'btn btn-blue btn-small', 'Keep my island');
      cancel.type = 'button';
      cancel.dataset.testid = 'reset-cancel';
      cancel.addEventListener('click', () => {
        this.confirming = false;
        this.renderPanel();
      });
      buttons.append(cancel, yes);
      confirmBox.append(buttons);
      danger.append(confirmBox);
    } else {
      const reset = el('button', 'btn btn-danger btn-small', 'Reset progress');
      reset.type = 'button';
      reset.dataset.testid = 'reset-start';
      reset.addEventListener('click', () => {
        this.confirming = true;
        this.message = null;
        this.renderPanel();
      });
      danger.append(reset);
    }
    body.append(danger);

    // Footer
    const footer = el('div', 'panel-footer');
    const done = el('button', 'btn btn-green', 'Back to the island');
    done.type = 'button';
    done.dataset.testid = 'settings-done';
    done.addEventListener('click', () => this.handlers.onClose());
    footer.append(done);
    body.append(footer);

    this.panel.append(header, body);
  }
}
