import type { SchoolClass } from '@/core/classes/schoolClass';
import { topicLabel } from '@/core/questions/schema';
import { questionCountLabel, type TeacherTest } from '@/core/tests/teacherTest';
import type { StudentTestStatus } from '@/core/attempts/actions';
import { Icon } from '@/app/components/Icon';

export const STUDENT_TEST_STATUS_LABEL: Record<StudentTestStatus, string> = {
  available: 'Available',
  'in-progress': 'In progress',
  submitted: 'Submitted',
};

interface StudentTestCardProps {
  test: TeacherTest;
  /** The saved class for test.classId, or null when the test has no class. */
  assignedClass: SchoolClass | null;
  status: StudentTestStatus;
  onStart(test: TeacherTest): void;
  onViewResult(test: TeacherTest): void;
}

/** One published test that is available to the selected student. */
export function StudentTestCard({ test, assignedClass, status, onStart, onViewResult }: StudentTestCardProps) {
  const timeText = test.timeLimitMinutes === null
    ? 'No time limit'
    : `${test.timeLimitMinutes} ${test.timeLimitMinutes === 1 ? 'minute' : 'minutes'}`;
  const classText = test.classId === null
    ? 'No class assigned'
    : assignedClass?.name ?? 'Class not found';

  let action;
  if (status === 'submitted') {
    action = (
      <button
        type="button"
        className="btn btn-ghost btn-small"
        onClick={() => onViewResult(test)}
        data-testid={`student-test-result-${test.id}`}
      >
        <Icon name="preview" /> View result
      </button>
    );
  } else if (status === 'in-progress') {
    action = (
      <button
        type="button"
        className="btn btn-primary btn-small"
        onClick={() => onStart(test)}
        data-testid={`student-test-continue-${test.id}`}
      >
        Continue test
      </button>
    );
  } else {
    action = (
      <button
        type="button"
        className="btn btn-primary btn-small"
        onClick={() => onStart(test)}
        data-testid={`student-test-start-${test.id}`}
      >
        Start test
      </button>
    );
  }

  return (
    <article className="card test-card student-test-card" data-testid={`student-test-card-${test.id}`}>
      <div className="test-card-top">
        <span className="test-icon"><Icon name="tests" /></span>
        <span
          className={`chip student-status-chip ${status === 'submitted' ? 'chip-ready' : status === 'in-progress' ? 'chip-warn' : 'chip-muted'}`}
          data-testid={`student-test-status-${test.id}`}
        >
          {STUDENT_TEST_STATUS_LABEL[status]}
        </span>
      </div>

      <h3 className="test-name" data-testid={`student-test-title-${test.id}`}>{test.title}</h3>

      <div className="chip-row">
        <span className="chip chip-topic" data-testid={`student-test-subject-${test.id}`}>
          {topicLabel(test.subject)}
        </span>
        <span className="chip chip-muted" data-testid={`student-test-grade-${test.id}`}>{test.grade}</span>
      </div>

      <dl className="test-facts">
        <div>
          <dt>Questions</dt>
          <dd data-testid={`student-test-questions-${test.id}`}>{questionCountLabel(test.questionIds.length)}</dd>
        </div>
        <div>
          <dt>Time limit</dt>
          <dd data-testid={`student-test-time-${test.id}`}>{timeText}</dd>
        </div>
        <div>
          <dt>Assigned class</dt>
          <dd data-testid={`student-test-class-${test.id}`}>{classText}</dd>
        </div>
      </dl>

      <div className="test-actions student-test-card-actions">
        {action}
      </div>
    </article>
  );
}
