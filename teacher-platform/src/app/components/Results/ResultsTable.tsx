import type { SubmittedResultRow } from '@/core/results/results';
import { ResultRow } from './ResultRow';

interface ResultsTableProps {
  rows: readonly SubmittedResultRow[];
  onOpen(attemptId: string): void;
}

/** Submitted results table. Below desktop widths the CSS turns each row into a readable card. */
export function ResultsTable({ rows, onOpen }: ResultsTableProps) {
  return (
    <section className="card results-table-card" aria-label="Submitted test results">
      <div className="results-table-wrap">
        <table className="results-table" data-testid="results-table">
          <caption className="visually-hidden">Submitted student test attempts, newest first</caption>
          <thead>
            <tr>
              <th scope="col">Student</th>
              <th scope="col">Student ID</th>
              <th scope="col">Class</th>
              <th scope="col">Test</th>
              <th scope="col">Subject</th>
              <th scope="col">Status</th>
              <th scope="col">Score</th>
              <th scope="col">Correct</th>
              <th scope="col">Incorrect</th>
              <th scope="col">Unanswered</th>
              <th scope="col">Submitted At</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <ResultRow key={row.attempt.id} row={row} onOpen={onOpen} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
