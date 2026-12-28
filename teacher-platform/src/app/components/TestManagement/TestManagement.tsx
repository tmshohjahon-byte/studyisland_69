import { useMemo, useState } from 'react';
import type { SchoolClass } from '@/core/classes/schoolClass';
import { topicLabel, type QuestionBank } from '@/core/questions/schema';
import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import { submittedAttemptCount } from '@/core/attempts/actions';
import {
  DEFAULT_TEST_FILTERS,
  TEST_GRADE_OPTIONS,
  TEST_SUBJECT_OPTIONS,
  filterTests,
  hasActiveTestFilters,
  type TeacherTest,
  type TestFilters as TestFilterValues,
  type TestInput,
} from '@/core/tests/teacherTest';
import { Icon } from '@/app/components/Icon';
import { DeleteTestDialog } from './DeleteTestDialog';
import { TestCard } from './TestCard';
import { TestEditor } from './TestEditor';
import { TestFilters } from './TestFilters';
import { TestPreview } from './TestPreview';

interface TestManagementProps {
  tests: TeacherTest[];
  bank: QuestionBank;
  classes: SchoolClass[];
  attempts: readonly StudentTestAttempt[];
  /** Each action returns validation errors. An empty list means the change was saved. */
  onCreate(input: TestInput): string[];
  onUpdate(id: string, input: TestInput): string[];
  onDelete(id: string): void;
  onPublish(id: string): void;
  onUnpublish(id: string): void;
}

type TestEditorState = { mode: 'add' } | { mode: 'edit'; test: TeacherTest } | null;

/** Test dashboard, search and filters, preview, publication and the create/edit/delete dialogs. */
export function TestManagement({
  tests,
  bank,
  classes,
  attempts,
  onCreate,
  onUpdate,
  onDelete,
  onPublish,
  onUnpublish,
}: TestManagementProps) {
  const [filters, setFilters] = useState<TestFilterValues>(DEFAULT_TEST_FILTERS);
  const [editor, setEditor] = useState<TestEditorState>(null);
  const [previewTest, setPreviewTest] = useState<TeacherTest | null>(null);
  const [pendingDelete, setPendingDelete] = useState<TeacherTest | null>(null);

  const classById = useMemo(
    () => new Map(classes.map((schoolClass) => [schoolClass.id, schoolClass])),
    [classes],
  );
  const questionIdsInBank = useMemo(
    () => new Set(bank.questions.map((question) => question.id)),
    [bank.questions],
  );
  const shown = useMemo(() => filterTests(tests, filters), [tests, filters]);
  const filtersActive = hasActiveTestFilters(filters);
  const draftCount = tests.filter((test) => test.status === 'draft').length;
  const publishedCount = tests.filter((test) => test.status === 'published').length;

  const subjectOptions = useMemo(() => {
    const choices = new Map<string, string>(TEST_SUBJECT_OPTIONS.map((topic) => [topic.id, topic.name]));
    for (const test of tests) {
      if (!choices.has(test.subject)) choices.set(test.subject, topicLabel(test.subject));
    }
    return [...choices.entries()].map(([id, name]) => ({ id, name }));
  }, [tests]);

  const gradeOptions = useMemo(() => {
    const grades = new Set<string>(TEST_GRADE_OPTIONS);
    for (const test of tests) grades.add(test.grade);
    return [...grades];
  }, [tests]);

  const previewClass = previewTest?.classId
    ? classById.get(previewTest.classId) ?? null
    : null;

  function updateFilters(patch: Partial<TestFilterValues>) {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPendingDelete(null);
  }

  function handleSubmit(input: TestInput): string[] {
    const errors = editor?.mode === 'edit'
      ? onUpdate(editor.test.id, input)
      : onCreate(input);
    if (errors.length === 0) setEditor(null);
    return errors;
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    onDelete(pendingDelete.id);
    setPendingDelete(null);
  }

  return (
    <section className="tab-panel" aria-label="Test management" data-testid="tests-panel">
      <div className="tests-head">
        <div>
          <p className="eyebrow">TEST WORKSPACE</p>
          <div className="tests-title-row">
            <h2 className="section-title">Tests</h2>
            <span className="chip chip-muted test-count-chip" data-testid="test-total-count">
              {tests.length} {tests.length === 1 ? 'test' : 'tests'}
            </span>
            <span className="chip chip-muted test-count-chip" data-testid="test-draft-count">
              {draftCount} {draftCount === 1 ? 'draft' : 'drafts'}
            </span>
            <span className="chip chip-muted test-count-chip" data-testid="test-published-count">
              {publishedCount} published
            </span>
          </div>
          <p className="section-sub">
            Create tests from your Question Bank. Publish a valid draft to make it available to students.
          </p>
        </div>
        <div className="tests-head-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setEditor({ mode: 'add' })}
            data-testid="test-add"
          >
            <Icon name="add" /> Create test
          </button>
        </div>
      </div>

      {tests.length === 0 ? (
        <div className="empty-card tests-empty" data-testid="tests-empty">
          <span className="empty-mark"><Icon name="tests" /></span>
          <p className="empty-title">No tests yet</p>
                      <p className="hint-line">Create your first test from questions in your Question Bank, then publish it for students.</p>
          <div className="next-actions tests-empty-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setEditor({ mode: 'add' })}
              data-testid="test-empty-add"
            >
              <Icon name="add" /> Create test
            </button>
          </div>
        </div>
      ) : (
        <>
          <TestFilters
            filters={filters}
            subjectOptions={subjectOptions}
            gradeOptions={gradeOptions}
            onChange={updateFilters}
            onClear={() => updateFilters(DEFAULT_TEST_FILTERS)}
          />

          <div className="test-results">
            {filtersActive && (
              <p className="test-showing" data-testid="test-showing" aria-live="polite">
                {shown.length} of {tests.length} tests shown
              </p>
            )}

            {shown.length === 0 ? (
              <div className="empty-card" data-testid="test-filter-empty">
                <span className="empty-mark"><Icon name="search" /></span>
                <p className="empty-title">No tests match these filters.</p>
                <p className="hint-line">Change the search or clear the filters to see more tests.</p>
              </div>
            ) : (
              <ul className="test-grid" aria-label="Tests">
                {shown.map((test) => (
                  <li key={test.id} className="test-grid-item">
                    <TestCard
                      test={test}
                      assignedClass={test.classId ? classById.get(test.classId) ?? null : null}
                      missingQuestionCount={test.questionIds.filter((id) => !questionIdsInBank.has(id)).length}
                      submittedAttemptCount={submittedAttemptCount(attempts, test.id)}
                      onPreview={(item) => setPreviewTest(item)}
                      onEdit={(item) => setEditor({ mode: 'edit', test: item })}
                      onDelete={(item) => setPendingDelete(item)}
                      onPublish={(item) => onPublish(item.id)}
                      onUnpublish={(item) => onUnpublish(item.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {editor && (
        <TestEditor
          key={editor.mode === 'edit' ? editor.test.id : 'new-test'}
          mode={editor.mode}
          initial={editor.mode === 'edit' ? editor.test : null}
          bank={bank}
          classes={classes}
          onSubmit={handleSubmit}
          onCancel={() => setEditor(null)}
        />
      )}

      {previewTest && (
        <TestPreview
          preview={previewTest}
          status={previewTest.status}
          questions={bank.questions}
          assignedClass={previewClass}
          onClose={() => setPreviewTest(null)}
        />
      )}

      {pendingDelete && (
        <DeleteTestDialog
          test={pendingDelete}
          onConfirm={confirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </section>
  );
}
