import type { TeacherTest } from '@/core/tests/teacherTest';
import { Icon } from '@/app/components/Icon';

interface DeleteTestDialogProps {
  test: TeacherTest;
  onConfirm(): void;
  onCancel(): void;
}

/** Confirmation dialog shown before a draft test is removed from this browser. */
export function DeleteTestDialog({ test, onConfirm, onCancel }: DeleteTestDialogProps) {
  return (
    <div
      className="modal-layer"
      role="dialog"
      aria-modal="true"
      aria-label="Delete test"
      data-testid="test-delete-modal"
    >
      <div className="modal-card test-delete-card">
        <div className="modal-head">
          <div>
            <h2 className="modal-title">Delete test</h2>
            <p className="modal-sub">This action cannot be undone.</p>
          </div>
        </div>
        <div className="modal-body">
          <p className="test-delete-text">
            Delete <strong>{test.title}</strong>? This removes the draft test from this browser. The questions in the
            Question Bank are not changed.
          </p>
        </div>
        <div className="modal-foot">
          {/* Cancel takes focus first, so a stray Enter key does not delete the test. */}
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancel}
            autoFocus
            data-testid="test-delete-cancel"
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            data-testid="test-delete-confirm"
          >
            <Icon name="delete" /> Delete test
          </button>
        </div>
      </div>
    </div>
  );
}
