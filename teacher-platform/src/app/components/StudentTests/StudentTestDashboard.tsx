import type { SchoolClass } from '@/core/classes/schoolClass';
import type { Student } from '@/core/students/student';
import type { TeacherTest } from '@/core/tests/teacherTest';
import type { StudentTestAttempt } from '@/core/attempts/studentTestAttempt';
import { availableTestsForStudent, studentTestStatus } from '@/core/attempts/actions';
import { Icon } from '@/app/components/Icon';
import { StudentTestCard } from './StudentTestCard';

interface StudentTestDashboardProps {
  students: readonly Student[];
  student: Student | null;
  classes: readonly SchoolClass[];
  tests: readonly TeacherTest[];
  attempts: readonly StudentTestAttempt[];
  onSelectStudent(studentId: string): void;
  onChangeStudent(): void;
  onStartTest(test: TeacherTest): void;
  onViewResult(test: TeacherTest): void;
}

/** Student identification, then the published tests that fit the selected student. */
export function StudentTestDashboard({
  students,
  student,
  classes,
  tests,
  attempts,
  onSelectStudent,
  onChangeStudent,
  onStartTest,
  onViewResult,
}: StudentTestDashboardProps) {
  const classById = new Map(classes.map((schoolClass) => [schoolClass.id, schoolClass]));

  if (!student) {
    return (
      <section className="card student-identity-card" data-testid="student-identity">
        <div className="student-identity-head">
          <span className="test-icon"><Icon name="students" /></span>
          <div>
            <h2 className="student-section-title">Who are you?</h2>
            <p className="student-section-sub">
              Choose your student record to see your tests. This local prototype is not secure sign-in.
            </p>
          </div>
        </div>

        <ul className="student-pick-list" aria-label="Students">
          {students.map((item) => {
            const assignedClass = item.classId ? classById.get(item.classId) ?? null : null;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className="student-pick-btn"
                  onClick={() => onSelectStudent(item.id)}
                  data-testid={`student-pick-${item.id}`}
                >
                  <span className="student-pick-mark" aria-hidden="true">
                    {item.fullName.trim().slice(0, 1).toUpperCase()}
                  </span>
                  <span className="student-pick-info">
                    <strong>{item.fullName}</strong>
                    <span>
                      Student ID: {item.studentNumber} · {item.grade} · {assignedClass?.name ?? 'No class yet'}
                    </span>
                  </span>
                  <span className="student-pick-action">Select</span>
                </button>
              </li>
            );
          })}
        </ul>

        <p className="student-local-note" data-testid="student-local-note">
          Student selection is not secure authentication. Real student accounts need a server in a later phase.
        </p>
      </section>
    );
  }

  const eligible = availableTestsForStudent(tests, student);
  const studentClass = student.classId ? classById.get(student.classId) ?? null : null;

  return (
    <div className="student-dashboard" data-testid="student-test-dashboard">
      <section className="card student-current-bar" data-testid="student-current">
        <div>
          <p className="eyebrow">STUDENT</p>
          <h2 className="student-current-name" data-testid="student-current-name">{student.fullName}</h2>
          <p className="student-current-meta" data-testid="student-current-meta">
            Student ID: {student.studentNumber} · {student.grade} · {studentClass?.name ?? 'No class yet'}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-small"
          onClick={onChangeStudent}
          data-testid="student-change"
        >
          Change student
        </button>
      </section>

      <div className="student-tests-head">
        <div>
          <p className="eyebrow">YOUR TESTS</p>
          <h2 className="section-title">Available tests</h2>
          <p className="section-sub" data-testid="student-test-count">
            {eligible.length} {eligible.length === 1 ? 'test' : 'tests'} for you
          </p>
        </div>
      </div>

      {eligible.length === 0 ? (
        <div className="empty-card" data-testid="student-tests-empty">
          <span className="empty-mark"><Icon name="tests" /></span>
          <p className="empty-title">No tests are available for you yet.</p>
          <p className="hint-line">
            Published tests for your grade and class will appear here. Your teacher must publish a test first.
          </p>
        </div>
      ) : (
        <ul className="test-grid" aria-label="Available tests">
          {eligible.map((test) => (
            <li key={test.id} className="test-grid-item">
              <StudentTestCard
                test={test}
                assignedClass={test.classId ? classById.get(test.classId) ?? null : null}
                status={studentTestStatus(attempts, student.id, test.id)}
                onStart={onStartTest}
                onViewResult={onViewResult}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
