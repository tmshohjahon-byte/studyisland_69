import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  RESULTS_FILTER_ALL_CLASSES,
  RESULTS_FILTER_ALL_SUBJECTS,
  RESULTS_FILTER_ALL_TESTS,
  SCORE_RANGE_OPTIONS,
  hasActiveResultFilters,
  type ResultFilters as ResultFilterValues,
} from '@/core/results/results';
import { Icon } from '@/app/components/Icon';

export interface ResultFilterOption {
  id: string;
  label: string;
}

interface ResultsFiltersProps {
  filters: ResultFilterValues;
  classes: readonly SchoolClass[];
  subjectOptions: readonly ResultFilterOption[];
  testOptions: readonly ResultFilterOption[];
  onChange(patch: Partial<ResultFilterValues>): void;
  onClear(): void;
}

/** Search and filters for submitted attempts. The parent owns all filter values. */
export function ResultsFilters({
  filters,
  classes,
  subjectOptions,
  testOptions,
  onChange,
  onClear,
}: ResultsFiltersProps) {
  const filtered = hasActiveResultFilters(filters);

  return (
    <div className="toolbar results-toolbar" role="search" aria-label="Filter results" data-testid="results-filters">
      <label className="field field-search">
        <span><Icon name="search" /> Search</span>
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Student, ID, test or subject"
          data-testid="results-search"
        />
      </label>
      <label className="field">
        <span>Class</span>
        <select
          value={filters.classId}
          onChange={(event) => onChange({ classId: event.target.value })}
          data-testid="results-filter-class"
        >
          <option value={RESULTS_FILTER_ALL_CLASSES}>All classes</option>
          {classes.map((schoolClass) => (
            <option key={schoolClass.id} value={schoolClass.id}>{schoolClass.name}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Subject</span>
        <select
          value={filters.subject}
          onChange={(event) => onChange({ subject: event.target.value })}
          data-testid="results-filter-subject"
        >
          <option value={RESULTS_FILTER_ALL_SUBJECTS}>All subjects</option>
          {subjectOptions.map((subject) => (
            <option key={subject.id} value={subject.id}>{subject.label}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Test</span>
        <select
          value={filters.testId}
          onChange={(event) => onChange({ testId: event.target.value })}
          data-testid="results-filter-test"
        >
          <option value={RESULTS_FILTER_ALL_TESTS}>All tests</option>
          {testOptions.map((test) => (
            <option key={test.id} value={test.id}>{test.label}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Score range</span>
        <select
          value={filters.scoreRange}
          onChange={(event) => onChange({ scoreRange: event.target.value as ResultFilterValues['scoreRange'] })}
          data-testid="results-filter-score"
        >
          {SCORE_RANGE_OPTIONS.map((range) => (
            <option key={range.id} value={range.id}>{range.label}</option>
          ))}
        </select>
      </label>
      {filtered && (
        <button
          type="button"
          className="btn btn-ghost btn-small toolbar-clear"
          onClick={onClear}
          data-testid="results-filters-clear"
        >
          <Icon name="close" /> Clear filters
        </button>
      )}
    </div>
  );
}
