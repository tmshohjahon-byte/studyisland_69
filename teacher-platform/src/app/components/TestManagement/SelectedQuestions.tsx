import { QUESTION_TYPE_LABEL, resolveTestQuestions } from '@/core/tests/testQuestions';
import { questionCountLabel } from '@/core/tests/teacherTest';
import type { Question } from '@/core/questions/schema';
import { Icon } from '@/app/components/Icon';

interface SelectedQuestionsProps {
  /** Ordered Question Bank ids saved on the draft. */
  questionIds: readonly string[];
  /** Current Question Bank questions used to resolve the ids. */
  questions: readonly Question[];
  onRemove(questionId: string): void;
  onMove(questionId: string, direction: 'up' | 'down'): void;
}

/** The ordered list of questions chosen for the test. Missing references stay visible. */
export function SelectedQuestions({ questionIds, questions, onRemove, onMove }: SelectedQuestionsProps) {
  const { entries } = resolveTestQuestions(questionIds, questions);

  return (
    <div className="selected-questions" data-testid="selected-questions">
      <div className="selected-questions-head">
        <h3 className="builder-title">Selected questions</h3>
        <span className="chip chip-muted" data-testid="selected-question-count">
          {questionCountLabel(questionIds.length)} selected
        </span>
      </div>
      <p className="builder-sub">Questions appear in the test in this order.</p>

      {entries.length === 0 ? (
        <div className="selected-empty" data-testid="selected-empty">
          No questions selected yet. Add questions from the available list.
        </div>
      ) : (
        <ol className="selected-question-list" aria-label="Selected questions">
          {entries.map((entry, index) => {
            const question = entry.question;
            return (
              <li
                key={entry.questionId}
                className={`selected-question-item${question ? '' : ' missing'}`}
                data-testid={`selected-question-${entry.questionId}`}
                data-question-id={entry.questionId}
              >
                <span className="selected-order">{index + 1}</span>
                <div className="selected-question-info">
                  <div className="chip-row">
                    {question ? (
                      <>
                        <span className="chip chip-id">{question.id}</span>
                        <span className="chip chip-muted">{QUESTION_TYPE_LABEL[question.type]}</span>
                      </>
                    ) : (
                      <>
                        <span className="chip chip-id">{entry.questionId}</span>
                        <span className="chip chip-hard">Missing</span>
                      </>
                    )}
                  </div>
                  <p className="selected-question-text">
                    {question ? question.text : 'This question is no longer in the Question Bank.'}
                  </p>
                  {!question && (
                    <p className="selected-question-ref" data-testid={`selected-missing-${entry.questionId}`}>
                      Remove this reference before saving the test.
                    </p>
                  )}
                </div>
                <div className="selected-controls">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onMove(entry.questionId, 'up')}
                    disabled={index === 0}
                    aria-label={`Move ${entry.questionId} up`}
                    title="Move up"
                    data-testid={`question-move-up-${entry.questionId}`}
                  >
                    <Icon name="up" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onMove(entry.questionId, 'down')}
                    disabled={index === entries.length - 1}
                    aria-label={`Move ${entry.questionId} down`}
                    title="Move down"
                    data-testid={`question-move-down-${entry.questionId}`}
                  >
                    <Icon name="down" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn-danger"
                    onClick={() => onRemove(entry.questionId)}
                    aria-label={`Remove ${entry.questionId}`}
                    title="Remove question"
                    data-testid={`question-remove-${entry.questionId}`}
                  >
                    <Icon name="delete" />
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
