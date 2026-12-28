import type { EnglishDifficulty, QuestionType, TestStatus } from './types';

/** Raw snake_case shapes returned by the FastAPI backend. */
export interface ApiQuestion {
  id: string;
  type: QuestionType;
  text: string;
  choices: string[];
  answer: number;
  explanation: string;
  difficulty: EnglishDifficulty;
  topic_id: string | null;
}

export interface ApiEnglishTest {
  id: string;
  teacher_id: string;
  title: string;
  description: string;
  instructions: string;
  topic_id: string;
  topic_title: string | null;
  category_id: string | null;
  difficulty: EnglishDifficulty;
  class_id: string | null;
  class_name: string | null;
  status: TestStatus;
  created_at: string;
  updated_at: string;
  approved_at: string | null;
  published_at: string | null;
  questions: ApiQuestion[];
}

export interface ApiTestInput {
  title: string;
  description: string;
  instructions: string;
  topic_id: string;
  difficulty: EnglishDifficulty;
  class_id: string;
  questions: Array<{
    id: string;
    type: QuestionType;
    text: string;
    choices: string[];
    answer: number;
    explanation: string;
    difficulty: EnglishDifficulty;
    topic_id: string;
  }>;
}

export interface ApiExtract {
  kind: 'pdf' | 'docx' | 'image';
  pages: number | null;
  text: string;
  warnings: string[];
  file_name: string;
  size: number;
}
