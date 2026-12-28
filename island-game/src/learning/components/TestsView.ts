import { el } from '@/ui/dom';
import {
  TestApiError,
  getAttemptResult,
  getSession,
  listPublishedTests,
  listStudentClasses,
  loginStudent,
  logoutUser,
  reviewPublishedMistake,
  startPublishedTest,
  submitPublishedAttempt,
  type AttemptResultInfo,
  type PublishedClassInfo,
  type PublishedTestInfo,
  type SessionUser,
  type StudentQuestionInfo,
} from '../english-test-service';

interface ActiveAttempt {
  attemptId: string;
  title: string;
  topicTitle: string;
  questions: StudentQuestionInfo[];
}

function messageBox(text: string, testId: string, tone: 'bad' | 'info' = 'info'): HTMLElement {
  const box = el('div', `learning-tests-message ${tone}`, text);
  box.dataset.testid = testId;
  return box;
}

/** Tests tab: students sign in, open published tests for their class, submit and review mistakes. */
export class EnglishTestsController {
  private user: SessionUser | null = null;
  private authChecked = false;
  private classes: PublishedClassInfo[] | null = null;
  private selectedClassId = '';
  private tests: PublishedTestInfo[] = [];
  private testsClassId = '';
  private loading = false;
  private signingIn = false;
  private error = '';
  private authError = '';
  private loginName = '';
  private password = '';
  private active: ActiveAttempt | null = null;
  private answers: Record<string, number> = {};
  private index = 0;
  private submitting = false;
  private result: AttemptResultInfo | null = null;

  constructor(private readonly onChange: () => void) {}

  private update(): void {
    this.onChange();
  }

  enter(): void {
    if (this.loading) return;
    if (this.authChecked) return;
    void this.restoreSession();
  }

  reset(): void {
    this.active = null;
    this.result = null;
    this.answers = {};
    this.index = 0;
    this.error = '';
  }

  private async restoreSession(): Promise<void> {
    this.loading = true;
    this.authError = '';
    this.update();
    try {
      const session = await getSession();
      this.authChecked = true;
      if (session.role !== 'student') {
        this.user = null;
        this.classes = null;
        this.authError = 'This browser is signed in with a teacher account. Sign in below with a student account.';
        return;
      }
      this.user = session;
      await this.loadClasses();
    } catch (error) {
      this.authChecked = true;
      this.user = null;
      this.classes = null;
      if (!(error instanceof TestApiError && error.status === 401)) {
        this.authError = error instanceof Error ? error.message : 'Could not check your session.';
      }
    } finally {
      this.loading = false;
      this.update();
    }
  }

  private async handleAuthFailure(error: unknown, fallback: string): Promise<void> {
    if (error instanceof TestApiError && error.status === 401) {
      this.user = null;
      this.classes = null;
      this.tests = [];
      this.selectedClassId = '';
      this.testsClassId = '';
      this.active = null;
      this.result = null;
      this.authChecked = true;
      this.authError = 'Your session ended. Sign in again to continue.';
      return;
    }
    this.error = error instanceof Error ? error.message : fallback;
  }

  private async loadClasses(): Promise<void> {
    this.loading = true;
    this.error = '';
    this.update();
    try {
      this.classes = await listStudentClasses();
      if (!this.selectedClassId || !this.classes.some((item) => item.id === this.selectedClassId)) {
        this.selectedClassId = this.classes[0]?.id ?? '';
      }
      this.loading = false;
      if (this.selectedClassId) await this.loadTests();
      else this.update();
    } catch (error) {
      this.classes = null;
      this.loading = false;
      await this.handleAuthFailure(error, 'Could not load your class.');
      this.update();
    }
  }

  private async loadTests(): Promise<void> {
    if (!this.selectedClassId) return;
    this.loading = true;
    this.error = '';
    this.update();
    try {
      this.tests = await listPublishedTests(this.selectedClassId);
      this.testsClassId = this.selectedClassId;
    } catch (error) {
      this.tests = [];
      await this.handleAuthFailure(error, 'Could not load tests.');
    } finally {
      this.loading = false;
      this.update();
    }
  }

  private async signIn(): Promise<void> {
    const login = this.loginName.trim();
    if (!login || !this.password) {
      this.authError = 'Enter your username and password.';
      this.update();
      return;
    }
    this.signingIn = true;
    this.authError = '';
    this.error = '';
    this.update();
    try {
      const user = await loginStudent(login, this.password);
      this.user = user;
      this.loginName = '';
      this.password = '';
      this.classes = null;
      this.selectedClassId = '';
      this.tests = [];
      this.testsClassId = '';
      this.authChecked = true;
      await this.loadClasses();
    } catch (error) {
      this.authError = error instanceof Error ? error.message : 'Sign-in failed.';
    } finally {
      this.signingIn = false;
      this.update();
    }
  }

  private async signOut(): Promise<void> {
    try {
      await logoutUser();
    } catch {
      // Clear the local view even when the server session already ended.
    }
    this.user = null;
    this.classes = null;
    this.tests = [];
    this.selectedClassId = '';
    this.testsClassId = '';
    this.active = null;
    this.result = null;
    this.answers = {};
    this.index = 0;
    this.password = '';
    this.authError = '';
    this.error = '';
    this.authChecked = true;
    this.update();
  }

  private async start(test: PublishedTestInfo): Promise<void> {
    this.loading = true;
    this.error = '';
    this.update();
    try {
      const started = await startPublishedTest(test.id, this.selectedClassId);
      if (started.submitted) {
        this.result = await getAttemptResult(started.attemptId);
        this.active = null;
      } else if (started.test && started.questions) {
        this.active = {
          attemptId: started.attemptId,
          title: started.test.title,
          topicTitle: started.test.topicTitle,
          questions: started.questions,
        };
        this.answers = {};
        this.index = 0;
        this.result = null;
      }
    } catch (error) {
      await this.handleAuthFailure(error, 'Could not start the test.');
    } finally {
      this.loading = false;
      this.update();
    }
  }

  private async submit(): Promise<void> {
    if (!this.active || this.submitting) return;
    this.submitting = true;
    this.error = '';
    this.update();
    try {
      this.result = await submitPublishedAttempt(this.active.attemptId, this.answers);
      this.active = null;
      this.answers = {};
      this.index = 0;
    } catch (error) {
      await this.handleAuthFailure(error, 'Could not submit the test.');
    } finally {
      this.submitting = false;
      this.update();
    }
  }

  private async toggleReviewed(questionId: string, reviewed: boolean): Promise<void> {
    if (!this.result) return;
    try {
      this.result = await reviewPublishedMistake(this.result.attemptId, questionId, reviewed);
      this.error = '';
    } catch (error) {
      await this.handleAuthFailure(error, 'Could not save the review mark.');
    }
    this.update();
  }

  private renderAuth(): HTMLElement {
    const wrap = el('div', 'learning-tests learning-tests-auth');
    wrap.dataset.testid = 'learning-tests-auth';
    wrap.append(
      el('h3', 'learning-test-title', 'Student sign in'),
      el(
        'p',
        'learning-hint',
        'Sign in with the username and password your teacher created. Only published tests for your class are shown. Your teacher checks the answers on the server.',
      ),
    );
    if (this.authError) wrap.append(messageBox(this.authError, 'learning-tests-auth-error', 'bad'));

    const form = el('form', 'learning-tests-auth-form');
    const loginLabel = el('label', 'learning-tests-field');
    loginLabel.append(el('span', '', 'Username'));
    const loginInput = el('input', 'learning-tests-input') as HTMLInputElement;
    loginInput.type = 'text';
    loginInput.autocomplete = 'username';
    loginInput.maxLength = 40;
    loginInput.placeholder = 'Your username';
    loginInput.value = this.loginName;
    loginInput.dataset.testid = 'learning-tests-login';
    loginInput.addEventListener('input', () => {
      this.loginName = loginInput.value;
    });
    loginLabel.append(loginInput);

    const passwordLabel = el('label', 'learning-tests-field');
    passwordLabel.append(el('span', '', 'Password'));
    const passwordInput = el('input', 'learning-tests-input') as HTMLInputElement;
    passwordInput.type = 'password';
    passwordInput.autocomplete = 'current-password';
    passwordInput.maxLength = 128;
    passwordInput.placeholder = 'Your password';
    passwordInput.value = this.password;
    passwordInput.dataset.testid = 'learning-tests-password';
    passwordInput.addEventListener('input', () => {
      this.password = passwordInput.value;
    });
    passwordLabel.append(passwordInput);

    const submit = el('button', 'btn btn-green btn-small', this.signingIn ? 'Signing in...' : 'Sign in') as HTMLButtonElement;
    submit.type = 'submit';
    submit.disabled = this.signingIn;
    submit.dataset.testid = 'learning-tests-signin';
    form.append(loginLabel, passwordLabel, submit);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      void this.signIn();
    });
    wrap.append(form);
    wrap.append(el('p', 'learning-hint', 'Ask your teacher if you do not have a username yet. Learning progress in the Learn tab is saved only in this browser.'));
    return wrap;
  }

  private renderAccountBar(): HTMLElement {
    const bar = el('div', 'learning-tests-account');
    bar.dataset.testid = 'learning-tests-account';
    bar.append(
      el('span', 'learning-tests-account-name', `Signed in as ${this.user?.displayName ?? ''} (@${this.user?.login ?? ''})`),
    );
    const out = el('button', 'btn btn-small', 'Sign out');
    out.type = 'button';
    out.dataset.testid = 'learning-tests-signout';
    out.disabled = this.loading;
    out.addEventListener('click', () => void this.signOut());
    bar.append(out);
    return bar;
  }

  private renderList(): HTMLElement {
    if (!this.user) return this.renderAuth();
    const wrap = el('div', 'learning-tests');
    wrap.dataset.testid = 'learning-tests-list';
    wrap.append(this.renderAccountBar());
    wrap.append(
      el(
        'p',
        'learning-hint',
        'Choose your class. Only tests that your teacher published for your class are shown. Your teacher checks the answers on the server.',
      ),
    );

    const controls = el('div', 'learning-tests-controls');
    const classLabel = el('label', 'learning-tests-field');
    classLabel.append(el('span', '', 'Class'));
    const classSelect = el('select', 'learning-tests-select') as HTMLSelectElement;
    classSelect.dataset.testid = 'learning-tests-class';
    for (const item of this.classes ?? []) {
      const option = el('option', '', item.grade ? `${item.name} (${item.grade})` : item.name) as HTMLOptionElement;
      option.value = item.id;
      classSelect.append(option);
    }
    classSelect.value = this.selectedClassId;
    classSelect.disabled = this.loading || (this.classes?.length ?? 0) === 0;
    classSelect.addEventListener('change', () => {
      this.selectedClassId = classSelect.value;
      this.result = null;
      void this.loadTests();
    });
    classLabel.append(classSelect);

    const load = el('button', 'btn btn-blue btn-small', 'Reload tests');
    load.type = 'button';
    load.dataset.testid = 'learning-tests-load';
    load.disabled = this.loading || !this.selectedClassId;
    load.addEventListener('click', () => void this.loadTests());
    controls.append(classLabel, load);
    wrap.append(controls);

    if (this.loading) wrap.append(messageBox('Loading English tests...', 'learning-tests-loading'));
    if (this.error) wrap.append(messageBox(this.error, 'learning-tests-error', 'bad'));

    if (!this.loading && this.classes && this.classes.length === 0) {
      wrap.append(messageBox('Your teacher has not added you to a class yet.', 'learning-tests-empty'));
      return wrap;
    }

    if (!this.loading && this.classes && this.classes.length > 0 && this.testsClassId === this.selectedClassId && this.tests.length === 0) {
      wrap.append(messageBox('There are no published tests for your class yet.', 'learning-tests-empty'));
      return wrap;
    }

    const list = el('div', 'learning-tests-cards');
    for (const test of this.tests) {
      const card = el('article', 'learning-test-card');
      card.dataset.testid = `learning-test-card-${test.id}`;
      card.append(
        el('h3', 'learning-test-title', test.title),
        el('p', 'learning-test-meta', `${test.topicTitle} · ${test.difficulty} · ${test.questionCount} questions`),
      );
      if (test.description) card.append(el('p', 'learning-test-desc', test.description));
      if (test.instructions) card.append(el('p', 'learning-test-instructions', test.instructions));
      const button = el('button', 'btn btn-green btn-small', 'Start test');
      button.type = 'button';
      button.dataset.testid = `learning-test-start-${test.id}`;
      button.disabled = this.loading;
      button.addEventListener('click', () => void this.start(test));
      card.append(button);
      list.append(card);
    }
    if (this.tests.length > 0) wrap.append(list);
    return wrap;
  }

  private renderRunner(): HTMLElement {
    const active = this.active!;
    const wrap = el('div', 'learning-quiz learning-tests-runner');
    wrap.dataset.testid = 'learning-tests-runner';
    const question = active.questions[this.index]!;
    const top = el('div', 'learning-quiz-top');
    const back = el('button', 'learning-link learning-quiz-back', 'Back to tests');
    back.type = 'button';
    back.dataset.testid = 'learning-test-cancel';
    back.addEventListener('click', () => {
      this.active = null;
      this.answers = {};
      this.index = 0;
      this.update();
    });
    top.append(back, el('span', 'learning-quiz-progress', `Question ${this.index + 1} of ${active.questions.length}`));
    wrap.append(top);
    wrap.append(el('h3', 'learning-test-title', active.title));
    const meta = el('div', 'learning-quiz-meta');
    meta.append(el('span', 'learning-quiz-topic', active.topicTitle));
    wrap.append(meta);
    if (active.questions.length > 1 && active.questions.length <= 5) {
      const dots = el('div', 'learning-quiz-dots');
      active.questions.forEach((item, dotIndex) => {
        const answered = this.answers[item.id] !== undefined;
        dots.append(el('span', `learning-dot${dotIndex === this.index ? ' current' : answered ? ' done-correct' : ''}`));
      });
      wrap.append(dots);
    }
    wrap.append(el('p', 'learning-question', question.text));
    wrap.dataset.questionId = question.id;
    const choices = el('div', 'quiz-choices learning-choices');
    question.choices.forEach((choice, choiceIndex) => {
      const selected = this.answers[question.id] === choiceIndex;
      const button = el('button', `choice learning-choice${selected ? ' selected' : ''}`);
      button.type = 'button';
      button.dataset.testid = `learning-test-choice-${choiceIndex}`;
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
      button.append(el('span', 'choice-key', String.fromCharCode(65 + choiceIndex)), el('span', 'learning-choice-text', choice));
      button.addEventListener('click', () => {
        this.answers = { ...this.answers, [question.id]: choiceIndex };
        this.update();
      });
      choices.append(button);
    });
    wrap.append(choices);
    if (this.error) wrap.append(messageBox(this.error, 'learning-tests-error', 'bad'));
    const footer = el('div', 'learning-quiz-footer');
    const isLast = this.index === active.questions.length - 1;
    const answeredCount = active.questions.filter((item) => this.answers[item.id] !== undefined).length;
    if (isLast) {
      const submit = el('button', 'btn btn-green learning-next', this.submitting ? 'Submitting...' : 'Submit test');
      submit.type = 'button';
      submit.dataset.testid = 'learning-test-submit';
      submit.disabled = this.submitting;
      submit.addEventListener('click', () => void this.submit());
      footer.append(submit);
      if (answeredCount < active.questions.length) {
        footer.prepend(el('span', 'learning-quiz-progress', `${active.questions.length - answeredCount} unanswered`));
      }
    } else {
      const next = el('button', 'btn btn-blue learning-next', this.answers[question.id] === undefined ? 'Skip' : 'Next');
      next.type = 'button';
      next.dataset.testid = 'learning-test-next';
      next.addEventListener('click', () => {
        this.index = Math.min(active.questions.length - 1, this.index + 1);
        this.update();
      });
      footer.append(next);
    }
    wrap.append(footer);
    return wrap;
  }

  private renderResult(): HTMLElement {
    const result = this.result!;
    const wrap = el('div', 'learning-tests-result');
    wrap.dataset.testid = 'learning-test-result';
    const head = el('div', 'learning-results');
    const score = el('div', 'quiz-summary learning-score');
    score.append(
      el('div', 'summary-circle', `${result.scorePercentage}%`),
      el('div', 'learning-score-text'),
    );
    const scoreText = score.querySelector('.learning-score-text')!;
    scoreText.append(
      el('h3', 'quiz-question', result.test.title),
      el(
        'p',
        'learning-score-line',
        `Correct: ${result.correctCount} · Incorrect: ${result.incorrectCount} · Unanswered: ${result.unansweredCount}`,
      ),
    );
    head.append(score);
    const scoreLine = el('p', 'learning-hint', `${result.test.topicTitle} · ${result.student.displayName} · ${result.className}`);
    head.append(scoreLine);
    if (result.incorrectCount + result.unansweredCount > 0) {
      head.append(el('p', 'learning-hint', 'Review each mistake below. Mark it as reviewed after you understand why the answer is correct.'));
    }
    wrap.append(head);

    const list = el('ol', 'learning-result-list');
    for (const question of result.questions) {
      const item = el('li', `learning-result-item ${question.correct ? 'correct' : 'wrong'} learning-test-result-question`);
      item.dataset.testid = `learning-test-result-question-${question.questionId}`;
      const mark = el('span', 'learning-result-mark', question.correct ? '✓' : '✕');
      const body = el('div', 'learning-result-body');
      body.append(el('p', 'learning-result-question', question.text));
      body.append(
        el(
          'p',
          question.answered ? 'learning-result-wrong' : 'learning-mistake-time',
          question.answered ? `Your answer: ${question.selectedAnswer ?? '-'}` : 'Not answered',
        ),
      );
      if (!question.correct) {
        body.append(el('p', 'learning-mistake-answer correct', `Correct answer: ${question.correctAnswer}`));
      }
      body.append(el('p', 'learning-mistake-why', question.explanation));
      if (!question.correct) {
        const review = el(
          'button',
          `btn btn-small${question.reviewed ? '' : ' btn-green'} learning-test-review`,
          question.reviewed ? 'Reviewed ✓' : 'Mark mistake reviewed',
        );
        review.type = 'button';
        review.dataset.testid = `learning-test-review-${question.questionId}`;
        review.addEventListener('click', () => void this.toggleReviewed(question.questionId, !question.reviewed));
        body.append(review);
      }
      item.append(mark, body);
      list.append(item);
    }
    wrap.append(list);
    if (this.error) wrap.append(messageBox(this.error, 'learning-tests-error', 'bad'));
    const back = el('button', 'btn btn-blue learning-test-back', 'Back to tests');
    back.type = 'button';
    back.dataset.testid = 'learning-test-back';
    back.addEventListener('click', () => {
      this.result = null;
      this.error = '';
      void this.loadTests();
    });
    wrap.append(back);
    return wrap;
  }

  render(): HTMLElement {
    if (this.result) return this.renderResult();
    if (this.active) return this.renderRunner();
    return this.renderList();
  }
}
