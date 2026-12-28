import { el } from '@/ui/dom';
import type { AnswerFeedback, LearningTopic, QuizSession } from '../types';
import { DIFFICULTY_LABEL } from './viewHelpers';

export interface QuizViewHandlers {
  onAnswer(choiceIndex: number): void;
  onNext(): void;
  onBack(): void;
}

/** One question at a time, with answer choices, feedback and the explanation. */
export function renderQuizView(
  topic: LearningTopic,
  session: QuizSession,
  feedback: AnswerFeedback | null,
  handlers: QuizViewHandlers,
): HTMLElement {
  const wrap = el('div', 'learning-quiz');
  wrap.dataset.testid = 'learning-quiz';
  wrap.dataset.topicId = topic.id;
  const question = session.questions[session.index];
  if (!question) return wrap;
  wrap.dataset.questionId = question.id;

  const top = el('div', 'learning-quiz-top');
  const back = el('button', 'learning-link learning-quiz-back', 'Back to topics');
  back.type = 'button';
  back.dataset.testid = 'learning-quiz-back';
  back.addEventListener('click', () => handlers.onBack());
  const progress = el('span', 'learning-quiz-progress', `Question ${session.index + 1} of ${session.questions.length}`);
  progress.dataset.testid = 'learning-quiz-progress';
  top.append(back, progress);
  wrap.append(top);

  const meta = el('div', 'learning-quiz-meta');
  meta.append(
    el('span', 'learning-quiz-topic', topic.title),
    el('span', `difficulty-tag ${question.difficulty}`, DIFFICULTY_LABEL[question.difficulty]),
  );
  wrap.append(meta);

  const dots = el('div', 'learning-quiz-dots');
  dots.setAttribute('aria-hidden', 'true');
  session.questions.forEach((_, index) => {
    const done = session.answers[index];
    let cls = 'learning-dot';
    if (done) cls += done.correct ? ' done-correct' : ' done-wrong';
    else if (index === session.index) cls += ' current';
    dots.append(el('span', cls));
  });
  wrap.append(dots);

  const text = el('h3', 'quiz-question learning-question', question.text);
  text.dataset.testid = 'learning-question';
  wrap.append(text);

  const choices = el('div', 'quiz-choices learning-choices');
  const keys = ['A', 'B', 'C', 'D'];
  question.choices.forEach((choice, index) => {
    let className = 'choice learning-choice';
    if (feedback) {
      if (index === feedback.correctIndex) className += ' correct';
      else if (index === feedback.selectedIndex) className += ' wrong';
    }
    const button = el('button', className);
    button.type = 'button';
    button.dataset.testid = `learning-choice-${index}`;
    button.dataset.choice = String(index);
    button.disabled = Boolean(feedback);
    if (feedback && index === feedback.selectedIndex) button.setAttribute('aria-pressed', 'true');
    button.append(
      el('span', 'choice-key', keys[index] ?? String(index + 1)),
      el('span', 'learning-choice-text', choice),
    );
    button.addEventListener('click', () => {
      if (!feedback) handlers.onAnswer(index);
    });
    choices.append(button);
  });
  wrap.append(choices);

  if (feedback) {
    const box = el('div', `feedback learning-feedback ${feedback.correct ? 'good' : 'bad'}`);
    box.dataset.testid = 'learning-feedback';
    box.dataset.correct = feedback.correct ? 'true' : 'false';
    box.setAttribute('role', 'status');
    box.append(
      el(
        'p',
        'feedback-title',
        feedback.correct ? 'Correct!' : `Not quite. The correct answer is: ${feedback.correctAnswer}`,
      ),
      el('p', 'feedback-why', feedback.explanation),
    );
    if (!feedback.correct) {
      const note = el('p', 'learning-wrong-note', `Your answer: ${feedback.selectedAnswer}. This question was added to Mistake Review.`);
      note.dataset.testid = 'learning-wrong-note';
      box.append(note);
    }
    wrap.append(box);
  } else {
    wrap.append(el('p', 'quiz-keys learning-quiz-hint', 'Choose one answer. You can answer each question once.'));
  }

  if (feedback) {
    const footer = el('div', 'learning-quiz-footer');
    const next = el('button', 'btn btn-green learning-next', feedback.isLast ? 'See results' : 'Next question');
    next.type = 'button';
    next.dataset.testid = 'learning-next';
    next.addEventListener('click', () => handlers.onNext());
    footer.append(next);
    wrap.append(footer);
  }

  const note = el('p', 'learning-quiz-note', 'Learning quizzes do not give coins or XP. Your score updates mastery for this topic.');
  wrap.append(note);
  return wrap;
}
