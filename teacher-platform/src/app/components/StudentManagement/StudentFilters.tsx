import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  STUDENT_FILTER_ALL_CLASSES,
  STUDENT_FILTER_ALL_GRADES,
  STUDENT_FILTER_UNASSIGNED,
  hasActiveStudentFilters,
  type StudentFilters as StudentFilterValues,
} from '@/core/students/student';
import { Icon } from '@/app/components/Icon';

interface StudentFiltersProps {
  filters: StudentFilterValues;
  gradeOptions: readonly string[];
  classes: SchoolClass[];
  onChange(patch: Partial<StudentFilterValues>): void;
  onClear(): void;
}

/** Search and filters for the saved student list. The parent owns the filter values. */
export function StudentFilters({ filters, gradeOptions, classes, onChange, onClear }: StudentFiltersProps) {
  const filtered = hasActiveStudentFilters(filters);

  return (
    <div className="toolbar student-toolbar" role="search" aria-label="Filter students" data-testid="student-filters">
      <label className="field field-search">
        <span><Icon name="search" /> Search</span>
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Name or student ID"
          data-testid="student-search"
        />
      </label>
      <label className="field">
        <span>Grade</span>
        <select
          value={filters.grade}
          onChange={(event) => onChange({ grade: event.target.value })}
          data-testid="student-filter-grade"
        >
          <option value={STUDENT_FILTER_ALL_GRADES}>All grades</option>
          {gradeOptions.map((grade) => (
            <option key={grade} value={grade}>{grade}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Class</span>
        <select
          value={filters.classId}
          onChange={(event) => onChange({ classId: event.target.value })}
          data-testid="student-filter-class"
        >
          <option value={STUDENT_FILTER_ALL_CLASSES}>All classes</option>
          {classes.map((schoolClass) => (
            <option key={schoolClass.id} value={schoolClass.id}>{schoolClass.name}</option>
          ))}
          <option value={STUDENT_FILTER_UNASSIGNED}>No class assigned</option>
        </select>
      </label>
      {filtered && (
        <button
          type="button"
          className="btn btn-ghost btn-small toolbar-clear"
          onClick={onClear}
          data-testid="student-filters-clear"
        >
          <Icon name="close" /> Clear filters
        </button>
      )}
    </div>
  );
}
