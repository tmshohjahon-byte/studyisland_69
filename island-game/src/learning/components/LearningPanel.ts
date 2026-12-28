import { el } from '@/ui/dom';
import { hudIconSvg } from '@/ui/icons';
import { SUBJECTS, SUBJECT_BY_ID, TOPIC_BY_ID, topicsForSubject } from '../learning-data';
import type { LearningSnapshot, SubjectId } from '../types';
import { renderLessonView } from './LessonView';
import { renderMistakeReview, type MistakeRetryState } from './MistakeReview';
import { renderProgressView } from './ProgressView';
import { renderQuizResults } from './QuizResults';
import { renderQuizView } from './QuizView';
import { renderSubjectSelector } from './SubjectSelector';
import { renderTopicSelector } from './TopicSelector';
import { EnglishTestsController } from './TestsView';

export interface LearningPanelHandlers {
  onClose(): void;
  onOpenTopic(topicId: string): void;
  onStartQuiz(topicId: string): void;
  onAnswer(choiceIndex: number): void;
  onNext(): void;
  onRetry(): void;
  onBackToTopics(): void;
  onMarkReviewed(mistakeId: string, reviewed: boolean): void;
  onResetProgress(): void;
}

type TTab = 'learn' | 'tests' | 'progress' | 'mistakes';

/** Learning Panel: subjects, topic lessons, quizzes, progress, mistake review and reset. */
export class LearningPanel {
  private readonly overlay: HTMLElement;
  private readonly panel: HTMLElement;
  private open = false;
  private snapshot: LearningSnapshot | null = null;
  private tab: TTab = 'learn';
  private selectedSubjectId: SubjectId = SUBJECTS[0]?.id ?? 'vocabulary';
  private selectedTopicId: string | null = null;
  private resetConfirming = false;
  private retry: MistakeRetryState | null = null;
  private readonly testsController = new EnglishTestsController(() => {
    if (this.open && this.tab === 'tests') this.renderPanel();
  });

  constructor(container: HTMLElement, private readonly handlers: LearningPanelHandlers) {
    this.overlay = el('div', 'overlay learning-overlay');
    this.overlay.hidden = true;
    this.overlay.dataset.testid = 'learning-layer';
    this.overlay.addEventListener('pointerdown', (event) => {
      if (event.target === this.overlay) this.handlers.onClose();
    });
    this.panel = el('div', 'panel learning-panel');
    this.panel.tabIndex = -1;
    this.panel.setAttribute('role', 'dialog');
    this.panel.setAttribute('aria-modal', 'true');
    this.panel.setAttribute('aria-labelledby', 'learning-panel-title');
    this.panel.dataset.testid = 'learning-panel';
    this.overlay.append(this.panel);
    container.append(this.overlay);
  }

  isOpen(): boolean {
    return this.open;
  }

  /** Opens the panel at the Learn overview. The controller clears any old quiz session first. */
  show(snapshot: LearningSnapshot): void {
    this.open = true;
    this.snapshot = snapshot;
    this.tab = 'learn';
    this.selectedTopicId = null;
    this.resetConfirming = false;
    this.retry = null;
    if (!SUBJECT_BY_ID[this.selectedSubjectId]) this.selectedSubjectId = SUBJECTS[0]?.id ?? 'vocabulary';
    this.overlay.hidden = false;
    this.renderPanel();
    this.panel.focus({ preventScroll: true });
  }

  /** Redraws the open panel with new learning state. */
  render(snapshot: LearningSnapshot): void {
    this.snapshot = snapshot;
    if (!this.open) return;
    this.renderPanel();
  }

  hide(): void {
    this.open = false;
    this.overlay.hidden = true;
    this.panel.replaceChildren();
    this.tab = 'learn';
    this.selectedTopicId = null;
    this.resetConfirming = false;
    this.retry = null;
    this.snapshot = null;
    this.testsController.reset();
  }

  private renderOverview(snapshot: LearningSnapshot): HTMLElement {
    const subject = SUBJECT_BY_ID[this.selectedSubjectId] ?? SUBJECTS[0]!;
    const overview = el('div', 'learning-overview');
    overview.append(
      renderSubjectSelector(SUBJECTS, subject.id, snapshot.progress, {
        onSelect: (subjectId) => {
          const match = SUBJECT_BY_ID[subjectId];
          if (!match) return;
          this.selectedSubjectId = match.id;
          this.selectedTopicId = null;
          this.renderPanel();
        },
      }),
      renderTopicSelector(subject, topicsForSubject(subject.id), snapshot.progress, {
        titleOf: (topicId) => TOPIC_BY_ID[topicId]?.title ?? topicId,
        onOpen: (topicId) => {
          if (!TOPIC_BY_ID[topicId]) return;
          this.selectedTopicId = topicId;
          this.tab = 'learn';
          this.handlers.onOpenTopic(topicId);
        },
      }),
    );
    return overview;
  }

  private renderLearn(snapshot: LearningSnapshot): HTMLElement {
    if (snapshot.session && !snapshot.result) {
      const topic = TOPIC_BY_ID[snapshot.session.topicId];
      if (topic) {
        return renderQuizView(topic, snapshot.session, snapshot.feedback, {
          onAnswer: (index) => this.handlers.onAnswer(index),
          onNext: () => this.handlers.onNext(),
          onBack: () => {
            this.selectedTopicId = null;
            this.handlers.onBackToTopics();
          },
        });
      }
    }
    if (snapshot.result) {
      const topic = TOPIC_BY_ID[snapshot.result.topicId];
      if (topic) {
        return renderQuizResults(topic, snapshot.result, snapshot.progress.topics[topic.id], {
          onRetry: () => this.handlers.onRetry(),
          onBack: () => {
            this.selectedTopicId = null;
            this.handlers.onBackToTopics();
          },
          onMistakes: () => {
            this.tab = 'mistakes';
            this.retry = null;
            this.renderPanel();
          },
        });
      }
    }
    if (this.selectedTopicId) {
      const topic = TOPIC_BY_ID[this.selectedTopicId];
      if (topic) {
        const subject = SUBJECT_BY_ID[topic.subjectId] ?? SUBJECTS[0]!;
        return renderLessonView(
          subject,
          topic,
          snapshot.progress.topics[topic.id],
          (topic.prerequisites ?? []).map((id) => TOPIC_BY_ID[id]?.title ?? id),
          {
            onBack: () => {
              this.selectedTopicId = null;
              this.renderPanel();
            },
            onStartQuiz: () => this.handlers.onStartQuiz(topic.id),
          },
        );
      }
      this.selectedTopicId = null;
    }
    return this.renderOverview(snapshot);
  }

  private renderPanel(): void {
    const snapshot = this.snapshot;
    if (!snapshot) return;
    this.panel.replaceChildren();

    // Header
    const header = el('div', 'panel-header learning-header');
    const headIcon = el('div', 'learning-head-icon');
    headIcon.innerHTML = hudIconSvg('lessons');
    headIcon.setAttribute('aria-hidden', 'true');
    const titles = el('div', 'learning-head-text');
    const title = el('h2', 'panel-title', 'English Learning');
    title.id = 'learning-panel-title';
    titles.append(title, el('p', 'panel-sub', 'Vocabulary, grammar, reading, published tests, progress and mistakes.'));
    const close = el('button', 'close-btn learning-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close learning and go back to the island');
    close.dataset.testid = 'learning-close';
    close.addEventListener('click', () => this.handlers.onClose());
    header.append(headIcon, titles, close);

    // Tabs
    const unreviewed = snapshot.progress.mistakes.filter((mistake) => !mistake.reviewed).length;
    const tabList = el('div', 'learning-tabs');
    tabList.setAttribute('role', 'tablist');
    tabList.setAttribute('aria-label', 'Learning sections');
    const tabDefs: Array<{ id: TTab; label: string; badge?: number }> = [
      { id: 'learn', label: 'Learn' },
      { id: 'tests', label: 'Tests' },
      { id: 'progress', label: 'Progress' },
      { id: 'mistakes', label: 'Mistakes', ...(unreviewed > 0 ? { badge: unreviewed } : {}) },
    ];
    for (const def of tabDefs) {
      const active = def.id === this.tab;
      const tab = el('button', `learning-tab${active ? ' active' : ''}`);
      tab.type = 'button';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.dataset.testid = `learning-tab-${def.id}`;
      tab.append(el('span', '', def.label));
      if (def.badge !== undefined) {
        const badge = el('span', 'learning-tab-badge', String(def.badge));
        badge.setAttribute('aria-label', `${def.badge} mistakes to review`);
        tab.append(badge);
      }
      tab.addEventListener('click', () => {
        if (this.tab === def.id) return;
        this.tab = def.id;
        this.resetConfirming = false;
        this.retry = null;
        if (def.id === 'tests') this.testsController.enter();
        this.renderPanel();
      });
      tabList.append(tab);
    }

    // Body
    const body = el('div', 'panel-body learning-body');
    if (this.tab === 'tests') {
      body.append(this.testsController.render());
    } else if (this.tab === 'progress') {
      body.append(
        renderProgressView(snapshot.progress, this.resetConfirming, {
          onResetStart: () => {
            this.resetConfirming = true;
            this.renderPanel();
          },
          onResetCancel: () => {
            this.resetConfirming = false;
            this.renderPanel();
          },
          onResetConfirm: () => {
            this.resetConfirming = false;
            this.handlers.onResetProgress();
          },
        }),
      );
    } else if (this.tab === 'mistakes') {
      body.append(
        renderMistakeReview(snapshot.progress, this.retry, {
          onRetryOpen: (mistakeId) => {
            this.retry = { mistakeId, selectedIndex: null };
            this.renderPanel();
          },
          onRetryAgain: (mistakeId) => {
            this.retry = { mistakeId, selectedIndex: null };
            this.renderPanel();
          },
          onRetryClose: () => {
            this.retry = null;
            this.renderPanel();
          },
          onRetrySelect: (index) => {
            if (!this.retry || this.retry.selectedIndex !== null) return;
            this.retry = { ...this.retry, selectedIndex: index };
            this.renderPanel();
          },
          onMarkReviewed: (mistakeId, reviewed) => this.handlers.onMarkReviewed(mistakeId, reviewed),
        }),
      );
    } else {
      body.append(this.renderLearn(snapshot));
    }

    // Footer
    const footer = el('div', 'panel-footer learning-footer');
    footer.append(el('span', 'learning-footer-note', 'Learning progress is saved in this browser. Published tests and their results are saved by the teacher backend.'));
    const back = el('button', 'btn btn-blue learning-back', 'Back to the island');
    back.type = 'button';
    back.dataset.testid = 'learning-back';
    back.addEventListener('click', () => this.handlers.onClose());
    footer.append(back);

    this.panel.append(header, tabList, body, footer);
  }
}
