import { topicLabel, type Question } from '@/core/questions/schema';
import type { TeacherTest } from '@/core/tests/teacherTest';
import { Icon } from '@/app/components/Icon';

interface QuestionDeleteDialogProps {
  question: Question;
  /** Saved tests that still use this question id. They are never changed by deleting a question. */
  referencingTests: readonly TeacherTest[];
  onConfirm(): void;
  onCancel(): void;
}

/** Confirmation dialog for deleting one question from the bank. */
export function QuestionDeleteDialog({
  question,
  referencingTests,
  onConfirm,
  onCancel,
}: QuestionDeleteDialogProps) {
  const count = referencingTests.length;

  return (
    <div
      className="modal-layer"
      role="dialog"
      aria-modal="true"
      aria-label="Delete question"
      data-testid={`delete-confirm-${question.id}`}
    >
      <div className="modal-card question-delete-card">
        <div className="modal-head">
          <div>
            <h2 className="modal-title">Delete question</h2>
            <p className="modal-sub">This action cannot be undone.</p>
          </div>
        </div>
        <div className="modal-body">
          <p className="question-delete-text">
            Delete <strong>{question.id}</strong>?
          </p>
          <p className="question-delete-text question-delete-summary">
            {question.text} · {topicLabel(question.topic)} · {question.choices.length} answer{' '}
            {question.choices.length === 1 ? 'option' : 'options'}
          </p>
          {count > 0 ? (
            <div
              className="question-delete-warning"
              role="note"
              data-testid={`delete-tests-warning-${question.id}`}
            >
              <p>
                <strong>
                  {count} {count === 1 ? 'saved test uses' : 'saved tests use'} this question.
                </strong>
              </p>
              <ul>
                {referencingTests.slice(0, 5).map((test) => (
                  <li key={test.id}>{test.title}</li>
                ))}
              </ul>
              {count > 5 && <p>And {count - 5} more tests.</p>}
              <p>
                If you delete this question, it will be missing in saved tests. The tests are not changed.
              </p>
            </div>
          ) : (
            <p className="question-delete-note" data-testid={`delete-tests-warning-${question.id}`}>
              No saved tests use this question.
            </p>
          )}
        </div>
        <div className="modal-foot">
          {/* Cancel takes focus first, so a stray Enter key does not delete the question. */}
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancel}
            autoFocus
            data-testid={`q-delete-no-${question.id}`}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            data-testid={`q-delete-yes-${question.id}`}
          >
            <Icon name="delete" /> Delete question
          </button>
        </div>
      </div>
    </div>
  );
}
