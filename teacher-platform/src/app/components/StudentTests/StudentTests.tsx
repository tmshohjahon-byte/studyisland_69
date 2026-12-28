import { useState } from 'react';
import type { SchoolClass } from '@/core/classes/schoolClass';
import type { Question } from '@/core/questions/schema';
import type { Student } from '@/core/students/student';
import type { TeacherTest } from '@/core/tests/teacherTest';
import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import { availableTestsForStudent, findAttemptForStudentTest, studentTestStatus } from '@/core/attempts/actions';
import { Icon } from '@/app/components/Icon';
import { StudentTestDashboard } from './StudentTestDashboard';
import { StudentTestIntro } from './StudentTestIntro';
import { StudentTestRunner } from './StudentTestRunner';
import { TestSubmissionResult } from './TestSubmissionResult';

export interface StartAttemptResponse {
  errors: string[];
  attempt: StudentTestAttempt | null;
}

interface StudentTestsProps {
  students: readonly Student[];
  tests: readonly TeacherTest[];
  classes: readonly SchoolClass[];
  questions: readonly Question[];
  attempts: readonly StudentTestAttempt[];
  onStartAttempt(studentId: string, testId: string): StartAttemptResponse;
  onAnswer(attemptId: string, questionId: string, choiceIndex: number): void;
  onNavigate(attemptId: string, questionIndex: number): void;
  /** Returns validation errors, or an empty list after the attempt was submitted. */
  onSubmitAttempt(attemptId: string, auto?: boolean): string[];
}

type StudentView =
  | { kind: 'dashboard' }
  | { kind: 'intro'; testId: string }
  | { kind: 'runner'; attemptId: string }
  | { kind: 'result'; attemptId: string };

/** Student test area: identify the student, see available tests, take a test, and submit it. */
export function StudentTests({
  students,
  tests,
  classes,
  questions,
  attempts,
  onStartAttempt,
  onAnswer,
  onNavigate,
  onSubmitAttempt,
}: StudentTestsProps) {
  const [studentId, setStudentId] = useState<string | null>(null);
  const [view, setView] = useState<StudentView>({ kind: 'dashboard' });
  const [introErrors, setIntroErrors] = useState<string[]>([]);

  const activeStudent = studentId ? students.find((student) => student.id === studentId) ?? null : null;
  const classById = new Map(classes.map((schoolClass) => [schoolClass.id, schoolClass]));

  function selectStudent(id: string) {
    setStudentId(id);
    setView({ kind: 'dashboard' });
    setIntroErrors([]);
  }

  function changeStudent() {
    setStudentId(null);
    setView({ kind: 'dashboard' });
    setIntroErrors([]);
  }

  function startTest(test: TeacherTest) {
    if (!activeStudent) return;
    if (studentTestStatus(attempts, activeStudent.id, test.id) === 'in-progress') {
      const existing = findAttemptForStudentTest(attempts, activeStudent.id, test.id);
      if (existing) {
        setView({ kind: 'runner', attemptId: existing.id });
        return;
      }
    }
    setIntroErrors([]);
    setView({ kind: 'intro', testId: test.id });
  }

  function viewResult(test: TeacherTest) {
    if (!activeStudent) return;
    const attempt = findAttemptForStudentTest(attempts, activeStudent.id, test.id);
    if (attempt) setView({ kind: 'result', attemptId: attempt.id });
  }

  function beginTest(test: TeacherTest) {
    if (!activeStudent) return;
    const result = onStartAttempt(activeStudent.id, test.id);
    if (!result.attempt) {
      setIntroErrors(result.errors);
      return;
    }
    setIntroErrors([]);
    setView({ kind: 'runner', attemptId: result.attempt.id });
  }

  function submitAttempt(attemptId: string, auto: boolean): string[] {
    const errors = onSubmitAttempt(attemptId, auto);
    if (errors.length === 0) {
      setView({ kind: 'result', attemptId });
    }
    return errors;
  }

  function renderUnavailable(message: string) {
    return (
      <div className="empty-card" data-testid="student-test-unavailable">
        <span className="empty-mark"><Icon name="tests" /></span>
        <p className="empty-title">{message}</p>
        <p className="hint-line">Return to your test list and choose another test.</p>
        <div className="next-actions student-unavailable-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setView({ kind: 'dashboard' })}
            data-testid="student-test-unavailable-back"
          >
            Back to tests
          </button>
        </div>
      </div>
    );
  }

  // The intro, runner and result have their own headings. A smaller header keeps the timer visible on small screens.
  const showPanelHead = students.length === 0 || !activeStudent || view.kind === 'dashboard';

  let content;
  if (students.length === 0) {
    content = (
      <div className="empty-card" data-testid="student-tests-no-students">
        <span className="empty-mark"><Icon name="students" /></span>
        <p className="empty-title">No students yet</p>
        <p className="hint-line">
          Add students in the Students tab first. Then come back here to choose a student and take a test.
        </p>
      </div>
    );
  } else if (!activeStudent) {
    content = (
      <StudentTestDashboard
        students={students}
        student={null}
        classes={classes}
        tests={tests}
        attempts={attempts}
        onSelectStudent={selectStudent}
        onChangeStudent={changeStudent}
        onStartTest={startTest}
        onViewResult={viewResult}
      />
    );
  } else if (view.kind === 'intro') {
    const test = tests.find((item) => item.id === view.testId) ?? null;
    const eligible = test !== null && availableTestsForStudent([test], activeStudent).length === 1;
    if (!test || !eligible) {
      content = renderUnavailable('This test is no longer available.');
    } else {
      content = (
        <StudentTestIntro
          test={test}
          student={activeStudent}
          assignedClass={test.classId ? classById.get(test.classId) ?? null : null}
          errors={introErrors}
          onBegin={() => beginTest(test)}
          onBack={() => setView({ kind: 'dashboard' })}
        />
      );
    }
  } else if (view.kind === 'runner' || view.kind === 'result') {
    const attempt = attempts.find((item) => item.id === view.attemptId) ?? null;
    const test = attempt ? tests.find((item) => item.id === attempt.testId) ?? null : null;

    if (!attempt || !test) {
      content = renderUnavailable('This attempt is no longer available.');
    } else if (attempt.status === 'submitted') {
      content = (
        <TestSubmissionResult
          attempt={attempt}
          test={test}
          student={activeStudent}
          questions={questions}
          onBack={() => setView({ kind: 'dashboard' })}
        />
      );
    } else if (view.kind === 'runner') {
      content = (
        <StudentTestRunner
          test={test}
          student={activeStudent}
          questions={questions}
          attempt={attempt}
          onAnswer={(questionId, choiceIndex) => onAnswer(attempt.id, questionId, choiceIndex)}
          onNavigate={(questionIndex) => onNavigate(attempt.id, questionIndex)}
          onSubmit={(auto) => submitAttempt(attempt.id, auto)}
          onExit={() => setView({ kind: 'dashboard' })}
        />
      );
    } else {
      content = renderUnavailable('This attempt is still in progress.');
    }
  } else {
    content = (
      <StudentTestDashboard
        students={students}
        student={activeStudent}
        classes={classes}
        tests={tests}
        attempts={attempts}
        onSelectStudent={selectStudent}
        onChangeStudent={changeStudent}
        onStartTest={startTest}
        onViewResult={viewResult}
      />
    );
  }

  return (
    <section className="tab-panel student-tests-panel" aria-label="Student tests" data-testid="student-tests-panel">
      {showPanelHead && (
        <div className="tests-head">
          <div>
            <p className="eyebrow">STUDENT AREA</p>
            <h2 className="section-title">Student tests</h2>
            <p className="section-sub">
              Choose a student, open a published test, answer the questions, and submit it for a basic score.
            </p>
          </div>
        </div>
      )}
      {content}
    </section>
  );
}
