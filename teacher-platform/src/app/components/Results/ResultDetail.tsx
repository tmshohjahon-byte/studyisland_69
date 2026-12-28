import { ATTEMPT_STATUS_LABEL } from '@/core/attempts/studentTestAttempt';
import {
  resultCountLabel,
  resultScoreLabel,
  type SubmittedResultRow,
} from '@/core/results/results';
import { formatDisplayDateTime } from '@/core/utils/format';
import { Icon } from '@/app/components/Icon';

interface ResultDetailProps {
  row: SubmittedResultRow;
  onBack(): void;
}

/** Read-only summary of one submitted attempt. Student answers and correct answers are never shown. */
export function ResultDetail({ row, onBack }: ResultDetailProps) {
  return (
    <div className="results-detail" data-testid="result-detail">
      <div className="results-detail-bar">
        <button
          type="button"
          className="btn btn-ghost btn-small"
          onClick={onBack}
          data-testid="result-detail-back"
        >
          <Icon name="back" /> Back to results
        </button>
      </div>

      <section className="card result-detail-card">
        <div className="result-detail-head">
          <span className="student-icon student-icon-large"><Icon name="tests" /></span>
          <div className="result-detail-title-wrap">
            <p className="eyebrow">SUBMITTED RESULT · READ ONLY</p>
            <div className="result-detail-title-row">
              <h2 className="result-detail-title" data-testid="result-detail-student">{row.studentName}</h2>
              <span className="chip chip-ready result-status-chip" data-testid="result-detail-status">
                {ATTEMPT_STATUS_LABEL.submitted}
              </span>
            </div>
            <p className="result-detail-sub" data-testid="result-detail-test">{row.testTitle}</p>
          </div>
        </div>

        <dl className="result-detail-facts">
          <div className="result-detail-fact">
            <dt>Student</dt>
            <dd data-testid="result-detail-student-name">{row.studentName}</dd>
          </div>
          <div className="result-detail-fact">
            <dt>Student ID</dt>
            <dd data-testid="result-detail-student-id">{row.studentNumber}</dd>
          </div>
          <div className="result-detail-fact">
            <dt>Class</dt>
            <dd data-testid="result-detail-class">{row.className}</dd>
          </div>
          <div className="result-detail-fact result-detail-fact-wide">
            <dt>Test</dt>
            <dd data-testid="result-detail-test-title">{row.testTitle}</dd>
          </div>
          <div className="result-detail-fact">
            <dt>Subject</dt>
            <dd data-testid="result-detail-subject">{row.subjectName}</dd>
          </div>
          <div className="result-detail-fact result-detail-fact-wide">
            <dt>Submitted at</dt>
            <dd>
              <time dateTime={row.submittedAt} data-testid="result-detail-submitted">
                {formatDisplayDateTime(row.submittedAt)}
              </time>
            </dd>
          </div>
        </dl>
      </section>

      <section className="card result-detail-score-card" aria-label="Result summary">
        <div className="result-score-ring">
          <strong data-testid="result-detail-score">{resultScoreLabel(row.scorePercentage)}</strong>
          <span>Score</span>
        </div>
        <dl className="result-detail-counts">
          <div>
            <dt>Correct answers</dt>
            <dd data-testid="result-detail-correct">{resultCountLabel(row.correctCount)}</dd>
          </div>
          <div>
            <dt>Incorrect answers</dt>
            <dd data-testid="result-detail-incorrect">{resultCountLabel(row.incorrectCount)}</dd>
          </div>
          <div>
            <dt>Unanswered</dt>
            <dd data-testid="result-detail-unanswered">{resultCountLabel(row.unansweredCount)}</dd>
          </div>
          <div>
            <dt>Total questions</dt>
            <dd data-testid="result-detail-total">{resultCountLabel(row.totalQuestions)}</dd>
          </div>
        </dl>
      </section>

      <p className="result-detail-note" data-testid="result-detail-readonly">
        This review is read-only. Student answers cannot be edited, and correct answers are not shown.
      </p>
    </div>
  );
}
