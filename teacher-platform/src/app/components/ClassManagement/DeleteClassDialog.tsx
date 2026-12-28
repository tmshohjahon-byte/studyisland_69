import type { SchoolClass } from '@/core/classes/schoolClass';
import { Icon } from '@/app/components/Icon';

interface DeleteClassDialogProps {
  schoolClass: SchoolClass;
  /** Students that will become unassigned, not deleted, when this class is removed. */
  assignedStudentCount: number;
  onConfirm(): void;
  onCancel(): void;
}

/** Confirmation dialog shown before a class is removed from this browser. */
export function DeleteClassDialog({
  schoolClass,
  assignedStudentCount,
  onConfirm,
  onCancel,
}: DeleteClassDialogProps) {
  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label="Delete class" data-testid="class-delete-modal">
      <div className="modal-card class-delete-card">
        <div className="modal-head">
          <div>
            <h2 className="modal-title">Delete class</h2>
            <p className="modal-sub">This action cannot be undone.</p>
          </div>
        </div>
        <div className="modal-body">
          <p className="class-delete-text">
            Delete <strong>{schoolClass.name}</strong>? This removes the class from this browser. The class ID, grade,
            subject and description will be removed.
          </p>
          {assignedStudentCount > 0 && (
            <p className="class-delete-text class-delete-note" data-testid="class-delete-students-note">
              {assignedStudentCount === 1
                ? '1 student is assigned to this class. The student will stay in Students and become unassigned.'
                : `${assignedStudentCount} students are assigned to this class. They will stay in Students and become unassigned.`}
            </p>
          )}
        </div>
        <div className="modal-foot">
          {/* Cancel takes focus first, so a stray Enter key does not delete the class. */}
          <button type="button" className="btn btn-ghost" onClick={onCancel} autoFocus data-testid="class-delete-cancel">
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm} data-testid="class-delete-confirm">
            <Icon name="delete" /> Delete class
          </button>
        </div>
      </div>
    </div>
  );
}
