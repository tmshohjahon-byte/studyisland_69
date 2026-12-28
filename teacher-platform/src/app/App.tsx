import { useEffect, useState } from 'react';
import { setCsrfToken, setUnauthorizedHandler } from '@/core/api/client';
import { getSession, logout as logoutTeacher, type AuthUser } from '@/core/auth/api';
import { appConfig } from '@/core/config/appConfig';
import { createClass, deleteClass, updateClass } from '@/core/classes/actions';
import type { ClassInput, SchoolClass } from '@/core/classes/schoolClass';
import {
  createStudent,
  deleteStudent,
  reconcileStudentClasses,
  unassignStudentsFromClass,
  updateStudent,
} from '@/core/students/actions';
import type { Student, StudentInput } from '@/core/students/student';
import { loadStudents, saveStudents } from '@/core/storage/studentStorage';
import {
  createTest,
  deleteTest,
  publishTest,
  reconcileTestClasses,
  testsReferencingQuestion,
  unpublishTest,
  updateTest,
} from '@/core/tests/actions';
import type { TeacherTest, TestInput } from '@/core/tests/teacherTest';
import { loadTests, saveTests } from '@/core/storage/testStorage';
import { loadAttempts, saveAttempts } from '@/core/storage/attemptStorage';
import {
  moveAttemptQuestion,
  saveAttemptAnswer,
  startAttempt,
  submitAttempt,
} from '@/core/attempts/actions';
import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import { countSubmittedAttempts } from '@/core/results/results';
import { addQuestion, deleteQuestion, nextQuestionId, updateQuestion, type QuestionInput } from '@/core/questions/actions';
import { BASELINE_BANK } from '@/core/questions/baseline';
import { serializeQuestionBank, type Question, type QuestionBank } from '@/core/questions/schema';
import {
  applyQuestionImport,
  prepareQuestionImport,
  type ImportOutcome,
  type ImportSummary,
  type PendingImport,
} from '@/core/questions/transfer';
import { loadBank, resetBank, saveBank } from '@/core/storage/questionStore';
import { loadClasses, saveClasses } from '@/core/storage/classStorage';
import { BankView } from '@/app/components/BankView';
import { Dashboard } from '@/app/components/Dashboard';
import { QuestionEditor } from '@/app/components/QuestionEditor';
import { QuestionPreview } from '@/app/components/QuestionPreview';
import { QuestionBankTransfer } from '@/app/components/QuestionBankTransfer';
import { ClassManagement } from '@/app/components/ClassManagement';
import { StudentManagement } from '@/app/components/StudentManagement';
import { TestManagement } from '@/app/components/TestManagement';
import { StudentTests } from '@/app/components/StudentTests/StudentTests';
import { EnglishTests } from '@/app/components/EnglishTests';
import { Results } from '@/app/components/Results';
import { AuthScreen } from '@/app/components/AuthScreen';
import { Icon, type IconName } from '@/app/components/Icon';

type Tab = 'dashboard' | 'students' | 'classes' | 'tests' | 'student-tests' | 'results' | 'bank' | 'transfer' | 'english-tests';
type Notice = { text: string; tone: 'good' | 'bad' | 'info' } | null;
type EditorState = { mode: 'add' } | { mode: 'edit'; question: Question } | null;

function importNoticeText(fileName: string, summary: ImportSummary): string {
  const base = `Imported ${summary.importedCount} questions from ${fileName}.`;
  const extra: string[] = [];
  if (summary.skippedCount > 0) extra.push(`${summary.skippedCount} skipped.`);
  if (summary.errorCount > 0) extra.push(`${summary.errorCount} errors.`);
  return extra.length > 0 ? `${base} ${extra.join(' ')}` : base;
}

/** Study Island Teacher: authenticated shell with local tools and backend English tests. */
export function App() {
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [loaded] = useState(() => loadBank());
  const [loadedClasses] = useState(() => loadClasses());
  const [loadedStudents] = useState(() => loadStudents());
  const [loadedTests] = useState(() => loadTests());
  const [loadedAttempts] = useState(() => loadAttempts());
  const [initialStudents] = useState(() => reconcileStudentClasses(loadedStudents.students, loadedClasses.classes));
  const [initialTests] = useState(() => reconcileTestClasses(loadedTests.tests, loadedClasses.classes));
  const [bank, setBank] = useState<QuestionBank>(loaded.bank);
  const [classes, setClasses] = useState<SchoolClass[]>(loadedClasses.classes);
  const [students, setStudents] = useState<Student[]>(initialStudents.students);
  const [tests, setTests] = useState<TeacherTest[]>(initialTests.tests);
  const [attempts, setAttempts] = useState<StudentTestAttempt[]>(loadedAttempts.attempts);
  const initialNotice = [
    loaded.notice,
    loadedClasses.notice,
    loadedStudents.notice,
    loadedTests.notice,
    loadedAttempts.notice,
    initialStudents.unassignedCount > 0
      ? `${initialStudents.unassignedCount} ${initialStudents.unassignedCount === 1 ? 'student was' : 'students were'} unassigned because the class was no longer saved.`
      : '',
    initialTests.unassignedCount > 0
      ? `${initialTests.unassignedCount} ${initialTests.unassignedCount === 1 ? 'test was' : 'tests were'} unassigned because the class was missing or had a different grade.`
      : '',
  ].filter((text): text is string => Boolean(text)).join(' ');
  const [notice, setNotice] = useState<Notice>(initialNotice ? { text: initialNotice, tone: 'info' } : null);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('dashboard');
  const [editor, setEditor] = useState<EditorState>(null);
  const [preview, setPreview] = useState<Question | null>(null);
  const [pendingImport, setPendingImport] = useState<PendingImport | null>(null);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [importOutcome, setImportOutcome] = useState<ImportOutcome | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Restore the HttpOnly-cookie session on reload and sign out when any API call returns 401.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      setCsrfToken('');
      setAuthUser(null);
    });
    getSession()
      .then((session) => {
        if (session.user.role === 'teacher') setAuthUser(session.user);
        else setCsrfToken('');
      })
      .catch(() => setAuthUser(null))
      .finally(() => setAuthChecking(false));
    return () => setUnauthorizedHandler(null);
  }, []);

  async function handleSignOut() {
    try {
      await logoutTeacher();
    } catch {
      // The local session is cleared even when the server is already unreachable.
    }
    setCsrfToken('');
    setAuthUser(null);
  }

  // Drop class assignments that point to missing classes after loading, then save the clean list.
  useEffect(() => {
    if (initialStudents.unassignedCount === 0) return;
    if (!saveStudents(initialStudents.students)) {
      setNotice({
        text: 'Some students are unassigned in this tab, but this browser could not save the change.',
        tone: 'bad',
      });
    }
  }, [initialStudents]);

  // Clear test class links that no longer match a saved class, then save the clean list.
  useEffect(() => {
    if (initialTests.unassignedCount === 0) return;
    if (!saveTests(initialTests.tests)) {
      setNotice({
        text: 'Some tests are unassigned in this tab, but this browser could not save the change.',
        tone: 'bad',
      });
    }
  }, [initialTests]);

  function commit(next: QuestionBank) {
    setBank(next);
    if (!saveBank(next)) {
      setNotice({ text: 'This browser can not save data. Changes stay in this tab only.', tone: 'bad' });
    }
  }

  function handleSaveQuestion(input: QuestionInput): string[] {
    const result = editor?.mode === 'edit' ? updateQuestion(bank, editor.question.id, input) : addQuestion(bank, input);
    if (!result.ok) return result.errors;
    commit(result.bank);
    setEditor(null);
    setNotice({
      text: editor?.mode === 'edit' ? `Saved ${result.question.id}.` : `Added ${result.question.id} to the bank.`,
      tone: 'good',
    });
    return [];
  }

  function handleDelete(id: string) {
    const affectedTests = testsReferencingQuestion(tests, id);
    commit(deleteQuestion(bank, id));
    const testSuffix = affectedTests.length > 0
      ? ` ${affectedTests.length} ${affectedTests.length === 1 ? 'test still uses' : 'tests still use'} it; the tests were not changed.`
      : '';
    setNotice({ text: `Deleted ${id} from the bank.${testSuffix}`, tone: 'good' });
  }

  function handleExport() {
    const text = serializeQuestionBank(bank);
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'study-island-questions.json';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice({ text: `Exported ${bank.questions.length} questions to study-island-questions.json.`, tone: 'good' });
  }

  function handleImportFile(text: string, fileName: string) {
    setConfirmReset(false);
    setImportOutcome(null);
    const result = prepareQuestionImport(text, bank);
    if (!result.ok) {
      setPendingImport(null);
      setImportErrors(result.errors);
      setNotice({
        text: `The file was not imported: ${result.errors.slice(0, 2).join(' ')}${result.errors.length > 2 ? ` (${result.errors.length - 2} more problems)` : ''}`,
        tone: 'bad',
      });
      return;
    }
    const { prepared } = result;
    if (prepared.errorCount > 0 && prepared.newQuestions.length === 0) {
      setPendingImport(null);
      setImportErrors(prepared.errors);
      setNotice({
        text: `The file was not imported: ${prepared.errors.slice(0, 2).join(' ')}${prepared.errors.length > 2 ? ` (${prepared.errors.length - 2} more problems)` : ''}`,
        tone: 'bad',
      });
      return;
    }
    setImportErrors(prepared.errors);
    setPendingImport({ fileName, prepared });
    setNotice({
      text: `Review ${fileName}: ${prepared.newQuestions.length} new, ${prepared.skipped.length} skipped, ${prepared.errorCount} errors. Choose Add new questions or Replace bank.`,
      tone: 'info',
    });
  }

  function confirmMergeImport() {
    if (!pendingImport) return;
    const { fileName, prepared } = pendingImport;
    const applied = applyQuestionImport(bank, prepared, 'merge');
    if (!applied.ok) {
      setNotice({ text: applied.errors[0] ?? 'The file was not imported.', tone: 'bad' });
      return;
    }
    commit(applied.bank);
    setImportOutcome({
      fileName,
      mode: 'merge',
      summary: applied.summary,
      skipped: prepared.skipped,
      errors: prepared.errors,
    });
    setPendingImport(null);
    setImportErrors([]);
    setNotice({ text: importNoticeText(fileName, applied.summary), tone: 'good' });
  }

  function confirmImport() {
    if (!pendingImport) return;
    const { fileName, prepared } = pendingImport;
    const applied = applyQuestionImport(bank, prepared, 'replace');
    if (!applied.ok) {
      setNotice({ text: applied.errors[0] ?? 'The bank was not replaced.', tone: 'bad' });
      return;
    }
    commit(applied.bank);
    setImportOutcome({
      fileName,
      mode: 'replace',
      summary: applied.summary,
      skipped: prepared.skipped.filter((item) => item.scope === 'file'),
      errors: [],
    });
    setPendingImport(null);
    setImportErrors([]);
    setNotice({ text: importNoticeText(fileName, applied.summary), tone: 'good' });
  }

  function confirmResetBank() {
    const fresh = resetBank();
    setBank(fresh);
    setConfirmReset(false);
    setPendingImport(null);
    setImportErrors([]);
    setImportOutcome(null);
    setNotice({ text: `The starter bank is back (${fresh.questions.length} questions).`, tone: 'good' });
  }

  function commitClasses(next: SchoolClass[], successText: string) {
    const reconciledTests = reconcileTestClasses(tests, next);
    setClasses(next);
    setTests(reconciledTests.tests);
    const classesSaved = saveClasses(next);
    const testsSaved = reconciledTests.unassignedCount === 0 || saveTests(reconciledTests.tests);
    if (!classesSaved || !testsSaved) {
      setNotice({ text: 'The class was changed in this tab, but this browser could not save it.', tone: 'bad' });
      return;
    }
    const suffix = reconciledTests.unassignedCount > 0
      ? ` ${reconciledTests.unassignedCount} ${reconciledTests.unassignedCount === 1 ? 'test was' : 'tests were'} unassigned because the class was removed or changed grade.`
      : '';
    setNotice({ text: `${successText}${suffix}`, tone: 'good' });
  }

  function handleCreateClass(input: ClassInput): string[] {
    const result = createClass(classes, input);
    if (!result.ok) return result.errors;
    commitClasses(result.classes, `Created class "${result.schoolClass.name}".`);
    return [];
  }

  function handleUpdateClass(id: string, input: ClassInput): string[] {
    const result = updateClass(classes, id, input);
    if (!result.ok) return result.errors;
    commitClasses(result.classes, `Updated class "${result.schoolClass.name}".`);
    return [];
  }

  function handleDeleteClass(id: string) {
    const target = classes.find((schoolClass) => schoolClass.id === id);
    if (!target) return;

    const nextClasses = deleteClass(classes, id);
    const unassignedCount = students.filter((student) => student.classId === id).length;
    const nextStudents = unassignedCount > 0 ? unassignStudentsFromClass(students, id) : students;
    const reconciledTests = reconcileTestClasses(tests, nextClasses);
    setClasses(nextClasses);
    setStudents(nextStudents);
    setTests(reconciledTests.tests);

    const classesSaved = saveClasses(nextClasses);
    const studentsSaved = nextStudents === students || saveStudents(nextStudents);
    const testsSaved = reconciledTests.unassignedCount === 0 || saveTests(reconciledTests.tests);
    if (!classesSaved || !studentsSaved || !testsSaved) {
      setNotice({ text: 'The class was deleted in this tab, but this browser could not save the change.', tone: 'bad' });
      return;
    }
    const studentSuffix = unassignedCount > 0
      ? ` ${unassignedCount} ${unassignedCount === 1 ? 'student was' : 'students were'} unassigned.`
      : '';
    const testSuffix = reconciledTests.unassignedCount > 0
      ? ` ${reconciledTests.unassignedCount} ${reconciledTests.unassignedCount === 1 ? 'test was' : 'tests were'} unassigned because the class was removed or changed grade.`
      : '';
    setNotice({ text: `Deleted class "${target.name}".${studentSuffix}${testSuffix}`, tone: 'good' });
  }

  function commitStudents(next: Student[], successText: string) {
    setStudents(next);
    if (saveStudents(next)) {
      setNotice({ text: successText, tone: 'good' });
    } else {
      setNotice({ text: 'The student was changed in this tab, but this browser could not save it.', tone: 'bad' });
    }
  }

  function handleCreateStudent(input: StudentInput): string[] {
    const result = createStudent(students, classes, input);
    if (!result.ok) return result.errors;
    commitStudents(result.students, `Created student "${result.student.fullName}".`);
    return [];
  }

  function handleUpdateStudent(id: string, input: StudentInput): string[] {
    const result = updateStudent(students, classes, id, input);
    if (!result.ok) return result.errors;
    commitStudents(result.students, `Updated student "${result.student.fullName}".`);
    return [];
  }

  function handleDeleteStudent(id: string) {
    const target = students.find((student) => student.id === id);
    if (!target) return;
    commitStudents(deleteStudent(students, id), `Deleted student "${target.fullName}".`);
  }

  function commitTests(next: TeacherTest[], successText: string) {
    setTests(next);
    if (saveTests(next)) {
      setNotice({ text: successText, tone: 'good' });
    } else {
      setNotice({ text: 'The test was changed in this tab, but this browser could not save it.', tone: 'bad' });
    }
  }

  function handleCreateTest(input: TestInput): string[] {
    const result = createTest(tests, bank, classes, input);
    if (!result.ok) return result.errors;
    commitTests(result.tests, `Created test draft "${result.teacherTest.title}".`);
    return [];
  }

  function handleUpdateTest(id: string, input: TestInput): string[] {
    const result = updateTest(tests, bank, classes, id, input);
    if (!result.ok) return result.errors;
    commitTests(result.tests, `Updated test "${result.teacherTest.title}".`);
    return [];
  }

  function handleDeleteTest(id: string) {
    const target = tests.find((test) => test.id === id);
    if (!target) return;
    if (target.status === 'published') {
      setNotice({ text: 'Unpublish this test before deleting it.', tone: 'bad' });
      return;
    }
    commitTests(deleteTest(tests, id), `Deleted test "${target.title}".`);
  }

  function handlePublishTest(id: string) {
    const result = publishTest(tests, bank, classes, id);
    if (!result.ok) {
      const first = result.errors.slice(0, 2).join(' ');
      setNotice({
        text: result.errors.length > 2 ? `${first} (${result.errors.length - 2} more problems)` : first,
        tone: 'bad',
      });
      return;
    }
    commitTests(result.tests, `Published test "${result.teacherTest.title}".`);
  }

  function handleUnpublishTest(id: string) {
    const result = unpublishTest(tests, id);
    if (!result.ok) {
      setNotice({ text: result.errors[0] ?? 'The test could not be unpublished.', tone: 'bad' });
      return;
    }
    commitTests(result.tests, `Unpublished test "${result.teacherTest.title}". It is now a draft.`);
  }

  function commitAttempts(next: StudentTestAttempt[], successText?: string) {
    setAttempts(next);
    if (!saveAttempts(next)) {
      setNotice({ text: 'The test attempt was changed in this tab, but this browser could not save it.', tone: 'bad' });
      return;
    }
    if (successText) setNotice({ text: successText, tone: 'good' });
  }

  function handleStartAttempt(studentId: string, testId: string): { errors: string[]; attempt: StudentTestAttempt | null } {
    const result = startAttempt(attempts, tests, students, studentId, testId);
    if (!result.ok) {
      setNotice({ text: result.errors[0] ?? 'The test could not be started.', tone: 'bad' });
      return { errors: result.errors, attempt: null };
    }
    const test = tests.find((item) => item.id === testId);
    commitAttempts(
      result.attempts,
      result.resumed ? `Continuing test "${test?.title ?? testId}".` : `Started test "${test?.title ?? testId}".`,
    );
    return { errors: [], attempt: result.attempt };
  }

  function handleAttemptAnswer(attemptId: string, questionId: string, choiceIndex: number) {
    const result = saveAttemptAnswer(attempts, attemptId, questionId, choiceIndex);
    if (!result.ok) {
      setNotice({ text: result.errors[0] ?? 'The answer could not be saved.', tone: 'bad' });
      return;
    }
    commitAttempts(result.attempts);
  }

  function handleAttemptNavigate(attemptId: string, questionIndex: number) {
    const result = moveAttemptQuestion(attempts, attemptId, questionIndex);
    if (!result.ok) {
      setNotice({ text: result.errors[0] ?? 'The question could not be changed.', tone: 'bad' });
      return;
    }
    commitAttempts(result.attempts);
  }

  function handleSubmitAttempt(attemptId: string, auto = false): string[] {
    const attempt = attempts.find((item) => item.id === attemptId);
    if (!attempt) return ['This attempt is no longer saved.'];
    const test = tests.find((item) => item.id === attempt.testId);
    if (!test) return ['This test is no longer saved.'];
    const result = submitAttempt(attempts, test, bank.questions, attemptId);
    if (!result.ok) return result.errors;
    commitAttempts(
      result.attempts,
      auto ? `Time is up. "${test.title}" was submitted automatically.` : `Submitted "${test.title}".`,
    );
    return [];
  }

  const tabs: Array<{ id: Tab; label: string; icon: IconName; count?: number }> = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'students', label: 'Students', icon: 'students', count: students.length },
    { id: 'classes', label: 'Classes', icon: 'classes', count: classes.length },
    { id: 'tests', label: 'Tests', icon: 'tests', count: tests.length },
    {
      id: 'student-tests',
      label: 'Student tests',
      icon: 'tests',
      count: tests.filter((test) => test.status === 'published').length,
    },
    {
      id: 'results',
      label: 'Results',
      icon: 'ready',
      count: countSubmittedAttempts(attempts),
    },
    { id: 'bank', label: 'Question bank', icon: 'bank', count: bank.questions.length },
    { id: 'transfer', label: 'Import / Export', icon: 'transfer' },
    { id: 'english-tests', label: 'English tests', icon: 'tests' },
  ];

  function openTab(nextTab: Tab) {
    setTab(nextTab);
    setSelectedStudentId(null);
    setEditor(null);
    setPreview(null);
    // Each section starts at its own heading, even when the previous one was scrolled down.
    window.scrollTo(0, 0);
  }

  /** Opens a student profile from a class roster link. */
  function openStudentProfile(studentId: string) {
    setSelectedStudentId(studentId);
    setTab('students');
    setEditor(null);
    setPreview(null);
    window.scrollTo(0, 0);
  }

  if (authChecking) {
    return (
      <div className="auth-page">
        <div className="card auth-loading-card" data-testid="teacher-auth-loading">Checking your session...</div>
      </div>
    );
  }

  if (!authUser) {
    return <AuthScreen onAuthenticated={(session) => setAuthUser(session.user)} />;
  }

  return (
    <div className="page">
      <header className="top">
        <div className="top-head">
          <div className="brand-row">
            <span className="brand-mark"><Icon name="island" /></span>
            <div>
              <h1 className="app-title">{appConfig.appName}</h1>
              <p className="app-sub">Manage questions, classes and tests. English tests, student accounts and results use the secure backend.</p>
            </div>
          </div>
          <div className="teacher-user-row">
            <span className="teacher-user-badge" data-testid="auth-badge">
              <span className="proto-dot" aria-hidden="true" />
              Teacher · {authUser.displayName}
            </span>
            <button type="button" className="btn btn-small" onClick={() => void handleSignOut()} data-testid="teacher-signout">
              Sign out
            </button>
          </div>
        </div>
        <nav className="tabs" aria-label="Teacher platform sections">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`tab${tab === item.id ? ' active' : ''}`}
              aria-current={tab === item.id ? 'page' : undefined}
              onClick={() => openTab(item.id)}
              data-testid={`tab-${item.id}`}
            >
              <Icon name={item.icon} />
              {item.label}
              {item.count !== undefined && <span className="tab-count">{item.count}</span>}
            </button>
          ))}
        </nav>
      </header>

      {notice && (
        <div className={`notice ${notice.tone}`} role="status" data-testid="global-notice">
          <span>{notice.text}</span>
          <button type="button" className="notice-close" onClick={() => setNotice(null)} aria-label="Dismiss message">
            <Icon name="close" />
          </button>
        </div>
      )}

      <main className="content">
        {tab === 'dashboard' && (
          <Dashboard
            bank={bank}
            submittedAttempts={countSubmittedAttempts(attempts)}
            onOpenBank={() => openTab('bank')}
            onOpenTransfer={() => openTab('transfer')}
          />
        )}

        {tab === 'students' && (
          <StudentManagement
            students={students}
            classes={classes}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
            onCreate={handleCreateStudent}
            onUpdate={handleUpdateStudent}
            onDelete={handleDeleteStudent}
          />
        )}

        {tab === 'classes' && (
          <ClassManagement
            classes={classes}
            students={students}
            onViewStudent={openStudentProfile}
            onCreate={handleCreateClass}
            onUpdate={handleUpdateClass}
            onDelete={handleDeleteClass}
          />
        )}

        {tab === 'tests' && (
          <TestManagement
            tests={tests}
            bank={bank}
            classes={classes}
            attempts={attempts}
            onCreate={handleCreateTest}
            onUpdate={handleUpdateTest}
            onDelete={handleDeleteTest}
            onPublish={handlePublishTest}
            onUnpublish={handleUnpublishTest}
          />
        )}

        {tab === 'student-tests' && (
          <StudentTests
            students={students}
            tests={tests}
            classes={classes}
            questions={bank.questions}
            attempts={attempts}
            onStartAttempt={handleStartAttempt}
            onAnswer={handleAttemptAnswer}
            onNavigate={handleAttemptNavigate}
            onSubmitAttempt={handleSubmitAttempt}
          />
        )}

        {tab === 'results' && (
          <Results
            attempts={attempts}
            students={students}
            classes={classes}
            tests={tests}
          />
        )}

        {tab === 'english-tests' && <EnglishTests classes={classes} />}

        {tab === 'bank' && (
          <BankView
            bank={bank}
            tests={tests}
            onAdd={() => setEditor({ mode: 'add' })}
            onEdit={(question) => setEditor({ mode: 'edit', question })}
            onPreview={(question) => setPreview(question)}
            onDelete={handleDelete}
            onExport={handleExport}
          />
        )}

        {tab === 'transfer' && (
          <QuestionBankTransfer
            bank={bank}
            baselineQuestionCount={BASELINE_BANK.questions.length}
            pendingImport={pendingImport}
            importErrors={importErrors}
            importOutcome={importOutcome}
            confirmReset={confirmReset}
            onExport={handleExport}
            onImportFile={handleImportFile}
            onImportReadError={() => {
              setImportErrors([]);
              setImportOutcome(null);
              setNotice({ text: 'The file could not be read.', tone: 'bad' });
            }}
            onConfirmMerge={confirmMergeImport}
            onConfirmImport={confirmImport}
            onCancelImport={() => {
              setPendingImport(null);
              setNotice({ text: 'Import cancelled. The bank is not changed.', tone: 'info' });
            }}
            onConfirmReset={confirmResetBank}
            onRequestReset={() => {
              setConfirmReset(true);
              setPendingImport(null);
            }}
            onCancelReset={() => setConfirmReset(false)}
          />
        )}
      </main>

      <footer className="foot">
        <p>
          {appConfig.appName} · signed in as {authUser.login} · earlier tabs save in this browser (localStorage). English tests, student accounts and attempts are saved on the backend.
        </p>
      </footer>

      {editor && (
        <QuestionEditor
          key={editor.mode === 'edit' ? editor.question.id : 'new-question'}
          mode={editor.mode}
          initial={editor.mode === 'edit' ? editor.question : null}
          suggestedId={(topic) => nextQuestionId(bank, topic)}
          onSubmit={handleSaveQuestion}
          onCancel={() => setEditor(null)}
        />
      )}
      {preview && <QuestionPreview question={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}
