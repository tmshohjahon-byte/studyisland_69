import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { SchoolClass } from '@/core/classes/schoolClass';
import type { QuestionBank } from '@/core/questions/schema';
import {
  TEST_GRADE_OPTIONS,
  TEST_SUBJECT_OPTIONS,
  questionCountLabel,
  type TeacherTest,
  type TestInput,
  type TestPreviewData,
} from '@/core/tests/teacherTest';
import {
  addQuestionToSelection,
  moveQuestionInSelection,
  removeQuestionFromSelection,
} from '@/core/tests/testQuestions';
import { Icon } from '@/app/components/Icon';
import { QuestionSelector } from './QuestionSelector';
import { SelectedQuestions } from './SelectedQuestions';
import { TestPreview } from './TestPreview';

interface TestEditorProps {
  mode: 'add' | 'edit';
  initial: TeacherTest | null;
  bank: QuestionBank;
  classes: SchoolClass[];
  /** Returns a list of problems, or an empty list when the test was saved. */
  onSubmit(input: TestInput): string[];
  onCancel(): void;
}

/** Reads a draft time limit for the preview only. Saving checks it again. */
function previewTimeLimit(value: string): number | null {
  const text = value.trim();
  if (!/^\d+$/.test(text)) return null;
  const minutes = Number(text);
  return Number.isSafeInteger(minutes) && minutes > 0 ? minutes : null;
}

/** Wide modal form that creates or edits a draft test and selects its questions. */
export function TestEditor({ mode, initial, bank, classes, onSubmit, onCancel }: TestEditorProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [subject, setSubject] = useState(initial?.subject ?? '');
  const [grade, setGrade] = useState(initial?.grade ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [instructions, setInstructions] = useState(initial?.instructions ?? '');
  const [classId, setClassId] = useState(initial?.classId ?? '');
  const [timeLimit, setTimeLimit] = useState(
    initial?.timeLimitMinutes !== null && initial?.timeLimitMinutes !== undefined
      ? String(initial.timeLimitMinutes)
      : '',
  );
  const [questionIds, setQuestionIds] = useState<string[]>(initial ? [...initial.questionIds] : []);
  const [errors, setErrors] = useState<string[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const modalBodyRef = useRef<HTMLDivElement>(null);

  // The form scrolls on small screens. A failed save must still show its message first.
  useEffect(() => {
    if (errors.length > 0) modalBodyRef.current?.scrollTo({ top: 0 });
  }, [errors]);

  // A saved test can have a value outside the current choices after storage changes.
  const gradeChoices: readonly string[] =
    grade !== '' && !TEST_GRADE_OPTIONS.some((option) => option === grade)
      ? [grade, ...TEST_GRADE_OPTIONS]
      : TEST_GRADE_OPTIONS;
  const subjectChoices: ReadonlyArray<{ id: string; name: string }> =
    subject !== '' && !TEST_SUBJECT_OPTIONS.some((option) => option.id === subject)
      ? [{ id: subject, name: subject }, ...TEST_SUBJECT_OPTIONS]
      : TEST_SUBJECT_OPTIONS;

  const assignedClass = classId === '' ? null : classes.find((item) => item.id === classId) ?? null;
  const savedClassMissing = classId !== '' && assignedClass === null;
  const classGradeMismatch = assignedClass !== null && grade !== '' && assignedClass.grade !== grade;
  const classChoices = classes.filter((item) => grade === '' || item.grade === grade);
  // Keep a selected class visible after the grade changes, so the mismatch can be fixed or saved as an error.
  if (assignedClass && !classChoices.includes(assignedClass)) classChoices.unshift(assignedClass);
  const hasClassForGrade = classes.some((item) => item.grade === grade);

  let classHint = 'Optional. Only saved classes for this grade are shown.';
  let classHintWarn = false;
  if (grade === '') {
    classHint = 'Optional. Choose a grade to see matching classes.';
  } else if (savedClassMissing) {
    classHint = 'The saved class was not found. Choose another class or leave the class empty.';
    classHintWarn = true;
  } else if (classGradeMismatch && assignedClass) {
    classHint = `The selected class is for ${assignedClass.grade}. Choose a ${grade} class or choose "No class assigned".`;
    classHintWarn = true;
  } else if (!hasClassForGrade) {
    classHint = `No saved classes are for ${grade} yet. You can save the test without a class.`;
  }

  function clearStaleErrors() {
    if (errors.length > 0) setErrors([]);
  }

  function handleAddQuestion(questionId: string) {
    setQuestionIds((prev) => addQuestionToSelection(prev, questionId));
    clearStaleErrors();
  }

  function handleRemoveQuestion(questionId: string) {
    setQuestionIds((prev) => removeQuestionFromSelection(prev, questionId));
    clearStaleErrors();
  }

  function handleMoveQuestion(questionId: string, direction: 'up' | 'down') {
    setQuestionIds((prev) => moveQuestionInSelection(prev, questionId, direction));
    clearStaleErrors();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = onSubmit({
      title,
      subject,
      grade,
      description,
      instructions,
      classId: classId === '' ? null : classId,
      timeLimitMinutes: timeLimit.trim() === '' ? null : timeLimit,
      questionIds,
    });
    setErrors(nextErrors);
  }

  // Preview shows the current unsaved form values without closing the editor.
  const previewTitle = title.trim().replace(/\s+/g, ' ');
  const preview: TestPreviewData = {
    title: previewTitle === '' ? 'Untitled test' : previewTitle,
    subject,
    grade,
    ...(description.trim() !== '' ? { description: description.trim() } : {}),
    ...(instructions.trim() !== '' ? { instructions: instructions.trim() } : {}),
    classId: classId === '' ? null : classId,
    timeLimitMinutes: previewTimeLimit(timeLimit),
    questionIds: [...questionIds],
  };

  return (
    <>
      <div className="modal-layer" role="dialog" aria-modal="true" aria-label="Test editor" data-testid="test-modal">
        <form
          className="modal-card test-editor-card"
          onSubmit={handleSubmit}
          onChange={clearStaleErrors}
          noValidate
        >
          <div className="modal-head">
            <div>
              <h2 className="modal-title" data-testid="test-editor-title">
                {mode === 'add' ? 'Create test' : 'Edit test'}
              </h2>
              <p className="modal-sub">
                {mode === 'add'
                  ? 'Build a draft test from questions in your Question Bank.'
                  : `Update ${initial?.title ?? 'this test'}. The test ID, status and creation date stay the same.`}
              </p>
            </div>
          </div>

          <div className="modal-body" ref={modalBodyRef}>
            {errors.length > 0 && (
              <div className="form-errors" role="alert" data-testid="test-errors">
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
                <span>Test title</span>
                <input
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Grade 5 Fractions Quiz"
                  data-testid="test-title-input"
                />
              </label>
              <label className="field">
                <span>Subject</span>
                <select
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  data-testid="test-subject-input"
                >
                  <option value="">Select subject</option>
                  {subjectChoices.map((option) => (
                    <option key={option.id} value={option.id}>{option.name}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Grade</span>
                <select
                  value={grade}
                  onChange={(event) => setGrade(event.target.value)}
                  data-testid="test-grade-input"
                >
                  <option value="">Select grade</option>
                  {gradeChoices.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="field field-full">
                <span>Description (optional)</span>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={2}
                  placeholder="What does this test cover?"
                  data-testid="test-description-input"
                />
              </label>
              <label className="field field-full">
                <span>Instructions (optional)</span>
                <textarea
                  value={instructions}
                  onChange={(event) => setInstructions(event.target.value)}
                  rows={3}
                  placeholder="e.g. Read each question and choose one answer."
                  data-testid="test-instructions-input"
                />
              </label>
              <label className="field">
                <span>Assigned class (optional)</span>
                <select
                  value={classId}
                  onChange={(event) => setClassId(event.target.value)}
                  data-testid="test-class-input"
                >
                  <option value="">No class assigned</option>
                  {savedClassMissing && (
                    <option value={classId}>Saved class (not found)</option>
                  )}
                  {classChoices.map((schoolClass) => (
                    <option key={schoolClass.id} value={schoolClass.id}>
                      {schoolClass.name} ({schoolClass.grade}
                      {grade !== '' && schoolClass.grade !== grade ? ' — does not match test grade' : ''})
                    </option>
                  ))}
                </select>
                <p
                  className={`field-hint${classHintWarn ? ' warn' : ''}`}
                  data-testid="test-class-hint"
                >
                  {classHint}
                </p>
              </label>
              <label className="field">
                <span>Time limit (minutes, optional)</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={timeLimit}
                  onChange={(event) => setTimeLimit(event.target.value)}
                  placeholder="e.g. 20"
                  data-testid="test-time-limit-input"
                />
                <p className="field-hint">
                  Saved as a draft setting. Timed delivery is not available yet.
                </p>
              </label>
            </div>

            <div className="editor-section">
              <div className="builder-heading">
                <div>
                  <h3 className="builder-title">Questions</h3>
                  <p className="builder-sub">
                    The test stores Question Bank IDs, so question content is not copied. Missing references must be
                    removed before saving.
                  </p>
                </div>
                <span className="chip chip-muted" data-testid="editor-question-count">
                  {questionCountLabel(questionIds.length)} selected
                </span>
              </div>
              <div className="test-builder-grid">
                <QuestionSelector
                  questions={bank.questions}
                  selectedIds={questionIds}
                  onAdd={handleAddQuestion}
                />
                <SelectedQuestions
                  questionIds={questionIds}
                  questions={bank.questions}
                  onRemove={handleRemoveQuestion}
                  onMove={handleMoveQuestion}
                />
              </div>
            </div>
          </div>

          <div className="modal-foot test-editor-foot">
            <button
              type="button"
              className="btn btn-ghost test-preview-button"
              onClick={() => setPreviewOpen(true)}
              data-testid="test-preview-open"
            >
              <Icon name="preview" /> Preview
            </button>
            <button type="button" className="btn btn-ghost" onClick={onCancel} data-testid="test-cancel">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" data-testid="test-save">
              {mode === 'add' ? 'Save draft' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>

      {previewOpen && (
        <TestPreview
          preview={preview}
          questions={bank.questions}
          assignedClass={assignedClass}
          onClose={() => setPreviewOpen(false)}
          closeLabel="Back to editing"
        />
      )}
    </>
  );
}
