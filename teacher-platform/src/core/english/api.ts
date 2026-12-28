import { ApiError, apiRequest } from '@/core/api/client';
import type { SchoolClass } from '@/core/classes/schoolClass';
import type { ApiEnglishTest, ApiExtract, ApiQuestion, ApiTestInput } from './apiTypes';
import type {
  EnglishQuestion,
  EnglishQuestionInput,
  EnglishTest,
  EnglishTestInput,
  ExtractResult,
  TeacherClass,
} from './types';

/** Fetch client for the English FastAPI backend. All grading, auth and lifecycle checks are on the server. */

export type { ApiError };

function mapQuestion(raw: ApiQuestion): EnglishQuestion {
  return {
    id: raw.id,
    type: raw.type,
    text: raw.text,
    choices: raw.choices,
    answer: raw.answer,
    explanation: raw.explanation,
    difficulty: raw.difficulty,
    topicId: raw.topic_id,
  };
}

function mapTest(raw: ApiEnglishTest): EnglishTest {
  return {
    id: raw.id,
    title: raw.title,
    description: raw.description,
    instructions: raw.instructions,
    topicId: raw.topic_id,
    topicTitle: raw.topic_title ?? raw.topic_id,
    categoryId: raw.category_id ?? '',
    difficulty: raw.difficulty,
    classId: raw.class_id,
    className: raw.class_name,
    status: raw.status,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
    approvedAt: raw.approved_at,
    publishedAt: raw.published_at,
    questions: raw.questions.map(mapQuestion),
  };
}

function toApiInput(input: EnglishTestInput): ApiTestInput {
  return {
    title: input.title,
    description: input.description,
    instructions: input.instructions,
    topic_id: input.topicId,
    difficulty: input.difficulty,
    class_id: input.classId,
    questions: input.questions.map((question: EnglishQuestionInput) => ({
      id: question.id ?? '',
      type: question.type,
      text: question.text,
      choices: question.choices,
      answer: question.answer,
      explanation: question.explanation,
      difficulty: question.difficulty,
      topic_id: question.topicId ?? input.topicId,
    })),
  };
}

export async function syncTeacherClasses(classes: readonly SchoolClass[]): Promise<TeacherClass[]> {
  const seen = new Set<string>();
  const list: Array<{ name: string; grade: string }> = [];
  for (const item of classes) {
    const name = item.name.trim();
    if (!name || seen.has(name.toLowerCase())) continue;
    seen.add(name.toLowerCase());
    list.push({ name, grade: item.grade ?? '' });
  }
  const data = await apiRequest<{ classes: TeacherClass[] }>('/api/english/teacher/classes/sync', {
    method: 'POST',
    body: JSON.stringify({ classes: list }),
  });
  return data.classes;
}

export async function listTeacherTests(): Promise<{ tests: EnglishTest[]; classes: TeacherClass[] }> {
  const data = await apiRequest<{ tests: ApiEnglishTest[]; classes: TeacherClass[] }>('/api/english/teacher/tests');
  return { tests: data.tests.map(mapTest), classes: data.classes };
}

export async function createTeacherTest(input: EnglishTestInput): Promise<EnglishTest> {
  const data = await apiRequest<ApiEnglishTest>('/api/english/teacher/tests', {
    method: 'POST',
    body: JSON.stringify(toApiInput(input)),
  });
  return mapTest(data);
}

export async function updateTeacherTest(id: string, input: EnglishTestInput): Promise<EnglishTest> {
  const data = await apiRequest<ApiEnglishTest>(`/api/english/teacher/tests/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(toApiInput(input)),
  });
  return mapTest(data);
}

export async function deleteTeacherTest(id: string): Promise<void> {
  await apiRequest<void>(`/api/english/teacher/tests/${encodeURIComponent(id)}`, { method: 'DELETE' });
}

export async function approveTeacherTest(id: string): Promise<EnglishTest> {
  const data = await apiRequest<ApiEnglishTest>(`/api/english/teacher/tests/${encodeURIComponent(id)}/approve`, { method: 'POST' });
  return mapTest(data);
}

export async function publishTeacherTest(id: string): Promise<EnglishTest> {
  const data = await apiRequest<ApiEnglishTest>(`/api/english/teacher/tests/${encodeURIComponent(id)}/publish`, { method: 'POST' });
  return mapTest(data);
}

export async function unpublishTeacherTest(id: string): Promise<EnglishTest> {
  const data = await apiRequest<ApiEnglishTest>(`/api/english/teacher/tests/${encodeURIComponent(id)}/unpublish`, { method: 'POST' });
  return mapTest(data);
}

export async function extractUpload(file: File): Promise<ExtractResult> {
  const form = new FormData();
  form.append('file', file);
  const data = await apiRequest<ApiExtract>('/api/english/extract', { method: 'POST', body: form });
  return {
    kind: data.kind,
    pages: data.pages,
    text: data.text,
    warnings: data.warnings,
    fileName: data.file_name,
    size: data.size,
  };
}

export interface BackendStudent {
  id: string;
  classId: string;
  className: string;
  displayName: string;
  username: string | null;
  createdAt: string;
}

interface ApiStudent {
  id: string;
  class_id: string;
  class_name: string | null;
  display_name: string;
  username: string | null;
  created_at: string;
}

function mapStudent(raw: ApiStudent): BackendStudent {
  return {
    id: raw.id,
    classId: raw.class_id,
    className: raw.class_name ?? '',
    displayName: raw.display_name,
    username: raw.username,
    createdAt: raw.created_at,
  };
}

export async function listStudents(classId: string): Promise<BackendStudent[]> {
  const params = new URLSearchParams({ class_id: classId });
  const data = await apiRequest<{ students: ApiStudent[] }>(`/api/english/teacher/students?${params.toString()}`);
  return data.students.map(mapStudent);
}

export async function createStudent(input: {
  classId: string;
  displayName: string;
  username: string;
  password: string;
}): Promise<BackendStudent> {
  const data = await apiRequest<ApiStudent>('/api/english/teacher/students', {
    method: 'POST',
    body: JSON.stringify({
      class_id: input.classId,
      display_name: input.displayName,
      username: input.username,
      password: input.password,
    }),
  });
  return mapStudent(data);
}

export async function deleteStudent(id: string): Promise<void> {
  await apiRequest<void>(`/api/english/teacher/students/${encodeURIComponent(id)}`, { method: 'DELETE' });
}

export interface TeacherAttemptSummary {
  id: string;
  testId: string;
  testTitle: string;
  studentId: string;
  studentName: string;
  classId: string;
  className: string;
  status: 'in-progress' | 'submitted';
  scorePercentage: number | null;
  correctCount: number | null;
  incorrectCount: number | null;
  unansweredCount: number | null;
  submittedAt: string | null;
}

export interface TeacherAttemptDetail {
  attemptId: string;
  testTitle: string;
  studentName: string;
  className: string;
  scorePercentage: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  submittedAt: string | null;
  questions: Array<{
    questionId: string;
    text: string;
    choices: string[];
    selectedAnswer: string | null;
    correctAnswer: string;
    correct: boolean;
    answered: boolean;
    explanation: string;
    reviewed: boolean;
  }>;
}

interface ApiAttemptSummary {
  id: string;
  test_id: string;
  test_title: string;
  student_id: string;
  student_name: string;
  class_id: string;
  class_name: string;
  status: 'in-progress' | 'submitted';
  score_percentage: number | null;
  correct_count: number | null;
  incorrect_count: number | null;
  unanswered_count: number | null;
  submitted_at: string | null;
}

export async function listTeacherAttempts(classId: string): Promise<TeacherAttemptSummary[]> {
  const params = new URLSearchParams({ class_id: classId });
  const data = await apiRequest<{ attempts: ApiAttemptSummary[] }>(`/api/english/teacher/attempts?${params.toString()}`);
  return data.attempts.map((item) => ({
    id: item.id,
    testId: item.test_id,
    testTitle: item.test_title,
    studentId: item.student_id,
    studentName: item.student_name,
    classId: item.class_id,
    className: item.class_name,
    status: item.status,
    scorePercentage: item.score_percentage,
    correctCount: item.correct_count,
    incorrectCount: item.incorrect_count,
    unansweredCount: item.unanswered_count,
    submittedAt: item.submitted_at,
  }));
}

export async function getTeacherAttempt(attemptId: string): Promise<TeacherAttemptDetail> {
  const data = await apiRequest<{
    attempt_id: string;
    test: { title: string };
    student: { display_name: string };
    class_name: string;
    score_percentage: number;
    correct_count: number;
    incorrect_count: number;
    unanswered_count: number;
    submitted_at: string | null;
    questions: Array<{
      question_id: string;
      text: string;
      choices: string[];
      selected_answer: string | null;
      correct_answer: string;
      correct: boolean;
      answered: boolean;
      explanation: string;
      reviewed: boolean;
    }>;
  }>(`/api/english/teacher/attempts/${encodeURIComponent(attemptId)}`);
  return {
    attemptId: data.attempt_id,
    testTitle: data.test.title,
    studentName: data.student.display_name,
    className: data.class_name,
    scorePercentage: data.score_percentage,
    correctCount: data.correct_count,
    incorrectCount: data.incorrect_count,
    unansweredCount: data.unanswered_count,
    submittedAt: data.submitted_at,
    questions: data.questions.map((question) => ({
      questionId: question.question_id,
      text: question.text,
      choices: question.choices,
      selectedAnswer: question.selected_answer,
      correctAnswer: question.correct_answer,
      correct: question.correct,
      answered: question.answered,
      explanation: question.explanation,
      reviewed: question.reviewed,
    })),
  };
}
