import type { SchoolClass } from '@/core/classes/schoolClass';
import { topicLabel } from '@/core/questions/schema';
import {
  TEST_STATUS_LABEL,
  questionCountLabel,
  type TeacherTest,
} from '@/core/tests/teacherTest';
import { formatDisplayDate } from '@/core/utils/format';
import { Icon } from '@/app/components/Icon';

interface TestCardProps {
  test: TeacherTest;
  /** The saved class for test.classId, or null when no class is assigned. */
  assignedClass: SchoolClass | null;
  missingQuestionCount: number;
  /** Number of submitted student attempts for this test. */
  submittedAttemptCount: number;
  onPreview(test: TeacherTest): void;
  onEdit(test: TeacherTest): void;
  onDelete(test: TeacherTest): void;
  onPublish(test: TeacherTest): void;
  onUnpublish(test: TeacherTest): void;
}

/** One saved test in the tests dashboard. All facts come from the saved test record. */
export function TestCard({
  test,
  assignedClass,
  missingQuestionCount,
  submittedAttemptCount,
  onPreview,
  onEdit,
  onDelete,
  onPublish,
  onUnpublish,
}: TestCardProps) {
  const published = test.status === 'published';

  return (
    <article className="card test-card" data-testid={`test-card-${test.id}`}>
      <div className="test-card-top">
        <span className="test-icon"><Icon name="tests" /></span>
        <span
          className={`chip ${published ? 'chip-ready' : 'chip-muted'}`}
          data-testid={`test-status-${test.id}`}
        >
          {TEST_STATUS_LABEL[test.status]}
        </span>
      </div>

      <h3 className="test-name" data-testid={`test-title-${test.id}`}>{test.title}</h3>

      <div className="chip-row">
        <span className="chip chip-topic" data-testid={`test-subject-${test.id}`}>
          {topicLabel(test.subject)}
        </span>
        <span className="chip chip-muted" data-testid={`test-grade-${test.id}`}>{test.grade}</span>
      </div>

      <dl className="test-facts">
        <div>
          <dt>Questions</dt>
          <dd data-testid={`test-questions-${test.id}`}>{questionCountLabel(test.questionIds.length)}</dd>
        </div>
        <div>
          <dt>Assigned class</dt>
          <dd data-testid={`test-class-${test.id}`}>{assignedClass?.name ?? 'No class assigned'}</dd>
        </div>
        <div>
          <dt>Submitted attempts</dt>
          <dd data-testid={`test-attempts-${test.id}`}>
            {submittedAttemptCount} submitted {submittedAttemptCount === 1 ? 'attempt' : 'attempts'}
          </dd>
        </div>
        <div>
          <dt>Last updated</dt>
          <dd>
            <time dateTime={test.updatedAt} data-testid={`test-updated-${test.id}`}>
              {formatDisplayDate(test.updatedAt)}
            </time>
          </dd>
        </div>
      </dl>

      {missingQuestionCount > 0 && (
        <p className="test-missing-note" data-testid={`test-missing-${test.id}`}>
          {missingQuestionCount === 1 ? '1 question is' : `${missingQuestionCount} questions are`} no longer in the
          Question Bank. Edit the test to remove missing references.
        </p>
      )}

      <div className="test-actions">
        <button
          type="button"
          className="btn btn-primary btn-small"
          onClick={() => onPreview(test)}
          data-testid={`test-preview-${test.id}`}
        >
          <Icon name="preview" /> Preview
        </button>
        {published ? (
          <button
            type="button"
            className="btn btn-ghost btn-small"
            onClick={() => onUnpublish(test)}
            data-testid={`test-unpublish-${test.id}`}
          >
            <Icon name="reset" /> Unpublish
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-ghost btn-small"
            onClick={() => onPublish(test)}
            data-testid={`test-publish-${test.id}`}
          >
            <Icon name="ready" /> Publish
          </button>
        )}
        <button
          type="button"
          className="btn btn-ghost btn-small"
          onClick={() => onEdit(test)}
          disabled={published}
          title={published ? 'Unpublish this test before editing it.' : undefined}
          data-testid={`test-edit-${test.id}`}
        >
          <Icon name="edit" /> Edit
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-small btn-ghost-danger"
          onClick={() => onDelete(test)}
          disabled={published}
          title={published ? 'Unpublish this test before deleting it.' : undefined}
          data-testid={`test-delete-${test.id}`}
        >
          <Icon name="delete" /> Delete
        </button>
      </div>
    </article>
  );
}
