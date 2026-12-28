import { useMemo, useState } from 'react';
import {
  DEFAULT_FILTERS,
  filterQuestions,
  type QuestionFilters as QuestionFilterValues,
} from '@/core/questions/filter';
import type { Question, QuestionBank } from '@/core/questions/schema';
import { testsReferencingQuestion } from '@/core/tests/actions';
import type { TeacherTest } from '@/core/tests/teacherTest';
import { Icon } from '@/app/components/Icon';
import { QuestionCard } from '@/app/components/QuestionCard';
import { QuestionDeleteDialog } from '@/app/components/QuestionDeleteDialog';
import { QuestionFilters } from '@/app/components/QuestionFilters';

interface BankViewProps {
  bank: QuestionBank;
  tests: readonly TeacherTest[];
  onAdd(): void;
  onEdit(question: Question): void;
  onPreview(question: Question): void;
  onDelete(id: string): void;
  onExport(): void;
}

/** Search, filter and manage all questions in the bank. */
export function BankView({ bank, tests, onAdd, onEdit, onPreview, onDelete, onExport }: BankViewProps) {
  const [filters, setFilters] = useState<QuestionFilterValues>(DEFAULT_FILTERS);
  const [pendingDelete, setPendingDelete] = useState<Question | null>(null);

  const shown = useMemo(() => filterQuestions(bank.questions, filters), [bank.questions, filters]);
  const bankEmpty = bank.questions.length === 0;

  function update(patch: Partial<QuestionFilterValues>) {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPendingDelete(null);
  }

  return (
    <section className="tab-panel" aria-label="Question bank" data-testid="bank-panel">
      <div className="bank-head">
        <div>
          <p className="eyebrow">QUESTION LIBRARY</p>
          <div className="bank-title-row">
            <h2 className="section-title">Question bank</h2>
            <span className="chip chip-muted" data-testid="bank-total">
              {bank.questions.length} {bank.questions.length === 1 ? 'question' : 'questions'} total
            </span>
          </div>
          <p className="section-sub" data-testid="bank-count">
            {shown.length} of {bank.questions.length} questions shown
          </p>
        </div>
        <div className="bank-head-actions">
          <button type="button" className="btn btn-ghost" onClick={onExport} data-testid="bank-export">
            <Icon name="download" /> Export JSON
          </button>
          <button type="button" className="btn btn-primary" onClick={onAdd} data-testid="add-question">
            <Icon name="add" /> Add question
          </button>
        </div>
      </div>

      {bankEmpty ? (
        <div className="empty-card" data-testid="bank-empty">
          <div data-testid="bank-no-questions">
            <span className="empty-mark"><Icon name="bank" /></span>
            <p className="empty-title">The Question Bank is empty.</p>
            <p className="hint-line">Add a question to start building the bank.</p>
          </div>
        </div>
      ) : (
        <>
          <QuestionFilters
            filters={filters}
            onChange={update}
            onClear={() => update(DEFAULT_FILTERS)}
          />

          {shown.length === 0 ? (
            <div className="empty-card" data-testid="bank-empty">
              <div data-testid="bank-no-results">
                <span className="empty-mark"><Icon name="search" /></span>
                <p className="empty-title">No questions match these filters.</p>
                <p className="hint-line">Change the search or clear the filters to see more questions.</p>
              </div>
            </div>
          ) : (
            <ul className="question-list" aria-label="Questions">
              {shown.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  onPreview={onPreview}
                  onEdit={onEdit}
                  onDelete={setPendingDelete}
                />
              ))}
            </ul>
          )}
        </>
      )}

      {pendingDelete && (
        <QuestionDeleteDialog
          question={pendingDelete}
          referencingTests={testsReferencingQuestion(tests, pendingDelete.id)}
          onConfirm={() => {
            onDelete(pendingDelete.id);
            setPendingDelete(null);
          }}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </section>
  );
}
