import {
  CLASS_STATUS_LABEL,
  classStatus,
  classSubjectLabel,
  formatClassDate,
  studentCountLabel,
  type SchoolClass,
} from '@/core/classes/schoolClass';
import { Icon } from '@/app/components/Icon';

interface ClassCardProps {
  schoolClass: SchoolClass;
  /** Counted from saved Student records. The class does not store its own copy. */
  studentCount: number;
  onView(id: string): void;
  onEdit(schoolClass: SchoolClass): void;
  onDelete(schoolClass: SchoolClass): void;
}

/** One class in the class dashboard. Student data comes from the shared student list. */
export function ClassCard({ schoolClass, studentCount, onView, onEdit, onDelete }: ClassCardProps) {
  const status = classStatus(studentCount);

  return (
    <article className="card class-card" data-testid={`class-card-${schoolClass.id}`}>
      <div className="class-card-top">
        <span className="class-icon"><Icon name="classes" /></span>
        <span
          className={`chip ${status === 'active' ? 'chip-ready' : 'chip-muted'}`}
          data-testid={`class-status-${schoolClass.id}`}
        >
          {CLASS_STATUS_LABEL[status]}
        </span>
      </div>

      <h3 className="class-name" data-testid={`class-name-${schoolClass.id}`}>{schoolClass.name}</h3>

      <div className="chip-row">
        <span className="chip chip-muted">{schoolClass.grade}</span>
        <span className="chip chip-topic">{classSubjectLabel(schoolClass.subject)}</span>
      </div>

      <dl className="class-facts">
        <div>
          <dt>Students</dt>
          <dd data-testid={`class-student-count-${schoolClass.id}`}>{studentCountLabel(studentCount)}</dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>
            <time dateTime={schoolClass.createdAt} data-testid={`class-created-${schoolClass.id}`}>
              {formatClassDate(schoolClass.createdAt)}
            </time>
          </dd>
        </div>
      </dl>

      <div className="class-actions">
        <button
          type="button"
          className="btn btn-primary btn-small"
          onClick={() => onView(schoolClass.id)}
          data-testid={`class-view-${schoolClass.id}`}
        >
          <Icon name="preview" /> View class
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-small"
          onClick={() => onEdit(schoolClass)}
          data-testid={`class-edit-${schoolClass.id}`}
        >
          <Icon name="edit" /> Edit
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-small btn-ghost-danger"
          onClick={() => onDelete(schoolClass)}
          data-testid={`class-delete-${schoolClass.id}`}
        >
          <Icon name="delete" /> Delete
        </button>
      </div>
    </article>
  );
}
