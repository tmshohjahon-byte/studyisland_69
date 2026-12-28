import {
  DIFFICULTIES,
  TOPIC_OPTIONS,
  isReady,
  validateQuestion,
  type Difficulty,
  type Question,
  type QuestionBank,
  type QuestionType,
} from './schema';

/** Form values of the question editor. Empty id means "make a new id". */
export interface QuestionInput {
  id?: string;
  topic: string;
  type: QuestionType;
  difficulty: Difficulty;
  text: string;
  choices: string[];
  answer: number;
  why: string;
  source?: string;
}

export type ActionResult =
  | { ok: true; bank: QuestionBank; question: Question }
  | { ok: false; errors: string[]; bank: QuestionBank };

function withQuestions(bank: QuestionBank, questions: Question[]): QuestionBank {
  return { ...bank, updatedAt: new Date().toISOString().slice(0, 10), questions };
}

/** Next free id for a topic: math-01, math-02, ... math-13. */
export function nextQuestionId(bank: QuestionBank, topic: string): string {
  const prefix = `${topic}-`;
  let max = 0;
  for (const question of bank.questions) {
    if (!question.id.startsWith(prefix)) continue;
    const suffix = question.id.slice(prefix.length);
    if (/^\d+$/.test(suffix)) max = Math.max(max, Number(suffix));
  }
  return `${topic}-${String(max + 1).padStart(2, '0')}`;
}

/** Adds a question after validation. New questions get an id from their topic when none is given. */
export function addQuestion(bank: QuestionBank, input: QuestionInput): ActionResult {
  const topic = input.topic.trim().toLowerCase();
  const id = (input.id ?? '').trim().toLowerCase() || nextQuestionId(bank, topic || 'question');
  const result = validateQuestion({ ...input, id });
  if (!result.question) return { ok: false, errors: result.errors, bank };
  if (bank.questions.some((question) => question.id === result.question!.id)) {
    return { ok: false, errors: [`Id "${result.question.id}" is already used.`], bank };
  }
  const question = result.question;
  return { ok: true, question, bank: withQuestions(bank, [...bank.questions, question]) };
}

/** Replaces one question after validation. The id may stay the same. */
export function updateQuestion(bank: QuestionBank, originalId: string, input: QuestionInput): ActionResult {
  if (!bank.questions.some((question) => question.id === originalId)) {
    return { ok: false, errors: ['This question is no longer in the bank.'], bank };
  }
  const id = (input.id ?? originalId).trim().toLowerCase() || originalId;
  const result = validateQuestion({ ...input, id });
  if (!result.question) return { ok: false, errors: result.errors, bank };
  if (id !== originalId && bank.questions.some((question) => question.id === id)) {
    return { ok: false, errors: [`Id "${id}" is already used.`], bank };
  }
  const question = result.question;
  return {
    ok: true,
    question,
    bank: withQuestions(
      bank,
      bank.questions.map((item) => (item.id === originalId ? question : item)),
    ),
  };
}

/** Deletes one question. Returns the same bank when the id is not found. */
export function deleteQuestion(bank: QuestionBank, id: string): QuestionBank {
  if (!bank.questions.some((question) => question.id === id)) return bank;
  return withQuestions(
    bank,
    bank.questions.filter((question) => question.id !== id),
  );
}

export interface BankStats {
  total: number;
  ready: number;
  needsWork: number;
  byTopic: Array<{ id: string; name: string; count: number }>;
  byDifficulty: Record<Difficulty, number>;
  otherTopics: Array<{ id: string; count: number }>;
}

/** Counts for the dashboard: totals, per topic and per difficulty. */
export function bankStats(bank: QuestionBank): BankStats {
  const byDifficulty: Record<Difficulty, number> = { easy: 0, medium: 0, hard: 0 };
  const known = new Set<string>(TOPIC_OPTIONS.map((topic) => topic.id));
  const counts = new Map<string, number>();
  const extra = new Map<string, number>();
  let ready = 0;
  for (const question of bank.questions) {
    if (DIFFICULTIES.includes(question.difficulty)) byDifficulty[question.difficulty] += 1;
    if (isReady(question)) ready += 1;
    if (known.has(question.topic)) counts.set(question.topic, (counts.get(question.topic) ?? 0) + 1);
    else extra.set(question.topic, (extra.get(question.topic) ?? 0) + 1);
  }
  return {
    total: bank.questions.length,
    ready,
    needsWork: bank.questions.length - ready,
    byTopic: TOPIC_OPTIONS.map((topic) => ({ id: topic.id, name: topic.name, count: counts.get(topic.id) ?? 0 })),
    byDifficulty,
    otherTopics: [...extra.entries()].map(([id, count]) => ({ id, count })),
  };
}
