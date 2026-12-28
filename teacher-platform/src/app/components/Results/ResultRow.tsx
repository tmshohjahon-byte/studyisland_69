import { ATTEMPT_STATUS_LABEL } from '@/core/attempts/studentTestAttempt';
import { resultCountLabel, resultScoreLabel, type SubmittedResultRow } from '@/core/results/results';
import { formatDisplayDateTime } from '@/core/utils/format';

interface ResultRowProps {
  row: SubmittedResultRow;
  onOpen(attemptId: string): void;
}

/** One clickable submitted result row. On small screens the cells become labelled cards. */
export function ResultRow({ row, onOpen }: ResultRowProps) {
  const id = row.attempt.id;
  const open = () => onOpen(id);

  return (
    <tr
      className="result-row"
      onClick={open}
      data-testid={`result-row-${id}`}
      data-attempt-id={id}
    >
      <td className="result-cell result-cell-student" data-label="Student">
        <button
          type="button"
          className="result-open-btn"
          onClick={(event) => {
            event.stopPropagation();
            open();
          }}
          aria-label={`Open result for ${row.studentName}`}
          data-testid={`result-open-${id}`}
        >
          {row.studentName}
        </button>
      </td>
      <td className="result-cell" data-label="Student ID" data-testid={`result-student-number-${id}`}>
        {row.studentNumber}
      </td>
      <td className="result-cell" data-label="Class" data-testid={`result-class-${id}`}>
        {row.className}
      </td>
      <td className="result-cell result-cell-test" data-label="Test" data-testid={`result-test-${id}`}>
        {row.testTitle}
      </td>
      <td className="result-cell" data-label="Subject" data-testid={`result-subject-${id}`}>
        {row.subjectName}
      </td>
      <td className="result-cell" data-label="Status" data-testid={`result-status-${id}`}>
        <span className="chip chip-ready result-status-chip">{ATTEMPT_STATUS_LABEL.submitted}</span>
      </td>
      <td className="result-cell result-cell-score" data-label="Score" data-testid={`result-score-${id}`}>
        {resultScoreLabel(row.scorePercentage)}
      </td>
      <td className="result-cell" data-label="Correct" data-testid={`result-correct-${id}`}>
        {resultCountLabel(row.correctCount)}
      </td>
      <td className="result-cell" data-label="Incorrect" data-testid={`result-incorrect-${id}`}>
        {resultCountLabel(row.incorrectCount)}
      </td>
      <td className="result-cell" data-label="Unanswered" data-testid={`result-unanswered-${id}`}>
        {resultCountLabel(row.unansweredCount)}
      </td>
      <td className="result-cell result-cell-submitted" data-label="Submitted At">
        <time dateTime={row.submittedAt} data-testid={`result-submitted-${id}`}>
          {formatDisplayDateTime(row.submittedAt)}
        </time>
      </td>
    </tr>
  );
}
