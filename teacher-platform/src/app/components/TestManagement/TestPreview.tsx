import type { SchoolClass } from '@/core/classes/schoolClass';
import { topicLabel, type Question } from '@/core/questions/schema';
import {
  QUESTION_TYPE_LABEL,
  resolveTestQuestions,
} from '@/core/tests/testQuestions';
import {
  TEST_STATUS_LABEL,
  questionCountLabel,
  type TestPreviewData,
  type TestStatus,
} from '@/core/tests/teacherTest';
import { Icon } from '@/app/components/Icon';

interface TestPreviewProps {
  /** Test values from a saved test or the current unsaved editor form. */
  preview: TestPreviewData;
  /** Saved test status. Unsaved editor values show Draft. */
  status?: TestStatus;
  /** Current Question Bank questions used to show the selected content. */
  questions: readonly Question[];
  /** The saved class for preview.classId when it exists. */
  assignedClass: SchoolClass | null;
  onClose(): void;
  closeLabel?: string;
}

/** Read-only test preview. It does not save student answers. */
export function TestPreview({
  preview,
  status = 'draft',
  questions,
  assignedClass,
  onClose,
  closeLabel = 'Close',
}: TestPreviewProps) {
  const { entries, missingIds } = resolveTestQuestions(preview.questionIds, questions);
  const title = preview.title.trim() === '' ? 'Untitled test' : preview.title;
  const subjectText = preview.subject.trim() === '' ? 'No subject' : topicLabel(preview.subject);
  const gradeText = preview.grade.trim() === '' ? 'No grade' : preview.grade;
  const classText = preview.classId === null
    ? 'No class assigned'
    : assignedClass
      ? `${assignedClass.name} (${assignedClass.grade})`
      : 'Selected class (not found)';

  return (
    <div
      className="modal-layer test-preview-layer"
      role="dialog"
      aria-modal="true"
      aria-label="Test preview"
      data-testid="test-preview-modal"
    >
      <div className="modal-card test-preview-card">
        <div className="modal-head">
          <div>
            <h2 className="modal-title">Test preview</h2>
            <p className="modal-sub">Read-only teacher preview. Student answers are saved only in the Student tests tab.</p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-small"
            onClick={onClose}
            data-testid="test-preview-close"
          >
            <Icon name="close" /> {closeLabel}
          </button>
        </div>

        <div className="modal-body test-preview-body">
          <div className="test-preview-meta">
            <span className="chip chip-topic" data-testid="test-preview-subject">{subjectText}</span>
            <span className="chip chip-muted" data-testid="test-preview-grade">{gradeText}</span>
            <span className={`chip ${status === 'published' ? 'chip-ready' : 'chip-muted'}`} data-testid="test-preview-status">
              {TEST_STATUS_LABEL[status]}
            </span>
          </div>

          <h3 className="test-preview-title" data-testid="test-preview-title">{title}</h3>

          <div className="test-preview-notes">
            <div className={`test-preview-note${preview.description ? '' : ' empty'}`}>
              <h4>Description</h4>
              <p data-testid="test-preview-description">
                {preview.description ?? 'No description added.'}
              </p>
            </div>
            <div className={`test-preview-note${preview.instructions ? '' : ' empty'}`}>
              <h4>Instructions</h4>
              <p data-testid="test-preview-instructions">
                {preview.instructions ?? 'No instructions added.'}
              </p>
            </div>
          </div>

          <dl className="test-preview-facts">
            <div className="test-preview-fact">
              <dt>Questions</dt>
              <dd data-testid="test-preview-question-count">{questionCountLabel(entries.length)}</dd>
            </div>
            <div className="test-preview-fact">
              <dt>Assigned class</dt>
              <dd data-testid="test-preview-class">{classText}</dd>
            </div>
            <div className="test-preview-fact">
              <dt>Time limit</dt>
              <dd data-testid="test-preview-time">
                {preview.timeLimitMinutes === null
                  ? 'No time limit'
                  : `${preview.timeLimitMinutes} ${preview.timeLimitMinutes === 1 ? 'minute' : 'minutes'}`}
              </dd>
            </div>
          </dl>

          {missingIds.length > 0 && (
            <p className="test-preview-missing" data-testid="test-preview-missing">
              {missingIds.length === 1 ? '1 question reference is' : `${missingIds.length} question references are`} missing
              from the Question Bank. Remove missing references before saving.
            </p>
          )}

          {entries.length === 0 ? (
            <div className="selected-empty" data-testid="test-preview-empty">
              No questions are selected for this test yet.
            </div>
          ) : (
            <ol className="test-preview-questions" aria-label="Test questions">
              {entries.map((entry, index) => {
                const question = entry.question;
                const number = index + 1;
                return (
                  <li
                    key={entry.questionId}
                    className={`test-preview-question${question ? '' : ' missing'}`}
                    data-testid={`test-preview-question-${number}`}
                    data-question-id={entry.questionId}
                  >
                    <div className="test-preview-question-head">
                      <span className="test-preview-number">Question {number}</span>
                      {question ? (
                        <div className="chip-row">
                          <span className="chip chip-id">{question.id}</span>
                          <span className="chip chip-topic">{topicLabel(question.topic)}</span>
                          <span className="chip chip-muted" data-testid={`test-preview-type-${number}`}>
                            {QUESTION_TYPE_LABEL[question.type]}
                          </span>
                        </div>
                      ) : (
                        <div className="chip-row">
                          <span className="chip chip-id">{entry.questionId}</span>
                          <span className="chip chip-hard">Missing</span>
                        </div>
                      )}
                    </div>

                    {question ? (
                      <>
                        <p className="test-preview-question-text">{question.text}</p>
                        <ol className="test-preview-choices" aria-label={`Answer choices for question ${number}`}>
                          {question.choices.map((choice, choiceIndex) => {
                            const correct = choiceIndex === question.answer;
                            return (
                              <li
                                key={choiceIndex}
                                className={`test-preview-choice${correct ? ' correct' : ''}`}
                              >
                                <span className="test-preview-choice-key">{choiceIndex + 1}</span>
                                <span>{choice}</span>
                                {correct && <span className="test-preview-correct-label">Correct answer</span>}
                              </li>
                            );
                          })}
                        </ol>
                      </>
                    ) : (
                      <p className="test-preview-missing-text">
                        Missing question reference "{entry.questionId}". This question is no longer in the Question Bank.
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        <div className="modal-foot">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onClose}
            data-testid="test-preview-back"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
