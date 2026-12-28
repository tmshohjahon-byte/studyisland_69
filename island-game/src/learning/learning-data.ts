import type { Difficulty } from '@/core/types';
import { COMPUTER_SCIENCE_TOPICS } from './data/computer-science';
import { ENGLISH_TOPICS } from './data/english';
import { MATH_TOPICS } from './data/math';
import { PHYSICS_TOPICS } from './data/physics';
import type { LearningQuestion, LearningTopic, Lesson, Subject, SubjectId } from './types';

/** Built-in academic subjects. */
export const SUBJECTS: readonly Subject[] = [
  {
    id: 'math',
    title: 'Mathematics',
    description: 'Algebra, equations and geometry.',
    badge: 'M',
  },
  {
    id: 'physics',
    title: 'Physics',
    description: 'Motion, forces and energy.',
    badge: 'P',
  },
  {
    id: 'computer-science',
    title: 'Computer Science',
    description: 'Programming, Python and algorithms.',
    badge: 'C',
  },
  {
    id: 'english',
    title: 'English',
    description: 'Vocabulary, grammar and reading.',
    badge: 'E',
  },
];

/** All built-in topics, grouped by subject in subject order. */
export const LEARNING_TOPICS: readonly LearningTopic[] = [
  ...MATH_TOPICS,
  ...PHYSICS_TOPICS,
  ...COMPUTER_SCIENCE_TOPICS,
  ...ENGLISH_TOPICS,
];

export const SUBJECT_BY_ID: Readonly<Record<string, Subject>> = Object.fromEntries(
  SUBJECTS.map((subject) => [subject.id, subject]),
);

export const TOPIC_BY_ID: Readonly<Record<string, LearningTopic>> = Object.fromEntries(
  LEARNING_TOPICS.map((topic) => [topic.id, topic]),
);

const QUESTION_BY_ID: Readonly<Record<string, LearningQuestion>> = Object.fromEntries(
  LEARNING_TOPICS.flatMap((topic) => topic.quiz).map((question) => [question.id, question]),
);

const QUESTION_TOPIC: Readonly<Record<string, string>> = Object.fromEntries(
  LEARNING_TOPICS.flatMap((topic) => topic.quiz.map((question) => [question.id, topic.id])),
);

export function subjectsForDisplay(): readonly Subject[] {
  return SUBJECTS;
}

export function topicsForSubject(subjectId: SubjectId | string): LearningTopic[] {
  return LEARNING_TOPICS.filter((topic) => topic.subjectId === subjectId);
}

export function subjectTitle(subjectId: string): string {
  return SUBJECT_BY_ID[subjectId]?.title ?? 'Unknown subject';
}

export function topicTitle(topicId: string): string {
  return TOPIC_BY_ID[topicId]?.title ?? 'Unknown topic';
}

/** Looks up a quiz question only when it belongs to the given topic. */
export function findQuestion(topicId: string, questionId: string): LearningQuestion | null {
  if (QUESTION_TOPIC[questionId] !== topicId) return null;
  return QUESTION_BY_ID[questionId] ?? null;
}

export function topicHasQuestion(topicId: string, questionId: string): boolean {
  return QUESTION_TOPIC[questionId] === topicId;
}

const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard'];

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateLesson(lesson: unknown, where: string, errors: string[]): void {
  if (typeof lesson !== 'object' || lesson === null) {
    errors.push(`${where}: lesson is missing.`);
    return;
  }
  const raw = lesson as Partial<Lesson>;
  if (!isNonEmptyString(raw.title)) errors.push(`${where}: lesson title is missing.`);
  if (!isNonEmptyString(raw.explanation)) errors.push(`${where}: lesson explanation is missing.`);
  if (!Array.isArray(raw.objectives) || raw.objectives.length === 0 || !raw.objectives.every(isNonEmptyString)) {
    errors.push(`${where}: lesson needs at least one learning objective.`);
  }
  if (!Array.isArray(raw.sections) || raw.sections.length === 0) {
    errors.push(`${where}: lesson needs at least one content section.`);
  } else {
    raw.sections.forEach((section, index) => {
      if (!isNonEmptyString(section?.heading)) errors.push(`${where}: section ${index + 1} needs a heading.`);
      if (!Array.isArray(section?.paragraphs) || section.paragraphs.length === 0 || !section.paragraphs.every(isNonEmptyString)) {
        errors.push(`${where}: section ${index + 1} needs at least one paragraph.`);
      }
    });
  }
  if (!Array.isArray(raw.examples) || raw.examples.length === 0) {
    errors.push(`${where}: lesson needs at least one example.`);
  } else {
    raw.examples.forEach((example, index) => {
      if (!isNonEmptyString(example?.title) || !isNonEmptyString(example?.problem) || !isNonEmptyString(example?.solution)) {
        errors.push(`${where}: example ${index + 1} needs a title, problem and solution.`);
      }
    });
  }
  if (!Array.isArray(raw.keyConcepts) || raw.keyConcepts.length === 0 || !raw.keyConcepts.every(isNonEmptyString)) {
    errors.push(`${where}: lesson needs at least one key concept.`);
  }
}

function validateQuestion(question: unknown, topicId: string, seenIds: Set<string>, errors: string[]): void {
  const where = `Question ${topicId}`;
  if (typeof question !== 'object' || question === null) {
    errors.push(`${where}: question is missing.`);
    return;
  }
  const raw = question as Partial<LearningQuestion>;
  if (!isNonEmptyString(raw.id)) {
    errors.push(`${where}: question id is missing.`);
  } else if (seenIds.has(raw.id)) {
    errors.push(`${where}: duplicate question id "${raw.id}".`);
  } else {
    seenIds.add(raw.id);
  }
  if (raw.topicId !== topicId) errors.push(`${where}: question topicId must match "${topicId}".`);
  if (raw.type !== 'multiple-choice' && raw.type !== 'true-false') errors.push(`${where}: unsupported question type.`);
  if (!isNonEmptyString(raw.text)) errors.push(`${where}: question text is missing.`);
  if (!isNonEmptyString(raw.explanation)) errors.push(`${where}: explanation is missing.`);
  if (!DIFFICULTIES.includes(raw.difficulty as Difficulty)) errors.push(`${where}: difficulty is invalid.`);
  if (!Array.isArray(raw.choices) || !raw.choices.every(isNonEmptyString)) {
    errors.push(`${where}: choices must be non-empty text.`);
    return;
  }
  if (raw.type === 'true-false') {
    if (raw.choices.length !== 2 || raw.choices[0] !== 'True' || raw.choices[1] !== 'False') {
      errors.push(`${where}: true/false choices must be ["True", "False"].`);
    }
  } else if (raw.choices.length < 2 || raw.choices.length > 4) {
    errors.push(`${where}: multiple choice needs 2 to 4 options.`);
  }
  if (new Set(raw.choices).size !== raw.choices.length) errors.push(`${where}: choices must be different.`);
  if (
    typeof raw.answer !== 'number' ||
    !Number.isInteger(raw.answer) ||
    raw.answer < 0 ||
    raw.answer >= raw.choices.length
  ) {
    errors.push(`${where}: correct answer index is out of range.`);
  }
}

function validatePrerequisites(topics: readonly unknown[], errors: string[]): void {
  const validTopics = topics.filter((topic): topic is LearningTopic => {
    if (typeof topic !== 'object' || topic === null) return false;
    const id = (topic as { id?: unknown }).id;
    return typeof id === 'string' && id.trim().length > 0;
  });
  const byId = new Map(validTopics.map((topic) => [topic.id, topic]));
  for (const topic of validTopics) {
    if (topic.prerequisites === undefined) continue;
    if (!Array.isArray(topic.prerequisites)) {
      errors.push(`Topic "${topic.id}": prerequisites must be a list.`);
      continue;
    }
    for (const prerequisite of topic.prerequisites) {
      if (prerequisite === topic.id) errors.push(`Topic "${topic.id}": cannot require itself.`);
      else if (!byId.has(prerequisite)) errors.push(`Topic "${topic.id}": unknown prerequisite "${String(prerequisite)}".`);
    }
  }
  // Cycle check with depth-first search on the prerequisite graph.
  const state = new Map<string, 'visiting' | 'done'>();
  const visit = (id: string, trail: string[]): void => {
    if (state.get(id) === 'done') return;
    if (state.get(id) === 'visiting') {
      errors.push(`Topic prerequisites have a cycle: ${[...trail, id].join(' -> ')}.`);
      return;
    }
    state.set(id, 'visiting');
    const prerequisites = byId.get(id)?.prerequisites;
    if (Array.isArray(prerequisites)) {
      for (const prerequisite of prerequisites) {
        if (typeof prerequisite === 'string') visit(prerequisite, [...trail, id]);
      }
    }
    state.set(id, 'done');
  };
  for (const topic of validTopics) visit(topic.id, []);
}

/**
 * Validates a subject list and topic list. Returns an empty array when everything is valid.
 * Used by the unit tests and safe for any data, including data that is not built in.
 */
export function validateLearningData(subjects: readonly unknown[], topics: readonly unknown[]): string[] {
  const errors: string[] = [];
  const subjectIds = new Set<string>();
  if (!Array.isArray(subjects) || subjects.length === 0) errors.push('At least one subject is required.');
  for (const subject of subjects) {
    if (typeof subject !== 'object' || subject === null) {
      errors.push('Subject is not an object.');
      continue;
    }
    const raw = subject as Partial<Subject>;
    if (!isNonEmptyString(raw.id)) errors.push('Subject id is missing.');
    else if (subjectIds.has(raw.id)) errors.push(`Duplicate subject id "${raw.id}".`);
    else subjectIds.add(raw.id);
    if (!isNonEmptyString(raw.title)) errors.push(`Subject "${String(raw.id)}": title is missing.`);
    if (!isNonEmptyString(raw.description)) errors.push(`Subject "${String(raw.id)}": description is missing.`);
    if (!isNonEmptyString(raw.badge)) errors.push(`Subject "${String(raw.id)}": badge is missing.`);
  }

  const topicsList = Array.isArray(topics) ? (topics as LearningTopic[]) : [];
  if (topicsList.length === 0) errors.push('At least one topic is required.');
  const topicIds = new Set<string>();
  const questionIds = new Set<string>();
  for (const topic of topicsList) {
    if (typeof topic !== 'object' || topic === null) {
      errors.push('Topic is not an object.');
      continue;
    }
    const where = `Topic "${String(topic.id)}"`;
    if (!isNonEmptyString(topic.id)) errors.push(`${where}: id is missing.`);
    else if (topicIds.has(topic.id)) errors.push(`Duplicate topic id "${topic.id}".`);
    else topicIds.add(topic.id);
    if (!subjectIds.has(topic.subjectId)) errors.push(`${where}: unknown subject "${String(topic.subjectId)}".`);
    if (!isNonEmptyString(topic.title)) errors.push(`${where}: title is missing.`);
    if (!isNonEmptyString(topic.description)) errors.push(`${where}: description is missing.`);
    if (!DIFFICULTIES.includes(topic.difficulty)) errors.push(`${where}: difficulty is invalid.`);
    if (!Number.isInteger(topic.estimatedMinutes) || topic.estimatedMinutes <= 0) {
      errors.push(`${where}: estimated learning time must be a positive whole number.`);
    }
    validateLesson(topic.lesson, where, errors);
    if (!Array.isArray(topic.quiz) || topic.quiz.length === 0) {
      errors.push(`${where}: quiz needs at least one question.`);
    } else {
      for (const question of topic.quiz) validateQuestion(question, topic.id, questionIds, errors);
    }
  }
  validatePrerequisites(topicsList, errors);
  return errors;
}

/** True when the built-in data passed validation. */
export const LEARNING_DATA_VALID = validateLearningData(SUBJECTS, LEARNING_TOPICS).length === 0;
