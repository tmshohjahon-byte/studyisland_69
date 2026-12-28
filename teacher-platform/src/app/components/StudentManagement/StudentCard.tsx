import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  NO_CLASS_LABEL,
  STUDENT_STATUS_LABEL,
  studentStatus,
  type Student,
} from '@/core/students/student';
import { formatDisplayDate } from '@/core/utils/format';
import { Icon } from '@/app/components/Icon';

interface StudentCardProps {
  student: Student;
  /** The saved class record for student.classId, or null when the student has no class. */
  assignedClass: SchoolClass | null;
  onView(id: string): void;
  onEdit(student: Student): void;
  onDelete(student: Student): void;
}

/** One student in the student dashboard. Status and class come from the saved records. */
export function StudentCard({ student, assignedClass, onView, onEdit, onDelete }: StudentCardProps) {
  const status = studentStatus(assignedClass !== null);

  return (
    <article className="card student-card" data-testid={`student-card-${student.id}`}>
      <div className="student-card-top">
        <span className="student-icon"><Icon name="students" /></span>
        <span
          className={`chip ${status === 'assigned' ? 'chip-ready' : 'chip-muted'}`}
          data-testid={`student-status-${student.id}`}
        >
          {STUDENT_STATUS_LABEL[status]}
        </span>
      </div>

      <h3 className="student-name" data-testid={`student-name-${student.id}`}>{student.fullName}</h3>

      <div className="chip-row">
        <span
          className="chip chip-id student-number-chip"
          title="Student ID"
          data-testid={`student-number-${student.id}`}
        >
          {student.studentNumber}
        </span>
        <span className="chip chip-muted">{student.grade}</span>
      </div>

      <dl className="student-facts">
        <div>
          <dt>Assigned class</dt>
          <dd data-testid={`student-class-${student.id}`}>{assignedClass?.name ?? NO_CLASS_LABEL}</dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>
            <time dateTime={student.createdAt} data-testid={`student-created-${student.id}`}>
              {formatDisplayDate(student.createdAt)}
            </time>
          </dd>
        </div>
      </dl>

      <div className="student-actions">
        <button
          type="button"
          className="btn btn-primary btn-small"
          onClick={() => onView(student.id)}
          data-testid={`student-view-${student.id}`}
        >
          <Icon name="preview" /> View profile
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-small"
          onClick={() => onEdit(student)}
          data-testid={`student-edit-${student.id}`}
        >
          <Icon name="edit" /> Edit
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-small btn-ghost-danger"
          onClick={() => onDelete(student)}
          data-testid={`student-delete-${student.id}`}
        >
          <Icon name="delete" /> Delete
        </button>
      </div>
    </article>
  );
}
