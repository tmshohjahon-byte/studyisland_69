import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CLASS_GRADE_OPTIONS,
  CLASS_SUBJECT_OPTIONS,
  type ClassInput,
  type SchoolClass,
} from '@/core/classes/schoolClass';

interface ClassEditorProps {
  mode: 'add' | 'edit';
  initial: SchoolClass | null;
  /** Returns a list of problems, or an empty list when the class was saved. */
  onSubmit(input: ClassInput): string[];
  onCancel(): void;
}

/** Modal form that creates or edits a class. All checks run on save. */
export function ClassEditor({ mode, initial, onSubmit, onCancel }: ClassEditorProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [grade, setGrade] = useState(initial?.grade ?? '');
  const [subject, setSubject] = useState(initial?.subject ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [errors, setErrors] = useState<string[]>([]);
  const modalBodyRef = useRef<HTMLDivElement>(null);

  // The form scrolls on small screens. A failed save must still show its message first.
  useEffect(() => {
    if (errors.length > 0) modalBodyRef.current?.scrollTo({ top: 0 });
  }, [errors]);

  // A saved class can have a value outside the current choices after storage changes.
  const gradeChoices: readonly string[] =
    grade !== '' && !CLASS_GRADE_OPTIONS.some((option) => option === grade)
      ? [grade, ...CLASS_GRADE_OPTIONS]
      : CLASS_GRADE_OPTIONS;
  const subjectChoices =
    subject !== '' && !CLASS_SUBJECT_OPTIONS.some((option) => option.id === subject)
      ? [{ id: subject, name: subject }, ...CLASS_SUBJECT_OPTIONS]
      : CLASS_SUBJECT_OPTIONS;

  function clearStaleErrors() {
    if (errors.length > 0) setErrors([]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = onSubmit({ name, grade, subject, description });
    setErrors(nextErrors);
  }

  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label="Class editor" data-testid="class-modal">
      <form className="modal-card class-editor-card" onSubmit={handleSubmit} onChange={clearStaleErrors} noValidate>
        <div className="modal-head">
          <div>
            <h2 className="modal-title" data-testid="class-editor-title">
              {mode === 'add' ? 'Create class' : 'Edit class'}
            </h2>
            <p className="modal-sub">
              {mode === 'add'
                ? 'Add a class to this browser. You can edit its details later.'
                : `Update ${initial?.name ?? 'this class'}. The class ID and creation date stay the same.`}
            </p>
          </div>
        </div>

        <div className="modal-body" ref={modalBodyRef}>
          {errors.length > 0 && (
            <div className="form-errors" role="alert" data-testid="class-errors">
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
              <span>Class name</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Grade 5 Math"
                data-testid="class-name-input"
              />
            </label>
            <label className="field">
              <span>Grade</span>
              <select value={grade} onChange={(event) => setGrade(event.target.value)} data-testid="class-grade-input">
                <option value="">Select grade</option>
                {gradeChoices.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Subject</span>
              <select value={subject} onChange={(event) => setSubject(event.target.value)} data-testid="class-subject-input">
                <option value="">Select subject</option>
                {subjectChoices.map((option) => (
                  <option key={option.id} value={option.id}>{option.name}</option>
                ))}
              </select>
            </label>
            <label className="field field-full">
              <span>Description (optional)</span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={3}
                placeholder="What is this class learning?"
                data-testid="class-description-input"
              />
            </label>
          </div>
        </div>

        <div className="modal-foot">
          <button type="button" className="btn btn-ghost" onClick={onCancel} data-testid="class-cancel">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" data-testid="class-save">
            {mode === 'add' ? 'Create class' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
