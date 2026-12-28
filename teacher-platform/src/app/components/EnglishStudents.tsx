import { useEffect, useState, type FormEvent } from 'react';
import {
  createStudent,
  deleteStudent,
  getTeacherAttempt,
  listStudents,
  listTeacherAttempts,
  type BackendStudent,
  type TeacherAttemptDetail,
  type TeacherAttemptSummary,
} from '@/core/english/api';
import type { TeacherClass } from '@/core/english/types';

function errorText(error: unknown): string {
  if (error && typeof error === 'object' && 'errors' in error && Array.isArray((error as { errors: unknown }).errors)) {
    return (error as { errors: string[] }).errors.join(' ');
  }
  return error instanceof Error ? error.message : 'Something went wrong.';
}

/** Teacher tools for student login accounts and submitted-test review. */
export function EnglishStudents({ classes }: { classes: TeacherClass[] }) {
  const [classId, setClassId] = useState(classes[0]?.id ?? '');
  const [students, setStudents] = useState<BackendStudent[]>([]);
  const [attempts, setAttempts] = useState<TeacherAttemptSummary[]>([]);
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; tone: 'good' | 'bad' | 'info' } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<BackendStudent | null>(null);
  const [detail, setDetail] = useState<TeacherAttemptDetail | null>(null);

  const selectedClass = classes.some((item) => item.id === classId) ? classId : (classes[0]?.id ?? '');

  async function refresh(targetClassId: string) {
    if (!targetClassId) {
      setStudents([]);
      setAttempts([]);
      return;
    }
    setLoading(true);
    try {
      const [nextStudents, nextAttempts] = await Promise.all([
        listStudents(targetClassId),
        listTeacherAttempts(targetClassId),
      ]);
      setStudents(nextStudents);
      setAttempts(nextAttempts);
    } catch (error) {
      setMessage({ text: errorText(error), tone: 'bad' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setDetail(null);
    void refresh(selectedClass);
    // Refresh when the selected class or its synced id changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedClass]);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedClass) {
      setMessage({ text: 'Add a class in the Classes tab first.', tone: 'bad' });
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const created = await createStudent({ classId: selectedClass, displayName, username, password });
      setDisplayName('');
      setUsername('');
      setPassword('');
      setMessage({ text: `Student account created. Login: ${created.username}`, tone: 'good' });
      await refresh(selectedClass);
    } catch (error) {
      setMessage({ text: errorText(error), tone: 'bad' });
    } finally {
      setBusy(false);
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    const target = pendingDelete;
    setPendingDelete(null);
    setBusy(true);
    try {
      await deleteStudent(target.id);
      if (detail?.attemptId && attempts.find((item) => item.id === detail.attemptId)?.studentId === target.id) {
        setDetail(null);
      }
      setMessage({ text: `Deleted student "${target.displayName}" and their login.`, tone: 'good' });
      await refresh(selectedClass);
    } catch (error) {
      setMessage({ text: errorText(error), tone: 'bad' });
    } finally {
      setBusy(false);
    }
  }

  async function openAttempt(attempt: TeacherAttemptSummary) {
    setBusy(true);
    setMessage(null);
    try {
      setDetail(await getTeacherAttempt(attempt.id));
    } catch (error) {
      setMessage({ text: errorText(error), tone: 'bad' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card english-panel" data-testid="english-students-panel">
      <div className="builder-heading">
        <div>
          <h3 className="builder-title">Student accounts and submitted tests</h3>
          <p className="builder-sub">Students sign in to the game with the username and password you create here. Their attempts appear below for review.</p>
        </div>
        <label className="field">
          <span>Class</span>
          <select
            value={selectedClass}
            onChange={(event) => setClassId(event.target.value)}
            data-testid="english-students-class"
          >
            {classes.length === 0 && <option value="">No synced classes</option>}
            {classes.map((item) => (
              <option key={item.id} value={item.id}>{item.name}{item.grade ? ` (${item.grade})` : ''}</option>
            ))}
          </select>
        </label>
      </div>

      {message && (
        <div className={`english-notice ${message.tone}`} role="status" data-testid="english-students-message">
          {message.text}
        </div>
      )}

      <div className="english-students-grid">
        <div className="english-panel">
          <h4 className="builder-title">Create a student login</h4>
          <form className="english-student-form" onSubmit={handleCreate} noValidate>
            <label className="field">
              <span>Student name</span>
              <input
                value={displayName}
                maxLength={120}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Example: Ali Valiyev"
                data-testid="english-student-name"
              />
            </label>
            <label className="field">
              <span>Username</span>
              <input
                value={username}
                maxLength={40}
                autoComplete="off"
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Example: ali2026"
                data-testid="english-student-username"
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                type="password"
                value={password}
                maxLength={128}
                autoComplete="new-password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                data-testid="english-student-password"
              />
            </label>
            <div className="english-row">
              <button type="submit" className="btn btn-primary btn-small" disabled={busy || !selectedClass} data-testid="english-student-create">
                Create student account
              </button>
            </div>
          </form>
          <p className="english-muted">Usernames use 3 to 40 letters, numbers, dots, dashes or underscores. Passwords need a letter and a number.</p>

          <h4 className="builder-title">Students in this class ({students.length})</h4>
          {loading ? (
            <p className="english-empty">Loading students...</p>
          ) : students.length === 0 ? (
            <p className="english-empty" data-testid="english-students-empty">No student accounts in this class yet.</p>
          ) : (
            <ul className="english-student-list" data-testid="english-students-list">
              {students.map((student) => (
                <li key={student.id} className="english-student-row" data-testid={`english-student-row-${student.id}`}>
                  <div className="english-student-meta">
                    <strong>{student.displayName}</strong>
                    <span className="english-muted">Login: {student.username ?? 'no account yet'}</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    disabled={busy}
                    onClick={() => setPendingDelete(student)}
                    data-testid={`english-student-delete-${student.id}`}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="english-panel">
          <h4 className="builder-title">Submitted and in-progress tests ({attempts.length})</h4>
          {loading ? (
            <p className="english-empty">Loading attempts...</p>
          ) : attempts.length === 0 ? (
            <p className="english-empty" data-testid="english-attempts-empty">No student has started a test in this class yet.</p>
          ) : (
            <ul className="english-attempt-list" data-testid="english-attempts-list">
              {attempts.map((attempt) => (
                <li key={attempt.id} className="english-attempt-row" data-testid={`english-attempt-row-${attempt.id}`}>
                  <div className="english-attempt-meta">
                    <strong>{attempt.testTitle}</strong>
                    <span className="english-muted">
                      {attempt.studentName} · {attempt.status === 'submitted' ? `${attempt.scorePercentage ?? 0}% · ${attempt.correctCount ?? 0} correct` : 'In progress'}
                    </span>
                  </div>
                  {attempt.status === 'submitted' && (
                    <button
                      type="button"
                      className="btn btn-small"
                      disabled={busy}
                      onClick={() => void openAttempt(attempt)}
                      data-testid={`english-attempt-view-${attempt.id}`}
                    >
                      Review answers
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
          {detail && (
            <div className="english-attempt-detail" data-testid="english-attempt-detail">
              <div className="builder-heading">
                <div>
                  <strong>{detail.testTitle} · {detail.studentName}</strong>
                  <p className="english-muted">
                    {detail.scorePercentage}% · {detail.correctCount} correct · {detail.incorrectCount} incorrect · {detail.unansweredCount} unanswered
                  </p>
                </div>
                <button type="button" className="btn btn-small" onClick={() => setDetail(null)}>Close</button>
              </div>
              <ol>
                {detail.questions.map((question) => (
                  <li key={question.questionId}>
                    <strong>{question.text}</strong>
                    <div>{question.correct ? 'Correct' : question.answered ? `Wrong: ${question.selectedAnswer}` : 'Not answered'} · Correct: {question.correctAnswer}</div>
                    <div className="english-muted">{question.explanation}</div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>

      {pendingDelete && (
        <div className="modal-layer" role="dialog" aria-modal="true" data-testid="english-student-delete-modal">
          <div className="modal-card test-delete-card">
            <div className="modal-head">
              <div>
                <h3 className="modal-title">Delete this student account?</h3>
                <p className="modal-sub">The login and all saved attempts for this student will be deleted.</p>
              </div>
            </div>
            <div className="modal-body">
              <p className="test-delete-text">Delete <strong>{pendingDelete.displayName}</strong> ({pendingDelete.username ?? 'no login'})?</p>
            </div>
            <div className="modal-foot">
              <button type="button" className="btn" onClick={() => setPendingDelete(null)} data-testid="english-student-delete-cancel">Cancel</button>
              <button type="button" className="btn btn-danger" onClick={() => void confirmDelete()} data-testid="english-student-delete-confirm">Delete student</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
