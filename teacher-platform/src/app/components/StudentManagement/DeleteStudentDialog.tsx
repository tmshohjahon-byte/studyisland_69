import type { Student } from '@/core/students/student';
import { Icon } from '@/app/components/Icon';

interface DeleteStudentDialogProps {
  student: Student;
  onConfirm(): void;
  onCancel(): void;
}

/** Confirmation dialog shown before a student is removed from this browser. */
export function DeleteStudentDialog({ student, onConfirm, onCancel }: DeleteStudentDialogProps) {
  return (
    <div
      className="modal-layer"
      role="dialog"
      aria-modal="true"
      aria-label="Delete student"
      data-testid="student-delete-modal"
    >
      <div className="modal-card student-delete-card">
        <div className="modal-head">
          <div>
            <h2 className="modal-title">Delete student</h2>
            <p className="modal-sub">This action cannot be undone.</p>
          </div>
        </div>
        <div className="modal-body">
          <p className="student-delete-text">
            Delete <strong>{student.fullName}</strong>? This removes the student from this browser. The internal ID,
            Student ID, grade and class assignment will be removed.
          </p>
        </div>
        <div className="modal-foot">
          {/* Cancel takes focus first, so a stray Enter key does not delete the student. */}
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancel}
            autoFocus
            data-testid="student-delete-cancel"
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            data-testid="student-delete-confirm"
          >
            <Icon name="delete" /> Delete student
          </button>
        </div>
      </div>
    </div>
  );
}
