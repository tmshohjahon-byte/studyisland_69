import { describe, expect, it, vi } from 'vitest';
import { LEARNING_SAVE_KEY, QUEST_SAVE_KEY, SAVE_KEY } from '@/core/balance';
import type { StorageLike } from '@/core/storage';
import {
  LEARNING_DATA_VALID,
  LEARNING_TOPICS,
  SUBJECTS,
  SUBJECT_BY_ID,
  TOPIC_BY_ID,
  findQuestion,
  topicsForSubject,
  validateLearningData,
} from '@/learning/learning-data';
import { LearningService } from '@/learning/learning-service';
import {
  createEmptyLearningProgress,
  loadLearningProgress,
  parseLearningProgress,
  resetLearningProgress,
  sanitizeLearningProgress,
  saveLearningProgress,
  serializeLearningProgress,
} from '@/learning/learning-store';
import { MASTERY_THRESHOLD, isTopicCompleted, masteryLevel, summarizeLearning } from '@/learning/mastery-service';
import {
  addMistake,
  countUnreviewed,
  createMistakeRecord,
  mistakeIdFor,
  retryMistake,
  setMistakeReviewed,
} from '@/learning/mistake-review-service';
import {
  advanceQuiz,
  answerQuestion,
  buildQuizResult,
  checkAnswer,
  createQuizSession,
  currentFeedback,
  retryQuiz,
  scoreQuiz,
} from '@/learning/quiz-engine';
import type { LearningQuestion, LearningTopic, MistakeRecord, TopicProgress } from '@/learning/types';

class MemoryStorage implements StorageLike {
  readonly data = new Map<string, string>();
  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
}

function topicOf(id: string): LearningTopic {
  return TOPIC_BY_ID[id]!;
}

function wrongChoice(question: LearningQuestion): number {
  return (question.answer + 1) % question.choices.length;
}

function progress(partial: Partial<TopicProgress> = {}): TopicProgress {
  return {
    lessonStarted: false,
    lessonCompleted: false,
    quizAttempts: 0,
    bestScore: null,
    latestScore: null,
    correctAnswers: 0,
    incorrectAnswers: 0,
    lastAttemptAt: null,
    ...partial,
  };
}

const NOW = '2026-01-02T10:00:00.000Z';

function wrongRecord(question: LearningQuestion, attemptId = 'attempt-1'): MistakeRecord {
  const feedback = {
    question,
    index: 0,
    total: 5,
    selectedIndex: wrongChoice(question),
    correctIndex: question.answer,
    correct: false,
    selectedAnswer: question.choices[wrongChoice(question)]!,
    correctAnswer: question.choices[question.answer]!,
    explanation: question.explanation,
    isLast: false,
  };
  return createMistakeRecord(feedback, attemptId, NOW)!;
}

describe('learning data and validation', () => {
  it('provides three English categories with the 16 English topics', () => {
    expect(LEARNING_DATA_VALID).toBe(true);
    expect(validateLearningData(SUBJECTS, LEARNING_TOPICS)).toEqual([]);
    expect(SUBJECTS.map((subject) => subject.id)).toEqual(['vocabulary', 'grammar', 'reading']);
    for (const subject of SUBJECTS) {
      const topics = topicsForSubject(subject.id);
      expect(topics.length, subject.id).toBeGreaterThanOrEqual(4);
      expect(topics.every((topic) => topic.subjectId === subject.id)).toBe(true);
    }
    expect(LEARNING_TOPICS).toHaveLength(16);
    expect(LEARNING_TOPICS.map((topic) => topic.id)).toEqual([
      'vocab-everyday', 'vocab-school', 'vocab-technology', 'vocab-academic',
      'grammar-present-simple', 'grammar-present-continuous', 'grammar-past-simple', 'grammar-future-simple',
      'grammar-articles', 'grammar-prepositions', 'grammar-modal-verbs', 'grammar-comparatives-superlatives',
      'reading-daily-life', 'reading-school-life', 'reading-science-technology', 'reading-short-stories',
    ]);
    expect(SUBJECTS.some((subject) => ['math', 'physics', 'computer-science', 'english'].includes(subject.id))).toBe(false);
  });

  it('has unique topic and question ids, full lessons and complete quizzes', () => {
    const topicIds = new Set(LEARNING_TOPICS.map((topic) => topic.id));
    const questionIds = new Set<string>();
    let trueFalse = 0;
    let multipleChoice = 0;
    for (const topic of LEARNING_TOPICS) {
      expect(topicIds.has(topic.id)).toBe(true);
      expect(topic.description.length).toBeGreaterThan(10);
      expect(topic.estimatedMinutes).toBeGreaterThan(0);
      expect(topic.lesson.title.length).toBeGreaterThan(0);
      expect(topic.lesson.explanation.length).toBeGreaterThan(20);
      expect(topic.lesson.objectives.length).toBeGreaterThanOrEqual(1);
      expect(topic.lesson.sections.length).toBeGreaterThanOrEqual(1);
      expect(topic.lesson.examples.length).toBeGreaterThanOrEqual(1);
      expect(topic.lesson.keyConcepts.length).toBeGreaterThanOrEqual(1);
      expect(topic.quiz.length).toBeGreaterThanOrEqual(1);
      for (const question of topic.quiz) {
        expect(questionIds.has(question.id), question.id).toBe(false);
        questionIds.add(question.id);
        expect(question.topicId).toBe(topic.id);
        expect(question.choices.length).toBeGreaterThanOrEqual(2);
        expect(question.answer).toBeGreaterThanOrEqual(0);
        expect(question.answer).toBeLessThan(question.choices.length);
        expect(findQuestion(topic.id, question.id)).toEqual(question);
        expect(findQuestion('other-topic', question.id)).toBeNull();
        if (question.type === 'true-false') {
          trueFalse += 1;
          expect(question.choices).toEqual(['True', 'False']);
        } else {
          multipleChoice += 1;
        }
      }
    }
    expect(questionIds.size).toBe(80);
    for (const topic of LEARNING_TOPICS) expect(topic.quiz).toHaveLength(5);
    expect(trueFalse).toBeGreaterThan(0);
    expect(multipleChoice).toBeGreaterThan(0);
    for (const topic of LEARNING_TOPICS) {
      for (const prerequisite of topic.prerequisites ?? []) {
        expect(topicIds.has(prerequisite), `${topic.id} -> ${prerequisite}`).toBe(true);
        expect(prerequisite).not.toBe(topic.id);
      }
    }
    expect(SUBJECT_BY_ID['grammar']!.title).toBe('Grammar');
    expect(SUBJECT_BY_ID['reading']!.title).toBe('Reading');
  });

  it('reports broken subjects, topics and questions', () => {
    expect(validateLearningData([], []).length).toBeGreaterThanOrEqual(2);
    expect(validateLearningData([null], [null]).length).toBeGreaterThanOrEqual(2);

    const base = topicOf('vocab-everyday');
    const brokenQuestion = {
      ...base.quiz[0]!,
      id: 'broken-question',
      topicId: 'other-topic',
      type: 'essay',
      text: '',
      explanation: '',
      difficulty: 'extreme',
      choices: ['Same', 'Same'],
      answer: 9,
    };
    const brokenTopic = { ...base, id: 'broken-topic', title: '', estimatedMinutes: 0, quiz: [brokenQuestion] };
    const errors = validateLearningData(SUBJECTS, [brokenTopic]);
    expect(errors.some((error) => error.includes('question topicId must match'))).toBe(true);
    expect(errors.some((error) => error.includes('unsupported question type'))).toBe(true);
    expect(errors.some((error) => error.includes('choices must be different'))).toBe(true);
    expect(errors.some((error) => error.includes('correct answer index is out of range'))).toBe(true);
    expect(errors.some((error) => error.includes('estimated learning time'))).toBe(true);

    const duplicate = validateLearningData(SUBJECTS, [base, { ...base }]);
    expect(duplicate).toContain('Duplicate topic id "vocab-everyday".');

    const cycleA = { ...base, id: 'a', prerequisites: ['b'], quiz: [] };
    const cycleB = { ...base, id: 'b', prerequisites: ['a'], quiz: [] };
    expect(validateLearningData(SUBJECTS, [cycleA, cycleB]).some((error) => error.includes('cycle'))).toBe(true);
    expect(validateLearningData(SUBJECTS, [{ ...base, prerequisites: ['missing-topic'] }])[0]).toMatch(/unknown prerequisite/);
    expect(validateLearningData(SUBJECTS, [{ ...base, quiz: [] }])[0]).toMatch(/quiz needs at least one question/);
  });
});

describe('quiz engine', () => {
  it('checks answers only for valid choice indexes', () => {
    const question = topicOf('vocab-everyday').quiz[0]!;
    expect(checkAnswer(question, question.answer)).toBe(true);
    for (const bad of [-1, question.choices.length, 1.5, Number.NaN, 99]) {
      expect(checkAnswer(question, bad)).toBe(false);
    }
    const wrong = wrongChoice(question);
    expect(checkAnswer(question, wrong)).toBe(false);
  });

  it('creates independent sessions and checks true/false questions too', () => {
    const topic = topicOf('grammar-present-simple');
    const trueFalseQuestion = topic.quiz.find((question) => question.type === 'true-false');
    expect(trueFalseQuestion).toBeDefined();
    expect(checkAnswer(trueFalseQuestion!, trueFalseQuestion!.answer)).toBe(true);

    const a = createQuizSession(topic, { now: new Date(NOW), attemptId: 'attempt-a' });
    const b = retryQuiz(topic, { now: new Date(NOW), attemptId: 'attempt-b' });
    expect(a.attemptId).toBe('attempt-a');
    expect(b.attemptId).toBe('attempt-b');
    expect(a.attemptId).not.toBe(b.attemptId);
    expect(a.questions).toHaveLength(topic.quiz.length);
    expect(a.questions).not.toBe(topic.quiz);
    a.questions[0]!.choices.push('mutated');
    expect(topic.quiz[0]!.choices).not.toContain('mutated');
    expect(b.answers).toEqual([]);
    expect(b.index).toBe(0);
    expect(b.completedAt).toBeNull();
  });

  it('validates answers, gives feedback and rejects duplicate or invalid answers', () => {
    const topic = topicOf('vocab-everyday');
    const session = createQuizSession(topic, { now: new Date(NOW), attemptId: 'attempt-1' });
    expect(currentFeedback(session)).toBeNull();
    const question = session.questions[0]!;
    expect(answerQuestion(session, -1)).toBeNull();
    expect(answerQuestion(session, question.choices.length)).toBeNull();
    expect(answerQuestion(session, 1.2)).toBeNull();
    expect(session.answered).toBe(false);
    expect(session.answers).toEqual([]);

    const wrong = wrongChoice(question);
    const answered = answerQuestion(session, wrong)!;
    expect(answered).not.toBeNull();
    expect(answered.session.answered).toBe(true);
    expect(answered.session.answers).toEqual([{ questionId: question.id, selectedIndex: wrong, correct: false }]);
    expect(answered.feedback).toMatchObject({
      index: 0,
      total: topic.quiz.length,
      selectedIndex: wrong,
      correctIndex: question.answer,
      correct: false,
      selectedAnswer: question.choices[wrong],
      correctAnswer: question.choices[question.answer],
      explanation: question.explanation,
      isLast: false,
    });
    expect(currentFeedback(answered.session)).toEqual(answered.feedback);
    // Original session is not changed.
    expect(session.answered).toBe(false);
    // Accidentally answering the same question again must not add a second answer.
    expect(answerQuestion(answered.session, question.answer)).toBeNull();
    expect(answered.session.answers).toHaveLength(1);
  });

  it('moves one question at a time, scores the attempt and completes exactly once', () => {
    const topic = topicOf('vocab-everyday');
    let session = createQuizSession(topic, { now: new Date(NOW), attemptId: 'attempt-1' });
    expect(advanceQuiz(session)).toBeNull();

    const plannedCorrect = topic.quiz.map((_, index) => index < 4); // 4 of 5 = 80%
    for (let i = 0; i < topic.quiz.length; i += 1) {
      const question = session.questions[session.index]!;
      const choice = plannedCorrect[i] ? question.answer : wrongChoice(question);
      const answered = answerQuestion(session, choice)!;
      expect(answered.feedback.isLast).toBe(i === topic.quiz.length - 1);
      const advanced = advanceQuiz(answered.session, new Date(NOW))!;
      expect(advanced.done).toBe(i === topic.quiz.length - 1);
      session = advanced.session;
      if (i < topic.quiz.length - 1) {
        expect(session.index).toBe(i + 1);
        expect(session.answered).toBe(false);
        expect(session.selectedIndex).toBeNull();
        expect(buildQuizResult(session)).toBeNull();
        expect(advanceQuiz(session)).toBeNull();
      }
    }
    expect(session.completedAt).toBe(NOW);
    expect(advanceQuiz(session)).toBeNull();
    expect(answerQuestion(session, 0)).toBeNull();

    expect(scoreQuiz(session)).toEqual({ total: 5, correct: 4, incorrect: 1, scorePercent: 80 });
    const result = buildQuizResult(session)!;
    expect(result).toMatchObject({
      topicId: topic.id,
      attemptId: 'attempt-1',
      total: 5,
      correct: 4,
      incorrect: 1,
      scorePercent: 80,
      completedAt: NOW,
    });
    expect(result.answers).toHaveLength(5);
    expect(result.answers.filter((answer) => answer.correct)).toHaveLength(4);
  });

  it('computes rounded scores for other class sizes', () => {
    const topic = topicOf('vocab-everyday');
    const session = createQuizSession(topic, { now: new Date(NOW), attemptId: 'score' });
    session.questions = session.questions.slice(0, 3).map((question, index) => ({ ...question, answer: 0, choices: ['A', 'B'], id: `${question.id}-${index}` }));
    session.answers = [
      { questionId: session.questions[0]!.id, selectedIndex: 0, correct: true },
      { questionId: session.questions[1]!.id, selectedIndex: 1, correct: false },
      { questionId: session.questions[2]!.id, selectedIndex: 1, correct: false },
    ];
    expect(scoreQuiz(session)).toEqual({ total: 3, correct: 1, incorrect: 2, scorePercent: 33 });
  });
});

describe('mastery and progress rules', () => {
  it('uses the four mastery levels and the 80% threshold', () => {
    expect(MASTERY_THRESHOLD).toBe(80);
    expect(masteryLevel(undefined)).toBe('not-started');
    expect(masteryLevel(progress())).toBe('not-started');
    expect(masteryLevel(progress({ lessonStarted: true }))).toBe('learning');
    expect(masteryLevel(progress({ lessonStarted: true, lessonCompleted: true }))).toBe('learning');
    expect(masteryLevel(progress({ lessonStarted: true, lessonCompleted: true, quizAttempts: 1, bestScore: 79, latestScore: 79 }))).toBe('practicing');
    expect(masteryLevel(progress({ lessonStarted: true, lessonCompleted: true, quizAttempts: 1, bestScore: 80, latestScore: 80 }))).toBe('mastered');
    expect(masteryLevel(progress({ quizAttempts: 2, bestScore: 100, latestScore: 40 }))).toBe('mastered');
  });

  it('marks a topic completed only after the lesson and at least one quiz attempt', () => {
    expect(isTopicCompleted(undefined)).toBe(false);
    expect(isTopicCompleted(progress({ lessonStarted: true }))).toBe(false);
    expect(isTopicCompleted(progress({ lessonCompleted: true }))).toBe(false);
    expect(isTopicCompleted(progress({ lessonCompleted: true, quizAttempts: 1 }))).toBe(true);
    expect(isTopicCompleted(progress({ quizAttempts: 1 }))).toBe(false);
  });

  it('summarizes topics started, completed, mastered, lessons, attempts and answers', () => {
    const state = {
      version: 1,
      topics: {
        'vocab-everyday': progress({ lessonStarted: true }),
        'vocab-school': progress({ lessonStarted: true, lessonCompleted: true, quizAttempts: 1, bestScore: 60, latestScore: 60, correctAnswers: 3, incorrectAnswers: 2, lastAttemptAt: '2026-01-01T10:00:00.000Z' }),
        'grammar-present-simple': progress({ lessonStarted: true, lessonCompleted: true, quizAttempts: 2, bestScore: 100, latestScore: 80, correctAnswers: 9, incorrectAnswers: 1, lastAttemptAt: '2026-01-02T10:00:00.000Z' }),
      },
      mistakes: [wrongRecord(topicOf('vocab-everyday').quiz[0]!), { ...wrongRecord(topicOf('vocab-everyday').quiz[1]!, 'a2'), reviewed: true }],
    };
    const summary = summarizeLearning(state, LEARNING_TOPICS);
    expect(summary).toMatchObject({
      totalTopics: 16,
      topicsStarted: 3,
      topicsCompleted: 2,
      topicsMastered: 1,
      lessonsCompleted: 2,
      quizAttempts: 3,
      correctAnswers: 12,
      incorrectAnswers: 3,
      bestScore: 100,
      latestScore: 80,
      totalMistakes: 2,
      unreviewedMistakes: 1,
    });
    expect(summarizeLearning(createEmptyLearningProgress(), LEARNING_TOPICS)).toMatchObject({
      topicsStarted: 0,
      topicsCompleted: 0,
      topicsMastered: 0,
      bestScore: null,
      latestScore: null,
    });
  });
});

describe('mistake review rules', () => {
  it('creates a mistake record only for a wrong answer with full details', () => {
    const question = topicOf('grammar-articles').quiz[0]!;
    const record = wrongRecord(question, 'attempt-9');
    expect(record).toEqual({
      id: mistakeIdFor('attempt-9', question.id),
      questionId: question.id,
      topicId: question.topicId,
      attemptId: 'attempt-9',
      selectedAnswer: question.choices[wrongChoice(question)],
      correctAnswer: question.choices[question.answer],
      explanation: question.explanation,
      timestamp: NOW,
      reviewed: false,
    });
    const correctFeedback = {
      question,
      index: 0,
      total: 5,
      selectedIndex: question.answer,
      correctIndex: question.answer,
      correct: true,
      selectedAnswer: question.choices[question.answer]!,
      correctAnswer: question.choices[question.answer]!,
      explanation: question.explanation,
      isLast: false,
    };
    expect(createMistakeRecord(correctFeedback, 'attempt-9', NOW)).toBeNull();
  });

  it('deduplicates the same question in the same attempt', () => {
    const questions = topicOf('vocab-technology').quiz;
    const first = wrongRecord(questions[0]!, 'attempt-1');
    const second = wrongRecord(questions[1]!, 'attempt-1');
    const addFirst = addMistake([], first);
    expect(addFirst.added).toBe(true);
    expect(addFirst.mistakes).toEqual([first]);

    const duplicate = addMistake(addFirst.mistakes, { ...first, selectedAnswer: 'different' });
    expect(duplicate.added).toBe(false);
    expect(duplicate.mistakes).toEqual([first]);

    // Another attempt of the same question is a new record.
    const laterAttempt = wrongRecord(questions[0]!, 'attempt-2');
    const addLater = addMistake(addFirst.mistakes, laterAttempt);
    expect(addLater.added).toBe(true);
    expect(addLater.mistakes).toHaveLength(2);
    expect(addLater.mistakes.map((item) => item.id)).toEqual([first.id, laterAttempt.id]);

    const addSecond = addMistake(addLater.mistakes, second);
    expect(addSecond.added).toBe(true);
    expect(addSecond.mistakes).toHaveLength(3);
    expect(countUnreviewed(addSecond.mistakes)).toBe(3);
  });

  it('marks mistakes reviewed and not reviewed without touching other records', () => {
    const questions = topicOf('vocab-technology').quiz;
    const first = wrongRecord(questions[0]!, 'a1');
    const second = wrongRecord(questions[1]!, 'a1');
    const list = [first, second];

    const reviewed = setMistakeReviewed(list, first.id, true);
    expect(reviewed).not.toBe(list);
    expect(reviewed[0]!.reviewed).toBe(true);
    expect(reviewed[1]).toBe(second);
    expect(list[0]!.reviewed).toBe(false);
    expect(countUnreviewed(reviewed)).toBe(1);

    // No change returns the same array.
    expect(setMistakeReviewed(reviewed, first.id, true)).toBe(reviewed);
    expect(setMistakeReviewed(reviewed, 'missing', true)).toBe(reviewed);
    const restored = setMistakeReviewed(reviewed, first.id, false);
    expect(restored[0]!.reviewed).toBe(false);
    expect(countUnreviewed(restored)).toBe(2);
  });

  it('retries a mistake separately with no side effects', () => {
    const question = topicOf('reading-daily-life').quiz[0]!;
    const good = retryMistake(question, question.answer)!;
    expect(good).toMatchObject({
      correct: true,
      selectedIndex: question.answer,
      correctIndex: question.answer,
      selectedAnswer: question.choices[question.answer],
      correctAnswer: question.choices[question.answer],
      explanation: question.explanation,
    });
    const bad = retryMistake(question, wrongChoice(question))!;
    expect(bad.correct).toBe(false);
    expect(bad.selectedAnswer).toBe(question.choices[wrongChoice(question)]);
    expect(bad.correctAnswer).toBe(question.choices[question.answer]);
    expect(retryMistake(question, -1)).toBeNull();
    expect(retryMistake(question, 99)).toBeNull();
    expect(retryMistake(question, 0.5)).toBeNull();
  });
});

describe('learning storage', () => {
  it('round-trips progress and mistakes through JSON', () => {
    const question = topicOf('vocab-school').quiz[0]!;
    const state = {
      version: 1,
      topics: {
        'vocab-school': progress({
          lessonStarted: true,
          lessonCompleted: true,
          quizAttempts: 2,
          bestScore: 80,
          latestScore: 60,
          correctAnswers: 7,
          incorrectAnswers: 3,
          lastAttemptAt: NOW,
        }),
      },
      mistakes: [wrongRecord(question, 'attempt-7')],
    };
    const json = serializeLearningProgress(state);
    expect(parseLearningProgress(json)).toEqual(state);
    expect(sanitizeLearningProgress(state)).toEqual(state);
  });

  it('starts fresh for outdated or unknown versions silently', () => {
    expect(sanitizeLearningProgress({ version: 0, topics: { 'math-algebra': progress({ lessonStarted: true }) }, mistakes: [] })).toEqual(createEmptyLearningProgress());
    expect(sanitizeLearningProgress({ version: 999, topics: { 'math-algebra': progress({ lessonStarted: true }) }, mistakes: [] })).toEqual(createEmptyLearningProgress());
    expect(sanitizeLearningProgress({ topics: {}, mistakes: [] })).toEqual(createEmptyLearningProgress());
    expect(sanitizeLearningProgress(null)).toEqual(createEmptyLearningProgress());
    expect(sanitizeLearningProgress([])).toEqual(createEmptyLearningProgress());
    expect(sanitizeLearningProgress('oops')).toEqual(createEmptyLearningProgress());
  });

  it('drops unknown topics and questions and repairs impossible values', () => {
    const question = topicOf('vocab-everyday').quiz[0]!;
    const record = wrongRecord(question, 'attempt-1');
    const clean = sanitizeLearningProgress({
      version: 1,
      topics: {
        'ghost-topic': progress({ lessonStarted: true, quizAttempts: 4, bestScore: 100 }),
        'vocab-everyday': {
          lessonStarted: false,
          lessonCompleted: false,
          quizAttempts: 2,
          bestScore: 50,
          latestScore: 90.9,
          correctAnswers: -4,
          incorrectAnswers: 99999999,
          lastAttemptAt: 'not a date',
        },
        'grammar-present-simple': {
          lessonStarted: false,
          lessonCompleted: false,
          quizAttempts: 0,
          bestScore: 100,
          latestScore: 90,
          correctAnswers: 5,
          incorrectAnswers: 5,
          lastAttemptAt: NOW,
        },
        'reading-daily-life': {
          lessonStarted: false,
          lessonCompleted: true,
          quizAttempts: 0,
          bestScore: null,
          latestScore: null,
          correctAnswers: 0,
          incorrectAnswers: 0,
          lastAttemptAt: null,
        },
        'grammar-future-simple': { lessonStarted: false, lessonCompleted: false, quizAttempts: 0 },
        'vocab-technology': {
          lessonStarted: true,
          lessonCompleted: false,
          quizAttempts: -3,
          bestScore: 'high',
          latestScore: 999,
          correctAnswers: 'many',
          incorrectAnswers: 2.9,
          lastAttemptAt: 123,
        },
      },
      mistakes: [
        record,
        { ...record, id: 'duplicate-key', attemptId: 'attempt-1', questionId: record.questionId },
        { ...wrongRecord(question, 'attempt-2'), id: '' },
        { ...wrongRecord(question, 'attempt-3'), topicId: 'ghost-topic' },
        { ...wrongRecord(question, 'attempt-4'), questionId: 'unknown-question' },
        { ...wrongRecord(question, 'attempt-5'), explanation: '' },
        { ...wrongRecord(question, 'attempt-6'), timestamp: 'bad-date', id: 'bad-time' },
        { ...wrongRecord(topicOf('grammar-present-simple').quiz[0]!, 'attempt-1'), reviewed: true, id: 'other-topic' },
        'not-a-record',
        null,
      ],
    });

    expect(clean.version).toBe(1);
    expect(clean.topics['ghost-topic']).toBeUndefined();
    expect(clean.topics['vocab-everyday']).toEqual({
      lessonStarted: true,
      lessonCompleted: true,
      quizAttempts: 2,
      bestScore: 90,
      latestScore: 90,
      correctAnswers: 0,
      incorrectAnswers: 10_000_000,
      lastAttemptAt: null,
    });
    // No quiz attempts: scores and counts are cleared; no remaining activity means no entry.
    expect(clean.topics['grammar-present-simple']).toBeUndefined();
    // Completed lesson without a quiz marks the lesson as started and stays Learning.
    expect(clean.topics['reading-daily-life']).toEqual(progress({ lessonStarted: true, lessonCompleted: true }));
    // No activity at all is not stored.
    expect(clean.topics['grammar-future-simple']).toBeUndefined();
    expect(clean.topics['vocab-technology']).toEqual(progress({ lessonStarted: true }));

    // Duplicate attempt+question, unknown content, empty fields, bad dates and junk are dropped.
    expect(clean.mistakes).toHaveLength(3);
    expect(clean.mistakes[0]).toEqual(record);
    // Missing id is rebuilt from attempt and question.
    expect(clean.mistakes[1]).toMatchObject({
      id: mistakeIdFor('attempt-2', question.id),
      attemptId: 'attempt-2',
      reviewed: false,
    });
    // Valid records from another topic are kept, including their reviewed flag.
    expect(clean.mistakes[2]).toMatchObject({
      id: 'other-topic',
      topicId: 'grammar-present-simple',
      attemptId: 'attempt-1',
      reviewed: true,
    });
  });

  it('caps the saved mistake list and keeps the first valid records', () => {
    const question = topicOf('vocab-everyday').quiz[0]!;
    const many = Array.from({ length: 320 }, (_, index) => wrongRecord(question, `attempt-${index}`));
    const clean = sanitizeLearningProgress({ version: 1, topics: {}, mistakes: many });
    expect(clean.mistakes).toHaveLength(300);
    expect(clean.mistakes[299]!.attemptId).toBe('attempt-299');
  });

  it('recovers from malformed storage text with a warning', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const storage = new MemoryStorage();
    storage.setItem(LEARNING_SAVE_KEY, '{definitely not json');
    expect(loadLearningProgress(storage)).toEqual(createEmptyLearningProgress());
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();

    const empty = new MemoryStorage();
    expect(loadLearningProgress(empty)).toEqual(createEmptyLearningProgress());
    expect(loadLearningProgress(null)).toEqual(createEmptyLearningProgress());
  });

  it('handles storage errors without crashing the game', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const broken: StorageLike = {
      getItem() {
        throw new Error('blocked');
      },
      setItem() {
        throw new Error('blocked');
      },
      removeItem() {
        throw new Error('blocked');
      },
    };
    expect(loadLearningProgress(broken)).toEqual(createEmptyLearningProgress());
    expect(() => saveLearningProgress(createEmptyLearningProgress(), broken)).not.toThrow();
    expect(resetLearningProgress(broken)).toEqual(createEmptyLearningProgress());
    expect(warn).toHaveBeenCalledTimes(3);
    warn.mockRestore();
  });

  it('uses its own key and never changes the island or quest saves', () => {
    expect(LEARNING_SAVE_KEY).toBe('study-island-learning-v1');
    expect(LEARNING_SAVE_KEY).not.toBe(SAVE_KEY);
    expect(LEARNING_SAVE_KEY).not.toBe(QUEST_SAVE_KEY);

    const storage = new MemoryStorage();
    const island = JSON.stringify({ coins: 123, level: 4 });
    const quests = JSON.stringify({ version: 1, active: { welcome: { 'talk-guide': 0 } }, completed: [] });
    storage.setItem(SAVE_KEY, island);
    storage.setItem(QUEST_SAVE_KEY, quests);

    const state = { version: 1, topics: { 'vocab-everyday': progress({ lessonStarted: true }) }, mistakes: [] };
    saveLearningProgress(state, storage);
    expect(JSON.parse(storage.getItem(LEARNING_SAVE_KEY)!)).toEqual(state);
    expect(storage.getItem(SAVE_KEY)).toBe(island);
    expect(storage.getItem(QUEST_SAVE_KEY)).toBe(quests);

    const fresh = resetLearningProgress(storage);
    expect(fresh).toEqual(createEmptyLearningProgress());
    expect(storage.getItem(LEARNING_SAVE_KEY)).toBeNull();
    expect(storage.getItem(SAVE_KEY)).toBe(island);
    expect(storage.getItem(QUEST_SAVE_KEY)).toBe(quests);
  });

  it('ignores storage data from another version when loading', () => {
    const storage = new MemoryStorage();
    storage.setItem(LEARNING_SAVE_KEY, JSON.stringify({ version: 99, topics: { 'vocab-everyday': progress({ lessonStarted: true }) }, mistakes: [] }));
    expect(loadLearningProgress(storage)).toEqual(createEmptyLearningProgress());
  });
});

describe('LearningService workflow', () => {
  function makeService(storage: MemoryStorage, clock: { now: Date }) {
    return new LearningService(storage, { now: () => clock.now });
  }

  it('tracks a lesson start, quiz completion, score, mastery and mistakes', () => {
    const storage = new MemoryStorage();
    const clock = { now: new Date(NOW) };
    const service = makeService(storage, clock);
    const topic = topicOf('vocab-everyday');

    expect(service.snapshot()).toEqual({
      progress: createEmptyLearningProgress(),
      session: null,
      result: null,
      feedback: null,
    });
    expect(service.startLesson('unknown')).toBeNull();
    expect(service.startQuiz('unknown')).toBeNull();

    // Opening the lesson alone starts the topic and saves it as Learning.
    expect(service.startLesson(topic.id)).toEqual(topic);
    expect(service.progressState().topics[topic.id]).toEqual(
      progress({ lessonStarted: true }),
    );
    expect(masteryLevel(service.progressState().topics[topic.id])).toBe('learning');
    expect(JSON.parse(storage.getItem(LEARNING_SAVE_KEY)!).topics[topic.id].lessonStarted).toBe(true);

    // Starting the quiz completes the lesson but does not count an attempt yet.
    const session = service.startQuiz(topic.id)!;
    expect(session.topicId).toBe(topic.id);
    expect(service.progressState().topics[topic.id]).toMatchObject({
      lessonStarted: true,
      lessonCompleted: true,
      quizAttempts: 0,
      bestScore: null,
      latestScore: null,
    });
    expect(isTopicCompleted(service.progressState().topics[topic.id])).toBe(false);

    // Answer question 1 wrong, then try to answer again: no duplicate mistake or answer.
    const first = service.sessionState()!.questions[0]!;
    const wrong = wrongChoice(first);
    const feedback = service.answer(wrong)!;
    expect(feedback.correct).toBe(false);
    expect(feedback.correctAnswer).toBe(first.choices[first.answer]);
    expect(service.feedbackState()).toEqual(feedback);
    expect(service.answer(first.answer)).toBeNull();
    expect(service.answer(99)).toBeNull();
    expect(service.progressState().mistakes).toHaveLength(1);
    const savedMistake = service.progressState().mistakes[0]!;
    expect(savedMistake).toMatchObject({
      id: mistakeIdFor(session.attemptId, first.id),
      questionId: first.id,
      topicId: topic.id,
      attemptId: session.attemptId,
      selectedAnswer: first.choices[wrong],
      correctAnswer: first.choices[first.answer],
      explanation: first.explanation,
      timestamp: NOW,
      reviewed: false,
    });
    // The attempt is not scored before the quiz finishes.
    expect(service.progressState().topics[topic.id]!.quizAttempts).toBe(0);
    expect(service.resultState()).toBeNull();

    // Answer the other four questions correctly.
    expect(service.advance()).toEqual({ done: false, result: null });
    for (let index = 1; index < topic.quiz.length; index += 1) {
      const question = service.sessionState()!.questions[index]!;
      expect(service.answer(question.answer)).toMatchObject({ correct: true, isLast: index === topic.quiz.length - 1 });
      const step = service.advance()!;
      if (index < topic.quiz.length - 1) {
        expect(step).toEqual({ done: false, result: null });
      } else {
        expect(step.done).toBe(true);
        expect(step.result).toMatchObject({
          topicId: topic.id,
          attemptId: session.attemptId,
          total: 5,
          correct: 4,
          incorrect: 1,
          scorePercent: 80,
          completedAt: NOW,
        });
      }
    }
    // Further advance/answer calls after completion change nothing.
    expect(service.advance()).toBeNull();
    expect(service.answer(0)).toBeNull();
    expect(service.progressState().topics[topic.id]).toEqual({
      lessonStarted: true,
      lessonCompleted: true,
      quizAttempts: 1,
      bestScore: 80,
      latestScore: 80,
      correctAnswers: 4,
      incorrectAnswers: 1,
      lastAttemptAt: NOW,
    });
    expect(isTopicCompleted(service.progressState().topics[topic.id])).toBe(true);
    expect(masteryLevel(service.progressState().topics[topic.id])).toBe('mastered');
    expect(service.resultState()!.scorePercent).toBe(80);
    expect(service.progressState().mistakes).toHaveLength(1);
  });

  it('retries with a new attempt and keeps best score while latest score changes', () => {
    const storage = new MemoryStorage();
    const clock = { now: new Date(NOW) };
    const service = makeService(storage, clock);
    const topic = topicOf('vocab-everyday');

    service.startQuiz(topic.id);
    const firstAttempt = service.sessionState()!.attemptId;
    // Leave the first quiz unfinished: no attempt should be recorded.
    const q0 = service.sessionState()!.questions[0]!;
    service.answer(q0.answer);
    expect(service.progressState().topics[topic.id]!.quizAttempts).toBe(0);

    // Start again: this replaces the session with another fresh attempt.
    clock.now = new Date('2026-01-02T10:05:00.000Z');
    service.startQuiz(topic.id);
    const scoredAttempt = service.sessionState()!.attemptId;
    expect(scoredAttempt).not.toBe(firstAttempt);
    expect(service.sessionState()!.answers).toEqual([]);
    expect(service.sessionState()!.index).toBe(0);

    for (let index = 0; index < topic.quiz.length; index += 1) {
      const question = service.sessionState()!.questions[index]!;
      service.answer(index < 4 ? question.answer : wrongChoice(question));
      service.advance();
    }
    expect(service.progressState().topics[topic.id]).toMatchObject({
      quizAttempts: 1,
      bestScore: 80,
      latestScore: 80,
      correctAnswers: 4,
      incorrectAnswers: 1,
      lastAttemptAt: '2026-01-02T10:05:00.000Z',
    });
    const firstResult = service.resultState()!;
    expect(firstResult.attemptId).toBe(scoredAttempt);
    expect(service.progressState().mistakes).toHaveLength(1);

    // Retry: new attempt, new attempt id, result cleared.
    clock.now = new Date('2026-01-02T10:10:00.000Z');
    const retrySession = service.retry()!;
    expect(retrySession.attemptId).not.toBe(scoredAttempt);
    expect(retrySession.attemptId).not.toBe(firstAttempt);
    expect(retrySession.answers).toEqual([]);
    expect(retrySession.index).toBe(0);
    expect(service.resultState()).toBeNull();
    expect(service.snapshot().feedback).toBeNull();

    // Score 2/5 = 40% on the retry: latest and mistakes update, best and mastery stay.
    for (let index = 0; index < topic.quiz.length; index += 1) {
      const question = service.sessionState()!.questions[index]!;
      service.answer(index < 2 ? question.answer : wrongChoice(question));
      service.advance();
    }
    const afterRetry = service.progressState().topics[topic.id]!;
    expect(afterRetry).toMatchObject({
      quizAttempts: 2,
      bestScore: 80,
      latestScore: 40,
      correctAnswers: 6,
      incorrectAnswers: 4,
      lastAttemptAt: '2026-01-02T10:10:00.000Z',
    });
    expect(masteryLevel(afterRetry)).toBe('mastered');
    expect(service.resultState()!.scorePercent).toBe(40);
    // Three new wrong answers from the retry were added as separate mistakes.
    expect(service.progressState().mistakes).toHaveLength(4);
    expect(new Set(service.progressState().mistakes.map((mistake) => mistake.attemptId)).size).toBe(2);
    expect(service.progressState().mistakes.filter((mistake) => mistake.attemptId === scoredAttempt)).toHaveLength(1);
    expect(service.progressState().mistakes.filter((mistake) => mistake.attemptId === retrySession.attemptId)).toHaveLength(3);
  });

  it('marks mistakes reviewed and saves the change', () => {
    const storage = new MemoryStorage();
    const service = makeService(storage, { now: new Date(NOW) });
    const topic = topicOf('grammar-articles');
    service.startQuiz(topic.id);
    const question = service.sessionState()!.questions[0]!;
    service.answer(wrongChoice(question));
    const mistake = service.progressState().mistakes[0]!;
    expect(mistake.reviewed).toBe(false);

    expect(service.markMistakeReviewed('missing', true)).toBe(false);
    expect(service.markMistakeReviewed(mistake.id, false)).toBe(false);
    expect(service.markMistakeReviewed(mistake.id, true)).toBe(true);
    expect(service.progressState().mistakes[0]!.reviewed).toBe(true);
    expect(JSON.parse(storage.getItem(LEARNING_SAVE_KEY)!).mistakes[0].reviewed).toBe(true);
    expect(countUnreviewed(service.progressState().mistakes)).toBe(0);

    expect(service.markMistakeReviewed(mistake.id, false)).toBe(true);
    expect(service.progressState().mistakes[0]!.reviewed).toBe(false);
  });

  it('clears the in-memory quiz session without losing saved progress', () => {
    const storage = new MemoryStorage();
    const service = makeService(storage, { now: new Date(NOW) });
    const topic = topicOf('vocab-technology');
    service.startQuiz(topic.id);
    service.answer(wrongChoice(service.sessionState()!.questions[0]!));
    expect(service.sessionState()).not.toBeNull();
    expect(service.progressState().mistakes).toHaveLength(1);

    service.clearSession();
    expect(service.sessionState()).toBeNull();
    expect(service.resultState()).toBeNull();
    expect(service.feedbackState()).toBeNull();
    expect(service.progressState().topics[topic.id]).toMatchObject({
      lessonCompleted: true,
      quizAttempts: 0,
      bestScore: null,
      latestScore: null,
    });
    expect(service.progressState().mistakes).toHaveLength(1);
    expect(service.advance()).toBeNull();
    expect(service.answer(0)).toBeNull();
    expect(service.retry()).toBeNull();
  });

  it('persists across a reload and does not save an unfinished quiz session', () => {
    const storage = new MemoryStorage();
    const clock = { now: new Date(NOW) };
    const first = makeService(storage, clock);
    const topic = topicOf('grammar-past-simple');
    first.startQuiz(topic.id);
    for (let index = 0; index < topic.quiz.length; index += 1) {
      const question = first.sessionState()!.questions[index]!;
      first.answer(question.answer);
      first.advance();
    }
    const savedTopics = JSON.parse(JSON.stringify(first.progressState().topics));

    // Start but do not finish another quiz before closing the panel.
    const second = topicOf('reading-daily-life');
    first.startQuiz(second.id);
    first.answer(wrongChoice(first.sessionState()!.questions[0]!));
    expect(first.progressState().topics[second.id]!.quizAttempts).toBe(0);
    expect(first.progressState().mistakes).toHaveLength(1);

    const reloaded = makeService(storage, { now: new Date('2026-01-03T10:00:00.000Z') });
    expect(reloaded.sessionState()).toBeNull();
    expect(reloaded.resultState()).toBeNull();
    expect(reloaded.progressState().topics[topic.id]).toEqual(savedTopics[topic.id]);
    expect(reloaded.progressState().topics[second.id]).toMatchObject({
      lessonStarted: true,
      lessonCompleted: true,
      quizAttempts: 0,
      bestScore: null,
      latestScore: null,
    });
    expect(reloaded.progressState().mistakes).toHaveLength(1);
    expect(masteryLevel(reloaded.progressState().topics[topic.id])).toBe('mastered');
    expect(masteryLevel(reloaded.progressState().topics[second.id])).toBe('learning');
  });

  it('recovers from malformed saved data and saves valid data after the next action', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const storage = new MemoryStorage();
    storage.setItem(LEARNING_SAVE_KEY, '{broken json');
    const service = makeService(storage, { now: new Date(NOW) });
    expect(service.progressState()).toEqual(createEmptyLearningProgress());
    expect(warn).toHaveBeenCalled();
    service.startLesson('vocab-everyday');
    const saved = JSON.parse(storage.getItem(LEARNING_SAVE_KEY)!);
    expect(saved.version).toBe(1);
    expect(saved.topics['vocab-everyday'].lessonStarted).toBe(true);
    warn.mockRestore();
  });

  it('resets only learning data and preserves island and quest keys', () => {
    const storage = new MemoryStorage();
    storage.setItem(SAVE_KEY, JSON.stringify({ coins: 45 }));
    storage.setItem(QUEST_SAVE_KEY, JSON.stringify({ version: 1, active: {}, completed: [] }));
    const service = makeService(storage, { now: new Date(NOW) });
    const topic = topicOf('grammar-present-simple');
    service.startQuiz(topic.id);
    for (let index = 0; index < topic.quiz.length; index += 1) {
      const question = service.sessionState()!.questions[index]!;
      service.answer(index === 0 ? wrongChoice(question) : question.answer);
      service.advance();
    }
    expect(storage.getItem(LEARNING_SAVE_KEY)).not.toBeNull();

    service.reset();
    expect(service.snapshot()).toEqual({
      progress: createEmptyLearningProgress(),
      session: null,
      result: null,
      feedback: null,
    });
    expect(storage.getItem(LEARNING_SAVE_KEY)).toBeNull();
    expect(JSON.parse(storage.getItem(SAVE_KEY)!)).toEqual({ coins: 45 });
    expect(JSON.parse(storage.getItem(QUEST_SAVE_KEY)!)).toEqual({ version: 1, active: {}, completed: [] });

    const fresh = makeService(storage, { now: new Date(NOW) });
    expect(fresh.progressState()).toEqual(createEmptyLearningProgress());
  });

  it('works without browser storage and keeps mastery readers consistent', () => {
    const service = new LearningService(null, { now: () => new Date(NOW) });
    const topic = topicOf('grammar-future-simple');
    service.startQuiz(topic.id);
    for (let index = 0; index < topic.quiz.length; index += 1) {
      const question = service.sessionState()!.questions[index]!;
      service.answer(question.answer);
      service.advance();
    }
    expect(service.reader().masteredCount()).toBe(1);
    expect(service.reader().topicProgress(topic.id)?.bestScore).toBe(100);
    expect(service.reader().topicProgress('unknown')).toBeUndefined();
    expect(service.snapshot().progress.topics[topic.id]!.quizAttempts).toBe(1);
  });
});
