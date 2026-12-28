import { useMemo, useState } from 'react';
import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  DEFAULT_STUDENT_FILTERS,
  STUDENT_GRADE_OPTIONS,
  filterStudents,
  hasActiveStudentFilters,
  type Student,
  type StudentFilters as StudentFilterValues,
  type StudentInput,
} from '@/core/students/student';
import { studentCountLabel } from '@/core/utils/format';
import { Icon } from '@/app/components/Icon';
import { StudentCard } from './StudentCard';
import { StudentEditor } from './StudentEditor';
import { StudentFilters } from './StudentFilters';
import { StudentProfile } from './StudentProfile';
import { DeleteStudentDialog } from './DeleteStudentDialog';

interface StudentManagementProps {
  students: Student[];
  classes: SchoolClass[];
  selectedStudentId: string | null;
  onSelectStudent(id: string | null): void;
  /** Each action returns validation errors. An empty list means the change was saved. */
  onCreate(input: StudentInput): string[];
  onUpdate(id: string, input: StudentInput): string[];
  onDelete(id: string): void;
}

type StudentEditorState = { mode: 'add' } | { mode: 'edit'; student: Student } | null;

/** Student dashboard, filters, profile view and the small create, edit and delete dialogs. */
export function StudentManagement({
  students,
  classes,
  selectedStudentId,
  onSelectStudent,
  onCreate,
  onUpdate,
  onDelete,
}: StudentManagementProps) {
  const [filters, setFilters] = useState<StudentFilterValues>(DEFAULT_STUDENT_FILTERS);
  const [editor, setEditor] = useState<StudentEditorState>(null);
  const [pendingDelete, setPendingDelete] = useState<Student | null>(null);

  const classById = useMemo(
    () => new Map(classes.map((schoolClass) => [schoolClass.id, schoolClass])),
    [classes],
  );
  const shown = useMemo(() => filterStudents(students, filters), [students, filters]);
  const filtersActive = hasActiveStudentFilters(filters);
  const gradeOptions = useMemo(() => {
    const grades = new Set<string>([...STUDENT_GRADE_OPTIONS]);
    for (const student of students) grades.add(student.grade);
    return [...grades];
  }, [students]);

  const selectedStudent = selectedStudentId === null
    ? null
    : students.find((student) => student.id === selectedStudentId) ?? null;
  const selectedStudentClass = selectedStudent?.classId
    ? classById.get(selectedStudent.classId) ?? null
    : null;

  function updateFilters(patch: Partial<StudentFilterValues>) {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPendingDelete(null);
  }

  function handleSubmit(input: StudentInput): string[] {
    const errors = editor?.mode === 'edit'
      ? onUpdate(editor.student.id, input)
      : onCreate(input);
    if (errors.length === 0) setEditor(null);
    return errors;
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    onDelete(pendingDelete.id);
    setPendingDelete(null);
  }

  if (selectedStudent) {
    return <StudentProfile student={selectedStudent} assignedClass={selectedStudentClass} onBack={() => onSelectStudent(null)} />;
  }

  return (
    <section className="tab-panel" aria-label="Student management" data-testid="students-panel">
      <div className="students-head">
        <div>
          <p className="eyebrow">STUDENT WORKSPACE</p>
          <div className="students-title-row">
            <h2 className="section-title">Students</h2>
            <span className="chip chip-muted student-count-chip" data-testid="student-count">
              {studentCountLabel(students.length)}
            </span>
          </div>
          <p className="section-sub">Create students and assign them to classes in this browser.</p>
        </div>
        <div className="students-head-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setEditor({ mode: 'add' })}
            data-testid="student-add"
          >
            <Icon name="add" /> Add student
          </button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-card students-empty" data-testid="students-empty">
          <span className="empty-mark"><Icon name="students" /></span>
          <p className="empty-title">No students yet</p>
          <p className="hint-line">Create your first student to keep their details and class assignment in one place.</p>
          <div className="next-actions students-empty-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setEditor({ mode: 'add' })}
              data-testid="student-empty-add"
            >
              <Icon name="add" /> Add student
            </button>
          </div>
        </div>
      ) : (
        <>
          <StudentFilters
            filters={filters}
            gradeOptions={gradeOptions}
            classes={classes}
            onChange={updateFilters}
            onClear={() => updateFilters(DEFAULT_STUDENT_FILTERS)}
          />

          <div className="student-results">
            {filtersActive && (
              <p className="student-showing" data-testid="student-showing" aria-live="polite">
                {shown.length} of {students.length} students shown
              </p>
            )}

            {shown.length === 0 ? (
              <div className="empty-card" data-testid="student-filter-empty">
                <span className="empty-mark"><Icon name="search" /></span>
                <p className="empty-title">No students match these filters.</p>
                <p className="hint-line">Change the search or clear the filters to see more students.</p>
              </div>
            ) : (
              <ul className="student-grid" aria-label="Students">
                {shown.map((student) => (
                  <li key={student.id} className="student-grid-item">
                    <StudentCard
                      student={student}
                      assignedClass={student.classId ? classById.get(student.classId) ?? null : null}
                      onView={(id) => onSelectStudent(id)}
                      onEdit={(item) => setEditor({ mode: 'edit', student: item })}
                      onDelete={(item) => setPendingDelete(item)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {editor && (
        <StudentEditor
          mode={editor.mode}
          initial={editor.mode === 'edit' ? editor.student : null}
          classes={classes}
          onSubmit={handleSubmit}
          onCancel={() => setEditor(null)}
        />
      )}

      {pendingDelete && (
        <DeleteStudentDialog
          student={pendingDelete}
          onConfirm={confirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </section>
  );
}
