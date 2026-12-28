import type { Question } from '@/core/questions/schema';
import type { Student } from '@/core/students/student';
import type { TeacherTest } from '@/core/tests/teacherTest';
import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import { gradingIssues } from '@/core/attempts/actions';
import { formatDisplayDate } from '@/core/utils/format';
import { Icon } from '@/app/components/Icon';

interface TestSubmissionResultProps {
  attempt: StudentTestAttempt;
  test: TeacherTest;
  student: Student;
  questions: readonly Question[];
  onBack(): void;
}

/** Read-only confirmation and basic score after a student submits a test. */
export function TestSubmissionResult({
  attempt,
  test,
  student,
  questions,
  onBack,
}: TestSubmissionResultProps) {
  const issues = gradingIssues(test, questions);
  const issueCount = issues.missingQuestionIds.length + issues.ungradableQuestionIds.length;
  const hasScore =
    attempt.scorePercentage !== null &&
    attempt.correctCount !== null &&
    attempt.incorrectCount !== null &&
    attempt.unansweredCount !== null;
  const submittedAt = attempt.submittedAt ?? attempt.startedAt;

  return (
    <div className="student-result" data-testid="student-test-result">
      <section className="card student-result-head">
        <span className="student-result-mark"><Icon name="ready" /></span>
        <p className="eyebrow">SUBMITTED</p>
        <h2 className="student-result-title" data-testid="student-result-title">Test submitted</h2>
        <p className="student-result-sub" data-testid="student-result-sub">
          {student.fullName} · {test.title}
        </p>
        <p className="hint-line" data-testid="student-result-submitted-at">
          Submitted {formatDisplayDate(submittedAt)}. This attempt is saved and read-only.
        </p>
      </section>

      {hasScore ? (
        <section className="card student-result-score-card" aria-label="Basic result summary">
          <div className="student-score-ring">
            <strong data-testid="student-result-score">{attempt.scorePercentage}%</strong>
            <span>Score</span>
          </div>
          <dl className="student-result-counts">
            <div>
              <dt>Correct</dt>
              <dd data-testid="student-result-correct">{attempt.correctCount}</dd>
            </div>
            <div>
              <dt>Incorrect</dt>
              <dd data-testid="student-result-incorrect">{attempt.incorrectCount}</dd>
            </div>
            <div>
              <dt>Unanswered</dt>
              <dd data-testid="student-result-unanswered">{attempt.unansweredCount}</dd>
            </div>
            <div>
              <dt>Total questions</dt>
              <dd data-testid="student-result-total">{test.questionIds.length}</dd>
            </div>
          </dl>
        </section>
      ) : (
        <section className="card student-result-head" data-testid="student-result-no-score">
          <p className="student-result-sub">Automatic grading is not available for this test.</p>
        </section>
      )}

      {issueCount > 0 && (
        <p className="student-result-note" data-testid="student-result-note">
          {issueCount} {issueCount === 1 ? 'question' : 'questions'} could not be graded automatically because the
          question is missing or uses an unsupported type. {issueCount === 1 ? 'It is' : 'They are'} counted as
          unanswered.
        </p>
      )}

      <div className="next-actions student-result-actions">
        <button type="button" className="btn btn-primary" onClick={onBack} data-testid="student-result-back">
          Back to tests
        </button>
      </div>
    </div>
  );
}
