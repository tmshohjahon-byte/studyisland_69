export type EnglishCategory = 'vocabulary' | 'grammar' | 'reading';
export type EnglishDifficulty = 'easy' | 'medium' | 'hard';
export type QuestionType = 'multiple-choice' | 'true-false' | 'fill-in-blank' | 'matching-words';
export type TestStatus = 'draft' | 'approved' | 'published';

export interface EnglishTopic {
  id: string;
  categoryId: EnglishCategory;
  title: string;
  description: string;
  difficulty: EnglishDifficulty;
}

export interface EnglishQuestion {
  id: string;
  type: QuestionType;
  text: string;
  choices: string[];
  answer: number;
  explanation: string;
  difficulty: EnglishDifficulty;
  topicId: string | null;
}

export interface EnglishQuestionInput {
  id?: string;
  type: QuestionType;
  text: string;
  choices: string[];
  answer: number;
  explanation: string;
  difficulty: EnglishDifficulty;
  topicId?: string | null;
}

export interface TeacherClass {
  id: string;
  name: string;
  grade: string;
}

export interface EnglishTest {
  id: string;
  title: string;
  description: string;
  instructions: string;
  topicId: string;
  topicTitle: string;
  categoryId: string;
  difficulty: EnglishDifficulty;
  classId: string | null;
  className: string | null;
  status: TestStatus;
  createdAt: string;
  updatedAt: string;
  approvedAt: string | null;
  publishedAt: string | null;
  questions: EnglishQuestion[];
}

export interface EnglishTestInput {
  title: string;
  description: string;
  instructions: string;
  topicId: string;
  difficulty: EnglishDifficulty;
  classId: string;
  questions: EnglishQuestionInput[];
}

export interface ExtractResult {
  kind: 'pdf' | 'docx' | 'image';
  pages: number | null;
  text: string;
  warnings: string[];
  fileName: string;
  size: number;
}

export interface PublishedTest {
  id: string;
  title: string;
  description: string;
  instructions: string;
  difficulty: EnglishDifficulty;
  topicId: string;
  topicTitle: string;
  categoryId: string;
  classId: string;
  className: string;
  questionCount: number;
  attempt: { attemptId: string; status: 'in-progress' | 'submitted'; scorePercentage: number | null } | null;
}

export interface PublishedClass {
  id: string;
  name: string;
  grade: string;
}

export interface StudentQuestion {
  id: string;
  type: QuestionType;
  text: string;
  choices: string[];
  difficulty: EnglishDifficulty;
}

export interface AttemptResultQuestion {
  questionId: string;
  type: QuestionType;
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

export interface AttemptResult {
  attemptId: string;
  status: 'submitted';
  test: {
    id: string;
    title: string;
    description: string;
    topicId: string;
    topicTitle: string;
    categoryId: string;
    difficulty: EnglishDifficulty;
  };
  student: { id: string; displayName: string };
  className: string;
  scorePercentage: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  submittedAt: string | null;
  questions: AttemptResultQuestion[];
}

export interface StartAttemptResult {
  attemptId: string;
  submitted: boolean;
  student?: { id: string; displayName: string };
  test?: {
    id: string;
    title: string;
    description: string;
    instructions: string;
    difficulty: EnglishDifficulty;
    topicId: string;
    topicTitle: string;
    categoryId: string;
    className: string;
  };
  questions?: StudentQuestion[];
}
