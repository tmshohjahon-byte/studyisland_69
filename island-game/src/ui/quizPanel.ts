import { topicName } from '@/core/questions';
import type { Difficulty, Question } from '@/core/types';
import { el } from './dom';
import { iconSpan, type IconKind } from './icons';

export interface QuizFeedbackData {
  question: Question;
  index: number;
  total: number;
  chosen: number;
  rewardText: string;
  isLast: boolean;
  /** True when the question was answered correctly before (practice reward). */
  practice: boolean;
}

const DIFFICULTY_LABEL: Record<Difficulty, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export interface QuizRewards {
  coins: number;
  wood: number;
  stone: number;
  gems: number;
  xp: number;
}

export interface QuizSummaryData {
  total: number;
  correct: number;
  /** Correct answers that were the first correct answer for the question. */
  newCorrect: number;
  /** Correct answers on questions answered correctly before (practice). */
  practiceCount: number;
  gems: number;
  rewards: QuizRewards;
  mistakes: Array<{ question: Question; chosen: number }>;
}

export interface PickerTopic {
  id: string;
  name: string;
  count: number;
}

export interface QuizHandlers {
  onPickTopic(topic: string): void;
  onAnswer(choiceIndex: number): void;
  onNext(): void;
  onPickAgain(): void;
  onFinish(): void;
  onClose(): void;
}

type Phase = 'pick' | 'question' | 'feedback' | 'summary' | 'closed';

/** The study panel: subject picker, question, answer feedback with explanation, and round summary. */
export class QuizPanel {
  private readonly overlay: HTMLElement;
  private readonly panel: HTMLElement;
  private phase: Phase = 'closed';
  private choiceCount = 0;

  constructor(container: HTMLElement, private readonly handlers: QuizHandlers) {
    this.overlay = el('div', 'overlay');
    this.overlay.hidden = true;
    this.panel = el('div', 'panel quiz-panel');
    this.overlay.append(this.panel);
    container.append(this.overlay);
    window.addEventListener('keydown', this.onKeyDown);
  }

  isOpen(): boolean {
    return this.phase !== 'closed';
  }

  /** Subject picker shown before a round starts. */
  showPicker(topics: PickerTopic[], selected: string): void {
    this.phase = 'pick';
    this.panel.replaceChildren();

    const header = el('div', 'panel-header');
    const titles = el('div');
    titles.append(
      el('h2', 'panel-title', 'Study Round'),
      el('p', 'panel-sub', 'Choose a subject. Each round has 5 questions.'),
    );
    const close = el('button', 'close-btn', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.dataset.testid = 'quiz-close';
    close.addEventListener('click', () => this.handlers.onClose());
    header.append(titles, close);

    const body = el('div', 'panel-body');
    body.append(
      el(
        'p',
        'quiz-intro',
        'A new question gives the full reward: coins, wood, stone and XP. A question you answered correctly before gives a practice reward: half coins and XP, no materials. Get 4 or 5 first-time correct answers to earn gems.',
      ),
    );

    const grid = el('div', 'topic-grid');
    for (const topic of topics) {
      const button = el('button', `topic-btn${topic.id === selected ? ' active' : ''}`);
      button.type = 'button';
      button.dataset.topic = topic.id;
      button.append(el('span', 'topic-name', topic.name), el('span', 'topic-count', `${topic.count} questions`));
      button.addEventListener('click', () => this.handlers.onPickTopic(topic.id));
      grid.append(button);
    }
    body.append(grid);
    body.append(el('p', 'quiz-keys', 'Tip: you can choose a different subject before every round.'));

    this.panel.append(header, body);
    this.overlay.hidden = false;
  }

  private metaRow(question: Question, progress: string): HTMLElement {
    const meta = el('div', 'quiz-meta');
    meta.append(
      el('span', 'topic-tag', topicName(question.topic)),
      el('span', `difficulty-tag ${question.difficulty}`, DIFFICULTY_LABEL[question.difficulty]),
      el('span', 'quiz-progress', progress),
    );
    return meta;
  }

  showQuestion(question: Question, index: number, total: number): void {
    this.phase = 'question';
    this.choiceCount = question.choices.length;
    this.panel.replaceChildren();

    const header = el('div', 'panel-header');
    const titles = el('div');
    titles.append(
      el('h2', 'panel-title', 'Study Round'),
      el('p', 'panel-sub', `Question ${index + 1} of ${total} · Answer to earn coins, wood and XP.`),
    );
    header.append(titles);

    const body = el('div', 'panel-body');
    const meta = this.metaRow(question, `Question ${index + 1} of ${total}`);
    const text = el('h3', 'quiz-question', question.text);
    const choices = el('div', 'quiz-choices');
    question.choices.forEach((choice, i) => {
      const button = el('button', 'choice');
      button.type = 'button';
      button.dataset.choice = String(i);
      button.append(el('span', 'choice-key', String(i + 1)), el('span', '', choice));
      button.addEventListener('click', () => {
        if (this.phase === 'question') this.handlers.onAnswer(i);
      });
      choices.append(button);
    });
    body.append(meta, text, choices, el('p', 'quiz-keys', 'Tip: press 1-4 or A-D on the keyboard to answer.'));
    this.panel.append(header, body);
    this.overlay.hidden = false;
  }

  showFeedback(data: QuizFeedbackData): void {
    this.phase = 'feedback';
    const correct = data.chosen === data.question.answer;
    this.panel.replaceChildren();

    const header = el('div', 'panel-header');
    header.append(el('h2', 'panel-title', correct ? 'Correct!' : 'Not quite'));
    const body = el('div', 'panel-body');
    const meta = this.metaRow(data.question, `Question ${data.index + 1} of ${data.total}`);
    const text = el('h3', 'quiz-question', data.question.text);
    const choices = el('div', 'quiz-choices');
    data.question.choices.forEach((choice, i) => {
      let className = 'choice';
      if (i === data.question.answer) className += ' correct';
      else if (i === data.chosen) className += ' wrong';
      const button = el('button', className);
      button.type = 'button';
      button.disabled = true;
      button.append(el('span', 'choice-key', String(i + 1)), el('span', '', choice));
      choices.append(button);
    });
    body.append(meta, text, choices);

    const feedback = el('div', `feedback ${correct ? 'good' : 'bad'}`);
    feedback.append(
      el('p', 'feedback-title', correct ? 'Great work!' : `The correct answer is: ${data.question.choices[data.question.answer]}`),
      el('p', 'feedback-why', data.question.why),
    );
    if (correct && data.practice) {
      const note = el('p', 'feedback-practice', 'Practice question: you answered this one correctly before. Practice gives half coins and XP, and no materials.');
      note.dataset.testid = 'practice-note';
      feedback.append(note);
    }
    if (correct && data.rewardText) {
      feedback.append(el('div', 'feedback-reward', data.rewardText));
    }
    feedback.dataset.testid = 'quiz-feedback';
    body.append(feedback);

    const footer = el('div', 'panel-footer');
    const next = el('button', 'btn btn-green', data.isLast ? 'See results' : 'Next question');
    next.type = 'button';
    next.dataset.testid = 'quiz-next';
    next.addEventListener('click', () => this.handlers.onNext());
    footer.append(next);
    body.append(footer);

    this.panel.append(header, body);
    this.overlay.hidden = false;
  }

  showSummary(data: QuizSummaryData): void {
    this.phase = 'summary';
    this.panel.replaceChildren();

    const header = el('div', 'panel-header');
    header.append(el('h2', 'panel-title', 'Round Complete!'));
    const body = el('div', 'panel-body');

    const score = el('div', 'summary-score');
    const circle = el('div', 'summary-circle', `${data.correct}/${data.total}`);
    const text = el('div');
    const headline = data.correct === data.total ? 'Perfect round!' : data.correct >= 4 ? 'Great round!' : 'Good practice!';
    let gemText = 'Answer 4 or 5 first-time questions correctly to earn gems. ';
    if (data.gems > 0) gemText = `You earned ${data.gems} gem${data.gems > 1 ? 's' : ''} for this round. `;
    if (data.practiceCount > 0) {
      gemText += `New correct answers: ${data.newCorrect} of ${data.total}. Repeated questions give practice rewards and no round gems.`;
    }
    text.append(el('h3', 'quiz-question', headline), el('p', 'feedback-why', gemText));
    score.append(circle, text);
    body.append(score);

    const rewards = el('div', 'summary-rewards');
    const addChip = (kind: IconKind, amount: number, label: string): void => {
      if (amount <= 0) return;
      const chip = el('span', 'summary-reward');
      chip.append(iconSpan(kind), el('span', '', `+${amount} ${label}`));
      rewards.append(chip);
    };
    addChip('coins', data.rewards.coins, 'coins');
    addChip('wood', data.rewards.wood, 'wood');
    addChip('stone', data.rewards.stone, 'stone');
    addChip('gems', data.rewards.gems, 'gems');
    addChip('xp', data.rewards.xp, 'XP');
    body.append(rewards);

    if (data.mistakes.length > 0) {
      const box = el('div', 'mistakes');
      box.append(el('h3', '', 'Review your mistakes'));
      for (const mistake of data.mistakes) {
        const item = el('div', 'mistake');
        item.append(
          el('div', '', mistake.question.text),
          el('div', 'mistake-answer', `Correct answer: ${mistake.question.choices[mistake.question.answer]}`),
          el('div', '', mistake.question.why),
        );
        box.append(item);
      }
      body.append(box);
    }

    const footer = el('div', 'panel-footer');
    const again = el('button', 'btn btn-blue', 'Play again');
    again.type = 'button';
    again.dataset.testid = 'quiz-again';
    again.addEventListener('click', () => this.handlers.onPickAgain());
    const done = el('button', 'btn btn-green', 'Back to the island');
    done.type = 'button';
    done.dataset.testid = 'quiz-finish';
    done.addEventListener('click', () => this.handlers.onFinish());
    footer.append(again, done);
    body.append(footer);

    this.panel.append(header, body);
    this.overlay.hidden = false;
  }

  hide(): void {
    this.phase = 'closed';
    this.overlay.hidden = true;
    this.panel.replaceChildren();
    this.choiceCount = 0;
  }

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (this.phase === 'closed') return;
    if (this.phase === 'pick') {
      if (event.key === 'Escape') this.handlers.onClose();
      return;
    }
    if (this.phase === 'question') {
      let index = -1;
      if (event.key >= '1' && event.key <= '4') index = Number(event.key) - 1;
      const letter = ['a', 'b', 'c', 'd'].indexOf(event.key.toLowerCase());
      if (letter >= 0) index = letter;
      if (index >= 0 && index < this.choiceCount) {
        event.preventDefault();
        this.handlers.onAnswer(index);
      }
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      const target = event.target as HTMLElement | null;
      if (target && target.tagName === 'BUTTON') return;
      event.preventDefault();
      if (this.phase === 'feedback') this.handlers.onNext();
      else if (this.phase === 'summary') this.handlers.onFinish();
    }
  };
}
