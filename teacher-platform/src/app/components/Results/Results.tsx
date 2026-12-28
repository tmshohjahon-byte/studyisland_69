import { useMemo, useState } from 'react';
import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import type { SchoolClass } from '@/core/classes/schoolClass';
import type { Student } from '@/core/students/student';
import type { TeacherTest } from '@/core/tests/teacherTest';
import {
  DEFAULT_RESULT_FILTERS,
  RESULT_MISSING_TEST,
  buildSubmittedResultRows,
  filterSubmittedResults,
  hasActiveResultFilters,
  submittedAttemptsLabel,
  type ResultFilters as ResultFilterValues,
} from '@/core/results/results';
import { Icon } from '@/app/components/Icon';
import { ResultsFilters, type ResultFilterOption } from './ResultsFilters';
import { ResultsTable } from './ResultsTable';
import { ResultDetail } from './ResultDetail';

interface ResultsProps {
  attempts: readonly StudentTestAttempt[];
  students: readonly Student[];
  classes: readonly SchoolClass[];
  tests: readonly TeacherTest[];
}

/** Teacher results review: submitted attempts, search/filters and a read-only detail view. */
export function Results({ attempts, students, classes, tests }: ResultsProps) {
  const [filters, setFilters] = useState<ResultFilterValues>(() => ({ ...DEFAULT_RESULT_FILTERS }));
  const [selectedAttemptId, setSelectedAttemptId] = useState<string | null>(null);

  const rows = useMemo(
    () => buildSubmittedResultRows(attempts, students, classes, tests),
    [attempts, students, classes, tests],
  );

  const filteredRows = useMemo(() => filterSubmittedResults(rows, filters), [rows, filters]);

  const subjectOptions = useMemo<ResultFilterOption[]>(() => {
    const byId = new Map<string, string>();
    rows.forEach((row) => {
      if (!byId.has(row.subject)) byId.set(row.subject, row.subjectName);
    });
    return [...byId.entries()]
      .map(([id, label]) => ({ id, label }))
      .sort((left, right) => left.label.localeCompare(right.label));
  }, [rows]);

  const testOptions = useMemo<ResultFilterOption[]>(() => {
    const byId = new Map<string, string>();
    rows.forEach((row) => {
      if (byId.has(row.testId)) return;
      byId.set(
        row.testId,
        row.testTitle === RESULT_MISSING_TEST ? `${row.testTitle} (${row.testId})` : row.testTitle,
      );
    });
    return [...byId.entries()]
      .map(([id, label]) => ({ id, label }))
      .sort((left, right) => left.label.localeCompare(right.label));
  }, [rows]);

  const selectedRow = selectedAttemptId
    ? rows.find((row) => row.attempt.id === selectedAttemptId) ?? null
    : null;

  function changeFilters(patch: Partial<ResultFilterValues>) {
    setFilters((current) => ({ ...current, ...patch }));
  }

  function clearFilters() {
    setFilters({ ...DEFAULT_RESULT_FILTERS });
  }

  function openDetail(attemptId: string) {
    setSelectedAttemptId(attemptId);
    window.scrollTo(0, 0);
  }

  function closeDetail() {
    setSelectedAttemptId(null);
    window.scrollTo(0, 0);
  }

  if (selectedRow) {
    return (
      <section className="tab-panel results-panel" aria-label="Result details" data-testid="results-panel">
        <ResultDetail row={selectedRow} onBack={closeDetail} />
      </section>
    );
  }

  const filtering = hasActiveResultFilters(filters);

  return (
    <section className="tab-panel results-panel" aria-label="Results" data-testid="results-panel">
      <div className="results-head">
        <div>
          <p className="eyebrow">RESULTS WORKSPACE</p>
          <div className="results-title-row">
            <h2 className="section-title">Results</h2>
            <span className="chip chip-muted results-count-chip" data-testid="results-total-count">
              {submittedAttemptsLabel(rows.length)}
            </span>
          </div>
          <p className="section-sub">Review submitted student test attempts. Only submitted attempts are shown.</p>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="empty-card results-empty" data-testid="results-empty">
          <span className="empty-mark"><Icon name="tests" /></span>
          <p className="empty-title">No submitted attempts yet</p>
          <p className="hint-line">
            Submitted student tests will appear here. In-progress attempts stay in Student tests until a student
            submits them.
          </p>
        </div>
      ) : (
        <>
          <ResultsFilters
            filters={filters}
            classes={classes}
            subjectOptions={subjectOptions}
            testOptions={testOptions}
            onChange={changeFilters}
            onClear={clearFilters}
          />

          {filtering && (
            <p className="results-showing" data-testid="results-showing">
              Showing {filteredRows.length} of {rows.length} submitted {rows.length === 1 ? 'attempt' : 'attempts'}
            </p>
          )}

          {filteredRows.length === 0 ? (
            <div className="empty-card results-empty" data-testid="results-filter-empty">
              <span className="empty-mark"><Icon name="search" /></span>
              <p className="empty-title">No results match these filters</p>
              <p className="hint-line">Try a different search or clear the filters to see all submitted attempts.</p>
              <div className="next-actions results-empty-actions">
                <button
                  type="button"
                  className="btn btn-ghost btn-small"
                  onClick={clearFilters}
                  data-testid="results-empty-clear"
                >
                  <Icon name="close" /> Clear filters
                </button>
              </div>
            </div>
          ) : (
            <ResultsTable rows={filteredRows} onOpen={openDetail} />
          )}
        </>
      )}
    </section>
  );
}
