import { useState } from 'react';
import type { ClassInput, SchoolClass } from '@/core/classes/schoolClass';
import {
  classStudentCount,
  studentsInClass,
  type Student,
} from '@/core/students/student';
import { Icon } from '@/app/components/Icon';
import { ClassCard } from './ClassCard';
import { ClassDetails } from './ClassDetails';
import { ClassEditor } from './ClassEditor';
import { DeleteClassDialog } from './DeleteClassDialog';

interface ClassManagementProps {
  classes: SchoolClass[];
  /** Shared student list. Class counts and rosters are derived from it. */
  students: Student[];
  onViewStudent(studentId: string): void;
  /** Each action returns validation errors. An empty list means the change was saved. */
  onCreate(input: ClassInput): string[];
  onUpdate(id: string, input: ClassInput): string[];
  onDelete(id: string): void;
}

type ClassEditorState = { mode: 'add' } | { mode: 'edit'; schoolClass: SchoolClass } | null;

/** Class dashboard, class details and the small dialogs for create, edit and delete. */
export function ClassManagement({
  classes,
  students,
  onViewStudent,
  onCreate,
  onUpdate,
  onDelete,
}: ClassManagementProps) {
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [editor, setEditor] = useState<ClassEditorState>(null);
  const [pendingDelete, setPendingDelete] = useState<SchoolClass | null>(null);

  const selectedClass = selectedClassId === null
    ? null
    : classes.find((schoolClass) => schoolClass.id === selectedClassId) ?? null;
  const selectedClassStudents = selectedClass ? studentsInClass(students, selectedClass.id) : [];

  function handleSubmit(input: ClassInput): string[] {
    const errors = editor?.mode === 'edit'
      ? onUpdate(editor.schoolClass.id, input)
      : onCreate(input);
    if (errors.length === 0) setEditor(null);
    return errors;
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    onDelete(pendingDelete.id);
    if (selectedClassId === pendingDelete.id) setSelectedClassId(null);
    setPendingDelete(null);
  }

  if (selectedClass) {
    return (
      <ClassDetails
        schoolClass={selectedClass}
        students={selectedClassStudents}
        onBack={() => setSelectedClassId(null)}
        onViewStudent={onViewStudent}
      />
    );
  }

  return (
    <section className="tab-panel" aria-label="Class management" data-testid="classes-panel">
      <div className="classes-head">
        <div>
          <p className="eyebrow">CLASS WORKSPACE</p>
          <h2 className="section-title">Classes</h2>
          <p className="section-sub">Create classes and keep their details in this browser.</p>
        </div>
        <div className="classes-head-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setEditor({ mode: 'add' })}
            data-testid="class-add"
          >
            <Icon name="add" /> Add class
          </button>
        </div>
      </div>

      {classes.length === 0 ? (
        <div className="empty-card classes-empty" data-testid="classes-empty">
          <span className="empty-mark"><Icon name="classes" /></span>
          <p className="empty-title">No classes yet</p>
          <p className="hint-line">Create your first class to keep its grade and subject in one place.</p>
          <div className="next-actions classes-empty-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setEditor({ mode: 'add' })}
              data-testid="class-empty-add"
            >
              <Icon name="add" /> Add class
            </button>
          </div>
        </div>
      ) : (
        <ul className="class-grid" aria-label="Classes">
          {classes.map((schoolClass) => (
            <li key={schoolClass.id} className="class-grid-item">
              <ClassCard
                schoolClass={schoolClass}
                studentCount={classStudentCount(students, schoolClass.id)}
                onView={(id) => setSelectedClassId(id)}
                onEdit={(item) => setEditor({ mode: 'edit', schoolClass: item })}
                onDelete={(item) => setPendingDelete(item)}
              />
            </li>
          ))}
        </ul>
      )}

      {editor && (
        <ClassEditor
          mode={editor.mode}
          initial={editor.mode === 'edit' ? editor.schoolClass : null}
          onSubmit={handleSubmit}
          onCancel={() => setEditor(null)}
        />
      )}

      {pendingDelete && (
        <DeleteClassDialog
          schoolClass={pendingDelete}
          assignedStudentCount={classStudentCount(students, pendingDelete.id)}
          onConfirm={confirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </section>
  );
}
