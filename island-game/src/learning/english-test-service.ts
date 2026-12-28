/** Client for published English tests. Sessions use HttpOnly cookies; all grading is on the server. */

export type TestQuestionType = 'multiple-choice' | 'true-false' | 'fill-in-blank' | 'matching-words';

export interface SessionUser {
  id: string;
  role: 'teacher' | 'student';
  displayName: string;
  login: string;
}

export interface PublishedClassInfo {
  id: string;
  name: string;
  grade: string;
  teacherName?: string;
}

export interface PublishedTestInfo {
  id: string;
  title: string;
  description: string;
  instructions: string;
  difficulty: string;
  topicId: string;
  topicTitle: string;
  categoryId: string;
  className: string;
  questionCount: number;
}

export interface StudentQuestionInfo {
  id: string;
  type: TestQuestionType;
  text: string;
  choices: string[];
  difficulty: string;
}

export interface StartAttemptInfo {
  attemptId: string;
  submitted: boolean;
  test?: {
    id: string;
    title: string;
    description: string;
    instructions: string;
    difficulty: string;
    topicTitle: string;
    className: string;
  };
  questions?: StudentQuestionInfo[];
}

export interface AttemptResultQuestion {
  questionId: string;
  type: TestQuestionType;
  text: string;
  choices: string[];
  selectedIndex: number | null;
  selectedAnswer: string | null;
  correctIndex: number;
  correctAnswer: string;
  correct: boolean;
  answered: boolean;
  explanation: string;
  reviewed: boolean;
}

export interface AttemptResultInfo {
  attemptId: string;
  test: { id: string; title: string; topicTitle: string; difficulty: string };
  student: { id: string; displayName: string };
  className: string;
  scorePercentage: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  questions: AttemptResultQuestion[];
}

export class TestApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
  }
}

let csrfToken = '';
let apiBase = '';

/** The game is served from the same origin as /api in development (Vite proxy) and production. */
export function setTestApiBase(base: string): void {
  apiBase = base.replace(/\/$/, '');
}

function apiUrl(path: string): string {
  return `${apiBase}${path}`;
}

async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method ?? 'GET').toUpperCase();
  const headers = new Headers(init.headers);
  if (init.body !== undefined && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && csrfToken) {
    headers.set('X-CSRF-Token', csrfToken);
  }
  let response: Response;
  try {
    response = await fetch(apiUrl(path), { ...init, headers, credentials: 'include' });
  } catch {
    throw new TestApiError('Cannot reach the English test server. Ask your teacher to start the backend.', 0);
  }
  if (!response.ok) {
    let message = `Request failed (${response.status}).`;
    try {
      const data = (await response.json()) as { detail?: { errors?: string[] } | string };
      if (data.detail && typeof data.detail === 'object' && Array.isArray(data.detail.errors)) {
        message = data.detail.errors.join(' ');
      } else if (typeof data.detail === 'string') {
        message = data.detail;
      }
    } catch {
      // Use the status message.
    }
    throw new TestApiError(message, response.status);
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

interface ApiSessionUser {
  id: string;
  role: 'teacher' | 'student';
  display_name: string;
  login: string;
}

function mapUser(raw: ApiSessionUser): SessionUser {
  return { id: raw.id, role: raw.role, displayName: raw.display_name, login: raw.login };
}

export async function getSession(): Promise<SessionUser> {
  const data = await api<{ user: ApiSessionUser; csrf_token: string }>('/api/auth/me');
  csrfToken = data.csrf_token;
  return mapUser(data.user);
}

export async function loginStudent(login: string, password: string): Promise<SessionUser> {
  const data = await api<{ user: ApiSessionUser; csrf_token: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ login, password }),
  });
  const user = mapUser(data.user);
  if (user.role !== 'student') throw new TestApiError('Use a student account to sign in here.', 403);
  csrfToken = data.csrf_token;
  return user;
}

export async function logoutUser(): Promise<void> {
  try {
    await api<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });
  } finally {
    csrfToken = '';
  }
}

export async function listStudentClasses(): Promise<PublishedClassInfo[]> {
  const data = await api<{
    classes: Array<{ id: string; name: string; grade: string; teacher_name?: string }>;
  }>('/api/english/student/classes');
  return data.classes.map((item) => ({
    id: item.id,
    name: item.name,
    grade: item.grade,
    teacherName: item.teacher_name,
  }));
}

export async function listPublishedTests(classId: string): Promise<PublishedTestInfo[]> {
  const params = new URLSearchParams({ class_id: classId });
  const data = await api<{
    tests: Array<{
      id: string;
      title: string;
      description: string;
      instructions: string;
      difficulty: string;
      topic_id: string;
      topic_title: string;
      category_id: string;
      class_name: string;
      question_count: number;
    }>;
  }>(`/api/english/student/tests?${params.toString()}`);
  return data.tests.map((test) => ({
    id: test.id,
    title: test.title,
    description: test.description,
    instructions: test.instructions,
    difficulty: test.difficulty,
    topicId: test.topic_id,
    topicTitle: test.topic_title,
    categoryId: test.category_id,
    className: test.class_name,
    questionCount: test.question_count,
  }));
}

export async function startPublishedTest(testId: string, classId: string): Promise<StartAttemptInfo> {
  const data = await api<{
    attempt_id: string;
    submitted: boolean;
    test?: {
      id: string;
      title: string;
      description: string;
      instructions: string;
      difficulty: string;
      topic_title: string;
      class_name: string;
    };
    questions?: StudentQuestionInfo[];
  }>(`/api/english/student/tests/${encodeURIComponent(testId)}/start`, {
    method: 'POST',
    body: JSON.stringify({ class_id: classId }),
  });
  return {
    attemptId: data.attempt_id,
    submitted: data.submitted,
    test: data.test
      ? {
          id: data.test.id,
          title: data.test.title,
          description: data.test.description,
          instructions: data.test.instructions,
          difficulty: data.test.difficulty,
          topicTitle: data.test.topic_title,
          className: data.test.class_name,
        }
      : undefined,
    questions: data.questions,
  };
}

interface ApiResult {
  attempt_id: string;
  test: { id: string; title: string; topic_title: string; difficulty: string };
  student: { id: string; display_name: string };
  class_name: string;
  score_percentage: number;
  correct_count: number;
  incorrect_count: number;
  unanswered_count: number;
  questions: Array<{
    question_id: string;
    type: TestQuestionType;
    text: string;
    choices: string[];
    selected_index: number | null;
    selected_answer: string | null;
    correct_index: number;
    correct_answer: string;
    correct: boolean;
    answered: boolean;
    explanation: string;
    reviewed: boolean;
  }>;
}

function mapResult(data: ApiResult): AttemptResultInfo {
  return {
    attemptId: data.attempt_id,
    test: { id: data.test.id, title: data.test.title, topicTitle: data.test.topic_title, difficulty: data.test.difficulty },
    student: { id: data.student.id, displayName: data.student.display_name },
    className: data.class_name,
    scorePercentage: data.score_percentage,
    correctCount: data.correct_count,
    incorrectCount: data.incorrect_count,
    unansweredCount: data.unanswered_count,
    questions: data.questions.map((question) => ({
      questionId: question.question_id,
      type: question.type,
      text: question.text,
      choices: question.choices,
      selectedIndex: question.selected_index,
      selectedAnswer: question.selected_answer,
      correctIndex: question.correct_index,
      correctAnswer: question.correct_answer,
      correct: question.correct,
      answered: question.answered,
      explanation: question.explanation,
      reviewed: question.reviewed,
    })),
  };
}

export async function submitPublishedAttempt(attemptId: string, answers: Record<string, number>): Promise<AttemptResultInfo> {
  const data = await api<ApiResult>(
    `/api/english/student/attempts/${encodeURIComponent(attemptId)}/submit`,
    { method: 'POST', body: JSON.stringify({ answers }) },
  );
  return mapResult(data);
}

export async function getAttemptResult(attemptId: string): Promise<AttemptResultInfo> {
  const data = await api<ApiResult>(
    `/api/english/student/attempts/${encodeURIComponent(attemptId)}/result`,
  );
  return mapResult(data);
}

export async function reviewPublishedMistake(attemptId: string, questionId: string, reviewed: boolean): Promise<AttemptResultInfo> {
  const data = await api<ApiResult>(
    `/api/english/student/attempts/${encodeURIComponent(attemptId)}/review`,
    { method: 'POST', body: JSON.stringify({ question_id: questionId, reviewed }) },
  );
  return mapResult(data);
}
