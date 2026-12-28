import type { Question } from '@/core/questions/schema';
import type { TeacherTest } from '@/core/tests/teacherTest';
import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import { answerProgress } from '@/core/attempts/actions';

interface SubmitTestDialogProps {
  test: TeacherTest;
  questions: readonly Question[];
  attempt: StudentTestAttempt;
  errors: string[];
  onSubmit(): void;
  onCancel(): void;
}

/** Confirmation dialog before a test attempt is submitted and becomes read-only. */
export function SubmitTestDialog({
  test,
  questions,
  attempt,
  errors,
  onSubmit,
  onCancel,
}: SubmitTestDialogProps) {
  const progress = answerProgress(test, questions, attempt.answers);

  return (
    <div
      className="modal-layer"
      role="dialog"
      aria-modal="true"
      aria-label="Submit test"
      data-testid="student-submit-dialog"
    >
      <div className="modal-card student-submit-card">
        <div className="modal-head">
          <div>
            <h2 className="modal-title">Submit test?</h2>
            <p className="modal-sub">{test.title}</p>
          </div>
        </div>
        <div className="modal-body">
          <p className="student-submit-text">
            You answered <strong data-testid="student-submit-answered">{progress.answeredCount}</strong> of{' '}
            <strong data-testid="student-submit-total">{progress.totalCount}</strong> questions.
          </p>
          <p className="student-submit-text">
            Unanswered: <strong data-testid="student-submit-unanswered">{progress.unansweredCount}</strong>
          </p>

          {progress.unansweredCount > 0 ? (
            <div className="student-submit-warning" role="note" data-testid="student-submit-warning">
              <p>
                <strong>
                  {progress.unansweredCount}{' '}
                  {progress.unansweredCount === 1 ? 'question is' : 'questions are'} unanswered.
                </strong>
              </p>
              <p>Unanswered questions will stay unanswered. Cancel to go back and answer them.</p>
            </div>
          ) : (
            <p className="student-submit-ready" data-testid="student-submit-ready">
              All questions are answered. After you submit, you cannot change your answers.
            </p>
          )}

          <p className="hint-line">You cannot change answers after you submit this test.</p>

          {errors.length > 0 && (
            <div className="form-errors" role="alert" data-testid="student-submit-errors">
              <p>The test was not submitted:</p>
              <ul>
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="modal-foot">
          {/* Cancel takes focus first, so a stray Enter key does not submit the test. */}
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancel}
            autoFocus
            data-testid="student-submit-cancel"
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onSubmit}
            data-testid="student-submit-confirm"
          >
            Submit test
          </button>
        </div>
      </div>
    </div>
  );
}
