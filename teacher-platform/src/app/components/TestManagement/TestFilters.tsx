import {
  TEST_FILTER_ALL_GRADES,
  TEST_FILTER_ALL_SUBJECTS,
  hasActiveTestFilters,
  type TestFilters as TestFilterValues,
} from '@/core/tests/teacherTest';
import { Icon } from '@/app/components/Icon';

interface TestFiltersProps {
  filters: TestFilterValues;
  subjectOptions: ReadonlyArray<{ id: string; name: string }>;
  gradeOptions: readonly string[];
  onChange(patch: Partial<TestFilterValues>): void;
  onClear(): void;
}

/** Search and filters for the saved draft tests. The parent owns the filter values. */
export function TestFilters({ filters, subjectOptions, gradeOptions, onChange, onClear }: TestFiltersProps) {
  const filtered = hasActiveTestFilters(filters);

  return (
    <div className="toolbar test-toolbar" role="search" aria-label="Filter tests" data-testid="test-filters">
      <label className="field field-search">
        <span><Icon name="search" /> Search</span>
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Search by test title"
          data-testid="test-search"
        />
      </label>
      <label className="field">
        <span>Subject</span>
        <select
          value={filters.subject}
          onChange={(event) => onChange({ subject: event.target.value })}
          data-testid="test-filter-subject"
        >
          <option value={TEST_FILTER_ALL_SUBJECTS}>All subjects</option>
          {subjectOptions.map((option) => (
            <option key={option.id} value={option.id}>{option.name}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Grade</span>
        <select
          value={filters.grade}
          onChange={(event) => onChange({ grade: event.target.value })}
          data-testid="test-filter-grade"
        >
          <option value={TEST_FILTER_ALL_GRADES}>All grades</option>
          {gradeOptions.map((grade) => (
            <option key={grade} value={grade}>{grade}</option>
          ))}
        </select>
      </label>
      {filtered && (
        <button
          type="button"
          className="btn btn-ghost btn-small toolbar-clear"
          onClick={onClear}
          data-testid="test-filters-clear"
        >
          <Icon name="close" /> Clear filters
        </button>
      )}
    </div>
  );
}
