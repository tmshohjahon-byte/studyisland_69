import {
  hasActiveFilters,
  type QuestionFilters as QuestionFilterValues,
  type StatusFilter,
} from '@/core/questions/filter';
import {
  DIFFICULTIES,
  DIFFICULTY_LABEL,
  QUESTION_TYPE_LABEL,
  SUPPORTED_TYPES,
  TOPIC_OPTIONS,
} from '@/core/questions/schema';
import { Icon } from '@/app/components/Icon';

interface QuestionFiltersProps {
  filters: QuestionFilterValues;
  onChange(patch: Partial<QuestionFilterValues>): void;
  onClear(): void;
}

/** Search box and filters for the Question Bank. The parent owns the filter values. */
export function QuestionFilters({ filters, onChange, onClear }: QuestionFiltersProps) {
  return (
    <div className="toolbar question-toolbar" role="search" aria-label="Filter questions" data-testid="question-filters">
      <label className="field field-search">
        <span><Icon name="search" /> Search</span>
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Text, answer option, id or explanation"
          data-testid="bank-search"
        />
      </label>
      <label className="field">
        <span>Topic</span>
        <select
          value={filters.topic}
          onChange={(event) => onChange({ topic: event.target.value })}
          data-testid="filter-topic"
        >
          <option value="all">All topics</option>
          {TOPIC_OPTIONS.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Type</span>
        <select
          value={filters.type}
          onChange={(event) => onChange({ type: event.target.value })}
          data-testid="filter-type"
        >
          <option value="all">All types</option>
          {SUPPORTED_TYPES.map((type) => (
            <option key={type} value={type}>
              {QUESTION_TYPE_LABEL[type]}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Difficulty</span>
        <select
          value={filters.difficulty}
          onChange={(event) => onChange({ difficulty: event.target.value })}
          data-testid="filter-difficulty"
        >
          <option value="all">All levels</option>
          {DIFFICULTIES.map((difficulty) => (
            <option key={difficulty} value={difficulty}>
              {DIFFICULTY_LABEL[difficulty]}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Status</span>
        <select
          value={filters.status}
          onChange={(event) => onChange({ status: event.target.value as StatusFilter })}
          data-testid="filter-status"
        >
          <option value="all">All questions</option>
          <option value="ready">Ready (has explanation)</option>
          <option value="needs-review">Needs an explanation</option>
        </select>
      </label>
      {hasActiveFilters(filters) && (
        <button
          type="button"
          className="btn btn-ghost btn-small toolbar-clear"
          onClick={onClear}
          data-testid="filters-clear"
        >
          <Icon name="close" /> Clear filters
        </button>
      )}
    </div>
  );
}

