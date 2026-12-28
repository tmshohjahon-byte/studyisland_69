import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  STUDENT_GRADE_OPTIONS,
  type Student,
  type StudentInput,
} from '@/core/students/student';

interface StudentEditorProps {
  mode: 'add' | 'edit';
  initial: Student | null;
  classes: SchoolClass[];
  /** Returns a list of problems, or an empty list when the student was saved. */
  onSubmit(input: StudentInput): string[];
  onCancel(): void;
}

/** Modal form that creates or edits a student. All checks run on save. */
export function StudentEditor({ mode, initial, classes, onSubmit, onCancel }: StudentEditorProps) {
  const [fullName, setFullName] = useState(initial?.fullName ?? '');
  const [grade, setGrade] = useState(initial?.grade ?? '');
  const [studentNumber, setStudentNumber] = useState(initial?.studentNumber ?? '');
  const [classId, setClassId] = useState(initial?.classId ?? '');
  const [errors, setErrors] = useState<string[]>([]);
  const modalBodyRef = useRef<HTMLDivElement>(null);

  // The form scrolls on small screens. A failed save must still show its message first.
  useEffect(() => {
    if (errors.length > 0) modalBodyRef.current?.scrollTo({ top: 0 });
  }, [errors]);

  // A saved student can have a grade outside the current choices after storage changes.
  const gradeChoices: readonly string[] =
    grade !== '' && !STUDENT_GRADE_OPTIONS.some((option) => option === grade)
      ? [grade, ...STUDENT_GRADE_OPTIONS]
      : STUDENT_GRADE_OPTIONS;
  const missingSavedClass = classId !== '' && !classes.some((schoolClass) => schoolClass.id === classId);

  function clearStaleErrors() {
    if (errors.length > 0) setErrors([]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = onSubmit({
      fullName,
      grade,
      studentNumber,
      classId: classId === '' ? null : classId,
    });
    setErrors(nextErrors);
  }

  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label="Student editor" data-testid="student-modal">
      <form className="modal-card student-editor-card" onSubmit={handleSubmit} onChange={clearStaleErrors} noValidate>
        <div className="modal-head">
          <div>
            <h2 className="modal-title" data-testid="student-editor-title">
              {mode === 'add' ? 'Create student' : 'Edit student'}
            </h2>
            <p className="modal-sub">
              {mode === 'add'
                ? 'Add a student to this browser. You can assign a class now or later.'
                : `Update ${initial?.fullName ?? 'this student'}. The internal ID and creation date stay the same.`}
            </p>
          </div>
        </div>

        <div className="modal-body" ref={modalBodyRef}>
          {errors.length > 0 && (
            <div className="form-errors" role="alert" data-testid="student-errors">
              <p>Please fix this before saving:</p>
              <ul>
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="form-grid">
            <label className="field field-full">
              <span>Full name</span>
              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="e.g. Maya Patel"
                data-testid="student-fullname-input"
              />
            </label>
            <label className="field">
              <span>Grade</span>
              <select
                value={grade}
                onChange={(event) => setGrade(event.target.value)}
                data-testid="student-grade-input"
              >
                <option value="">Select grade</option>
                {gradeChoices.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Student ID</span>
              <input
                type="text"
                value={studentNumber}
                onChange={(event) => setStudentNumber(event.target.value)}
                placeholder="e.g. STU-1001"
                data-testid="student-number-input"
              />
            </label>
            <label className="field field-full">
              <span>Assigned class (optional)</span>
              <select
                value={classId}
                onChange={(event) => setClassId(event.target.value)}
                data-testid="student-class-input"
              >
                <option value="">No class assigned</option>
                {missingSavedClass && (
                  <option value={classId}>Saved class (not found)</option>
                )}
                {classes.map((schoolClass) => (
                  <option key={schoolClass.id} value={schoolClass.id}>
                    {schoolClass.name} ({schoolClass.grade})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="modal-foot">
          <button type="button" className="btn btn-ghost" onClick={onCancel} data-testid="student-cancel">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" data-testid="student-save">
            {mode === 'add' ? 'Create student' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
