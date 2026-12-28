import type { SchoolClass } from '@/core/classes/schoolClass';
import { topicLabel } from '@/core/questions/schema';
import { questionCountLabel, type TeacherTest } from '@/core/tests/teacherTest';
import type { Student } from '@/core/students/student';

interface StudentTestIntroProps {
  test: TeacherTest;
  student: Student;
  assignedClass: SchoolClass | null;
  errors: string[];
  onBegin(): void;
  onBack(): void;
}

/** Instructions shown before a student starts a test. The timer starts after Begin test. */
export function StudentTestIntro({ test, student, assignedClass, errors, onBegin, onBack }: StudentTestIntroProps) {
  const timeText = test.timeLimitMinutes === null
    ? 'No time limit'
    : `${test.timeLimitMinutes} ${test.timeLimitMinutes === 1 ? 'minute' : 'minutes'}`;
  const classText = test.classId === null
    ? 'No class assigned'
    : assignedClass?.name ?? 'Class not found';

  return (
    <section className="card student-intro" data-testid="student-test-intro">
      <p className="eyebrow">BEFORE YOU BEGIN</p>
      <div className="chip-row">
        <span className="chip chip-topic">{topicLabel(test.subject)}</span>
        <span className="chip chip-muted">{test.grade}</span>
        <span className="chip chip-muted">{classText}</span>
      </div>
      <h2 className="student-intro-title" data-testid="student-intro-title">{test.title}</h2>
      {test.description && (
        <p className="student-intro-description" data-testid="student-intro-description">{test.description}</p>
      )}

      <div className="student-intro-grid">
        <section className="student-intro-panel">
          <h3>Instructions</h3>
          <p data-testid="student-intro-instructions">
            {test.instructions ?? 'Read each question and choose the best answer.'}
          </p>
        </section>
        <section className="student-intro-panel">
          <h3>Test details</h3>
          <dl className="student-intro-facts">
            <div>
              <dt>Student</dt>
              <dd data-testid="student-intro-student">{student.fullName}</dd>
            </div>
            <div>
              <dt>Questions</dt>
              <dd data-testid="student-intro-questions">{questionCountLabel(test.questionIds.length)}</dd>
            </div>
            <div>
              <dt>Time limit</dt>
              <dd data-testid="student-intro-time">{timeText}</dd>
            </div>
          </dl>
        </section>
      </div>

      <ul className="student-intro-points">
        <li>You can move between questions and change answers before you submit.</li>
        <li>Your answers are saved on this computer while the test is in progress.</li>
        <li>
          {test.timeLimitMinutes === null
            ? 'This test has no timer.'
            : 'The timer starts when you press Begin test. Your test is submitted when the time runs out.'}
        </li>
      </ul>

      {errors.length > 0 && (
        <div className="form-errors" role="alert" data-testid="student-intro-errors">
          <p>This test could not be started:</p>
          <ul>
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="next-actions student-intro-actions">
        <button type="button" className="btn btn-primary" onClick={onBegin} data-testid="student-test-begin">
          Begin test
        </button>
        <button type="button" className="btn btn-ghost" onClick={onBack} data-testid="student-test-intro-back">
          Back to tests
        </button>
      </div>
    </section>
  );
}
