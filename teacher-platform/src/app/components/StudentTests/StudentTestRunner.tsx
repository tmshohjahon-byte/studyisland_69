import { useMemo, useRef, useState } from 'react';
import {
  QUESTION_TYPE_LABEL,
  topicLabel,
  type Question,
} from '@/core/questions/schema';
import type { Student } from '@/core/students/student';
import type { TeacherTest } from '@/core/tests/teacherTest';
import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import { answerProgress, isQuestionAutoGraded } from '@/core/attempts/actions';
import { Icon } from '@/app/components/Icon';
import { QuestionNavigation } from './QuestionNavigation';
import { SubmitTestDialog } from './SubmitTestDialog';
import { TestTimer } from './TestTimer';

interface StudentTestRunnerProps {
  test: TeacherTest;
  student: Student;
  questions: readonly Question[];
  attempt: StudentTestAttempt;
  onAnswer(questionId: string, choiceIndex: number): void;
  onNavigate(questionIndex: number): void;
  /** Returns validation errors, or an empty list after the attempt was submitted. */
  onSubmit(auto: boolean): string[];
  onExit(): void;
}

/** Active student test: header, timer, question choices, navigation, and submit flow. */
export function StudentTestRunner({
  test,
  student,
  questions,
  attempt,
  onAnswer,
  onNavigate,
  onSubmit,
  onExit,
}: StudentTestRunnerProps) {
  const [submitOpen, setSubmitOpen] = useState(false);
  const [submitErrors, setSubmitErrors] = useState<string[]>([]);
  const autoSubmitStarted = useRef(false);

  const byId = useMemo(() => new Map(questions.map((question) => [question.id, question])), [questions]);
  const questionById = useMemo(() => {
    const total = test.questionIds.length;
    const index = Math.min(Math.max(attempt.currentQuestionIndex, 0), Math.max(total - 1, 0));
    return { total, index, questionId: test.questionIds[index] ?? '', question: byId.get(test.questionIds[index] ?? '') };
  }, [attempt.currentQuestionIndex, byId, test.questionIds]);

  const { total, index, questionId, question } = questionById;
  const progress = answerProgress(test, questions, attempt.answers);
  const rawSelected = attempt.answers[questionId];
  const selectedIndex = typeof rawSelected === 'string' && /^\d+$/.test(rawSelected) ? Number(rawSelected) : null;
  const supported =
    question !== undefined &&
    isQuestionAutoGraded(question) &&
    (question.type === 'multiple-choice' || question.type === 'true-false');
  const answerPercent = progress.totalCount === 0 ? 0 : Math.round((progress.answeredCount / progress.totalCount) * 100);

  function handleExpire() {
    if (autoSubmitStarted.current) return;
    autoSubmitStarted.current = true;
    onSubmit(true);
  }

  function openSubmit() {
    setSubmitErrors([]);
    setSubmitOpen(true);
  }

  function confirmSubmit() {
    const errors = onSubmit(false);
    if (errors.length > 0) {
      setSubmitErrors(errors);
    } else {
      setSubmitOpen(false);
    }
  }

  return (
    <div className="student-runner" data-testid="student-test-runner">
      <header className="card student-runner-head">
        <div className="student-runner-top">
          <div>
            <p className="eyebrow">TEST IN PROGRESS</p>
            <h2 className="student-runner-title" data-testid="student-runner-title">{test.title}</h2>
            <div className="chip-row">
              <span className="chip chip-topic" data-testid="student-runner-subject">
                {topicLabel(test.subject)}
              </span>
              <span className="chip chip-muted">{test.grade}</span>
              <span className="chip chip-muted" data-testid="student-runner-student">{student.fullName}</span>
            </div>
          </div>
          <div className="student-runner-side">
            {test.timeLimitMinutes !== null && attempt.timerDeadlineAt !== null && (
              <TestTimer deadlineAt={attempt.timerDeadlineAt} onExpire={handleExpire} />
            )}
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={onExit}
              data-testid="student-exit"
            >
              Save &amp; exit
            </button>
          </div>
        </div>

        <div className="student-runner-progress-row">
          <span className="student-progress-text" data-testid="student-runner-progress">
            Question {total === 0 ? 0 : index + 1} of {total}
          </span>
          <span className="student-progress-text" data-testid="student-runner-answered">
            {progress.answeredCount} of {progress.totalCount} answered
          </span>
        </div>
        <div className="student-progress-bar" aria-hidden="true">
          <span style={{ width: `${answerPercent}%` }} />
        </div>
      </header>

      <div className="student-runner-layout">
        <section
          className="card student-question-card"
          data-testid="student-question-card"
          data-question-id={questionId}
          aria-label={`Question ${index + 1}`}
        >
          <div className="student-question-head">
            <div>
              <p className="eyebrow" data-testid="student-question-position">Question {total === 0 ? 0 : index + 1} of {total}</p>
              <div className="chip-row">
                {question ? (
                  <>
                    <span className="chip chip-id">{question.id}</span>
                    <span className="chip chip-topic">{topicLabel(question.topic)}</span>
                    <span className="chip chip-muted" data-testid="student-question-type">
                      {QUESTION_TYPE_LABEL[question.type]}
                    </span>
                  </>
                ) : (
                  <span className="chip chip-id">{questionId || 'No question'}</span>
                )}
              </div>
            </div>
          </div>

          {!question ? (
            <div className="student-question-missing" data-testid="student-question-missing">
              <p><strong>This question is not available.</strong></p>
              <p>
                It is no longer in the Question Bank. Leave it unanswered and continue to the next question.
              </p>
            </div>
          ) : !supported ? (
            <div className="student-question-missing" data-testid="student-question-unsupported">
              <p><strong>This question type is not supported yet.</strong></p>
              <p>Leave it unanswered and continue to the next question.</p>
            </div>
          ) : (
            <>
              <h3 className="student-question-text" data-testid="student-question-text">{question.text}</h3>
              <fieldset className="student-choices">
                <legend className="visually-hidden">Answer choices</legend>
                {question.choices.map((choice, choiceIndex) => {
                  const selected = selectedIndex === choiceIndex;
                  return (
                    <label
                      key={choiceIndex}
                      className={`student-choice${selected ? ' selected' : ''}`}
                      data-testid={`student-choice-label-${choiceIndex}`}
                    >
                      <input
                        type="radio"
                        name={`student-answer-${question.id}`}
                        checked={selected}
                        onChange={() => onAnswer(question.id, choiceIndex)}
                        data-testid={`student-choice-${choiceIndex}`}
                      />
                      <span className="student-choice-key" aria-hidden="true">
                        {String.fromCharCode(65 + choiceIndex)}
                      </span>
                      <span className="student-choice-text">{choice}</span>
                    </label>
                  );
                })}
              </fieldset>
            </>
          )}

          <div className="student-question-controls">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onNavigate(index - 1)}
              disabled={index <= 0}
              data-testid="student-prev"
            >
              <Icon name="back" /> Previous
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate(index + 1)}
              disabled={index >= total - 1}
              data-testid="student-next"
            >
              Next <Icon name="down" />
            </button>
          </div>
        </section>

        <aside className="card student-nav-card">
          <QuestionNavigation
            test={test}
            questions={questions}
            answers={attempt.answers}
            currentIndex={index}
            onSelect={onNavigate}
          />
          <div className="student-runner-submit">
            <button
              type="button"
              className="btn btn-primary"
              onClick={openSubmit}
              data-testid="student-submit"
            >
              Submit test
            </button>
            <p className="hint-line">Submit after you check all questions. Submitted tests are read-only.</p>
          </div>
        </aside>
      </div>

      {submitOpen && (
        <SubmitTestDialog
          test={test}
          questions={questions}
          attempt={attempt}
          errors={submitErrors}
          onSubmit={confirmSubmit}
          onCancel={() => {
            setSubmitOpen(false);
            setSubmitErrors([]);
          }}
        />
      )}
    </div>
  );
}
