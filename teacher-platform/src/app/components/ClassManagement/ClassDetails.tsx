import {
  CLASS_STATUS_LABEL,
  classStatus,
  classSubjectLabel,
  formatClassDate,
  studentCountLabel,
  type SchoolClass,
} from '@/core/classes/schoolClass';
import type { Student } from '@/core/students/student';
import { Icon } from '@/app/components/Icon';

interface ClassDetailsProps {
  schoolClass: SchoolClass;
  /** Saved students whose classId matches this class. The parent filters the shared list. */
  students: Student[];
  onBack(): void;
  onViewStudent(studentId: string): void;
}

/** Read-only details of one class, including its actual assigned students. */
export function ClassDetails({ schoolClass, students, onBack, onViewStudent }: ClassDetailsProps) {
  const status = classStatus(students.length);
  const studentCount = studentCountLabel(students.length);

  return (
    <section className="tab-panel" aria-label="Class details" data-testid="class-details">
      <div className="class-details-bar">
        <button type="button" className="btn btn-ghost btn-small" onClick={onBack} data-testid="class-details-back">
          <Icon name="back" /> Back to classes
        </button>
      </div>

      <section className="card class-detail-card">
        <div className="class-detail-head">
          <span className="class-icon class-icon-large"><Icon name="classes" /></span>
          <div className="class-detail-title-wrap">
            <p className="eyebrow">CLASS DETAILS</p>
            <div className="class-detail-title-row">
              <h2 className="class-detail-title" data-testid="class-details-name">{schoolClass.name}</h2>
              <span
                className={`chip ${status === 'active' ? 'chip-ready' : 'chip-muted'}`}
                data-testid="class-details-status"
              >
                {CLASS_STATUS_LABEL[status]}
              </span>
            </div>
          </div>
        </div>

        <p
          className={`class-detail-description${schoolClass.description ? '' : ' is-empty'}`}
          data-testid="class-details-description"
        >
          {schoolClass.description ?? 'No description added for this class.'}
        </p>

        <dl className="class-fact-grid">
          <div className="class-fact-box">
            <dt>Grade</dt>
            <dd data-testid="class-details-grade">{schoolClass.grade}</dd>
          </div>
          <div className="class-fact-box">
            <dt>Subject</dt>
            <dd data-testid="class-details-subject">{classSubjectLabel(schoolClass.subject)}</dd>
          </div>
          <div className="class-fact-box">
            <dt>Students</dt>
            <dd data-testid="class-details-students">{studentCount}</dd>
          </div>
          <div className="class-fact-box">
            <dt>Created</dt>
            <dd>
              <time dateTime={schoolClass.createdAt} data-testid="class-details-created">
                {formatClassDate(schoolClass.createdAt)}
              </time>
            </dd>
          </div>
        </dl>
      </section>

      <section className="card class-roster-card">
        <div className="card-heading">
          <span className="card-icon card-icon-gold"><Icon name="classes" /></span>
          <div>
            <h2 className="card-title">Student list</h2>
            <p className="card-sub">Students enrolled in this class</p>
          </div>
        </div>

        {students.length === 0 ? (
          <div className="empty-card class-roster-empty" data-testid="class-student-empty">
            <span className="empty-mark"><Icon name="classes" /></span>
            <p className="empty-title">No students yet</p>
            <p className="hint-line">This class has no students yet. Assign a student from the Students tab.</p>
          </div>
        ) : (
          <ul className="class-student-list" aria-label="Students">
            {students.map((student) => (
              <li key={student.id}>
                <button
                  type="button"
                  className="class-student-row"
                  onClick={() => onViewStudent(student.id)}
                  aria-label={`View profile for ${student.fullName}`}
                  data-testid={`class-student-${student.id}`}
                >
                  <span className="class-student-avatar"><Icon name="students" /></span>
                  <span className="class-student-info">
                    <span className="class-student-name">{student.fullName}</span>
                    <span className="class-student-meta">{student.studentNumber} · {student.grade}</span>
                  </span>
                  <span className="class-student-cta">View profile</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}
