import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  NO_CLASS_LABEL,
  STUDENT_STATUS_LABEL,
  studentStatus,
  type Student,
} from '@/core/students/student';
import { formatDisplayDate } from '@/core/utils/format';
import { Icon } from '@/app/components/Icon';

interface StudentProfileProps {
  student: Student;
  assignedClass: SchoolClass | null;
  onBack(): void;
}

/** Read-only profile of one student, with an honest empty state for learning results. */
export function StudentProfile({ student, assignedClass, onBack }: StudentProfileProps) {
  const status = studentStatus(assignedClass !== null);

  return (
    <section className="tab-panel" aria-label="Student profile" data-testid="student-profile">
      <div className="student-profile-bar">
        <button
          type="button"
          className="btn btn-ghost btn-small"
          onClick={onBack}
          data-testid="student-profile-back"
        >
          <Icon name="back" /> Back to students
        </button>
      </div>

      <section className="card student-detail-card">
        <div className="student-detail-head">
          <span className="student-icon student-icon-large"><Icon name="students" /></span>
          <div className="student-detail-title-wrap">
            <p className="eyebrow">STUDENT PROFILE</p>
            <div className="student-detail-title-row">
              <h2 className="student-detail-title" data-testid="student-profile-name">{student.fullName}</h2>
              <span
                className={`chip ${status === 'assigned' ? 'chip-ready' : 'chip-muted'}`}
                data-testid="student-profile-status"
              >
                {STUDENT_STATUS_LABEL[status]}
              </span>
            </div>
          </div>
        </div>

        <dl className="student-fact-grid">
          <div className="student-fact-box">
            <dt>Student ID</dt>
            <dd data-testid="student-profile-number">{student.studentNumber}</dd>
          </div>
          <div className="student-fact-box">
            <dt>Grade</dt>
            <dd data-testid="student-profile-grade">{student.grade}</dd>
          </div>
          <div className="student-fact-box">
            <dt>Assigned class</dt>
            <dd data-testid="student-profile-class">{assignedClass?.name ?? NO_CLASS_LABEL}</dd>
          </div>
          <div className="student-fact-box">
            <dt>Created</dt>
            <dd>
              <time dateTime={student.createdAt} data-testid="student-profile-created">
                {formatDisplayDate(student.createdAt)}
              </time>
            </dd>
          </div>
          <div className="student-fact-box">
            <dt>Last updated</dt>
            <dd>
              <time dateTime={student.updatedAt} data-testid="student-profile-updated">
                {formatDisplayDate(student.updatedAt)}
              </time>
            </dd>
          </div>
        </dl>
      </section>

      <section className="card student-progress-card">
        <div className="card-heading">
          <span className="card-icon card-icon-gold"><Icon name="topics" /></span>
          <div>
            <h2 className="card-title">Academic progress</h2>
            <p className="card-sub">Learning results for this student</p>
          </div>
        </div>

        <div className="empty-card student-progress-empty" data-testid="student-profile-progress-empty">
          <span className="empty-mark"><Icon name="topics" /></span>
          <p className="empty-title">No academic progress yet</p>
          <p className="hint-line">
            Learning results are not available yet. Scores, quiz results, attendance and progress reports will
            appear here when that system is added.
          </p>
        </div>
      </section>
    </section>
  );
}
