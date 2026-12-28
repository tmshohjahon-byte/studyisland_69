import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '@/core/random';
import {
  BASELINE_QUESTIONS,
  TOPICS,
  getQuestionSource,
  getQuestions,
  hasTopic,
  pickRoundQuestions,
  resetActiveQuestions,
  setActiveQuestions,
  topicCount,
  topicName,
  topicsWithQuestions,
} from '@/core/questions';
import type { LearningState } from '@/core/types';

afterEach(() => {
  resetActiveQuestions();
});

describe('shared question bank', () => {
  it('has the same 57 questions as the legacy game with string ids', () => {
    expect(BASELINE_QUESTIONS).toHaveLength(57);
    const ids = new Set(BASELINE_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(57);
    for (const question of BASELINE_QUESTIONS) {
      expect(question.id).toMatch(/^[a-z]+-\d{2}$/);
      expect(question.type).toBe('multiple-choice');
      expect(['easy', 'medium', 'hard']).toContain(question.difficulty);
    }
  });

  it('gives every question four choices, an answer, an explanation and a topic', () => {
    for (const question of BASELINE_QUESTIONS) {
      expect(question.choices).toHaveLength(4);
      expect(question.answer).toBeGreaterThanOrEqual(0);
      expect(question.answer).toBeLessThan(4);
      expect(question.why.length).toBeGreaterThan(10);
      expect(TOPICS.some((topic) => topic.id === question.topic)).toBe(true);
    }
  });

  it('covers all five subjects with 11 or 12 questions each', () => {
    const counts = new Map<string, number>();
    for (const question of BASELINE_QUESTIONS) {
      counts.set(question.topic, (counts.get(question.topic) ?? 0) + 1);
    }
    for (const topic of ['math', 'science', 'history', 'geography', 'language']) {
      const count = counts.get(topic) ?? 0;
      expect(count).toBeGreaterThanOrEqual(11);
      expect(count).toBeLessThanOrEqual(12);
    }
  });

  it('picks a round of five different questions', () => {
    const round = pickRoundQuestions(5, mulberry32(7));
    expect(round).toHaveLength(5);
    expect(new Set(round.map((q) => q.id)).size).toBe(5);
  });

  it('names topics for the UI', () => {
    expect(topicName('math')).toBe('Math');
    expect(topicName('unknown')).toBe('unknown');
    expect(topicName('mixed')).toBe('Mixed');
  });

  it('picks a round from one subject only', () => {
    for (const topic of ['math', 'science', 'history', 'geography', 'language']) {
      const round = pickRoundQuestions(5, mulberry32(11), topic);
      expect(round, topic).toHaveLength(5);
      expect(round.every((q) => q.topic === topic), topic).toBe(true);
    }
    const mixed = pickRoundQuestions(5, mulberry32(11), 'mixed');
    expect(mixed).toHaveLength(5);
  });

  it('counts questions per topic and checks topic ids', () => {
    expect(topicCount('mixed')).toBe(57);
    expect(topicCount('math')).toBe(12);
    expect(topicCount('science')).toBe(11);
    expect(hasTopic('math')).toBe(true);
    expect(hasTopic('art')).toBe(false);
    const total = TOPICS.filter((t) => t.id !== 'mixed').reduce((sum, t) => sum + topicCount(t.id), 0);
    expect(total).toBe(57);
    expect(topicsWithQuestions()).toEqual(['math', 'science', 'history', 'geography', 'language']);
  });

  it('puts unseen questions first and repeats only when the topic runs out', () => {
    // Science has 11 questions: 5 + 5 new, then 1 new + 4 repeats.
    const learning: LearningState = {};
    const first = pickRoundQuestions(5, mulberry32(3), 'science', learning);
    for (const q of first) learning[q.id] = { correct: 1, wrong: 0 };
    const second = pickRoundQuestions(5, mulberry32(3), 'science', learning);
    expect(second.every((q) => learning[q.id] === undefined)).toBe(true);
    for (const q of second) learning[q.id] = { correct: 1, wrong: 0 };
    const third = pickRoundQuestions(5, mulberry32(3), 'science', learning);
    expect(third).toHaveLength(5);
    expect(third.filter((q) => learning[q.id] === undefined)).toHaveLength(1);
    expect(third.filter((q) => learning[q.id] !== undefined)).toHaveLength(4);
  });

  it('counts a question with only wrong answers as unseen', () => {
    const learning: LearningState = {};
    for (const q of BASELINE_QUESTIONS.filter((item) => item.topic === 'science')) learning[q.id] = { correct: 0, wrong: 2 };
    const round = pickRoundQuestions(5, mulberry32(5), 'science', learning);
    expect(round).toHaveLength(5);
    expect(round.every((q) => learning[q.id]?.correct === 0)).toBe(true);
  });

  it('uses an installed question bank for later rounds', () => {
    const math = BASELINE_QUESTIONS.filter((q) => q.topic === 'math').slice(0, 3);
    setActiveQuestions(math, 'test file');
    expect(getQuestions()).toHaveLength(3);
    expect(getQuestionSource()).toBe('test file');
    expect(topicCount('math')).toBe(3);
    expect(topicCount('science')).toBe(0);
    expect(topicsWithQuestions()).toEqual(['math']);
    const round = pickRoundQuestions(5, mulberry32(1), 'math');
    expect(round).toHaveLength(3);
    resetActiveQuestions();
    expect(getQuestionSource()).toBe('built-in');
    expect(getQuestions()).toHaveLength(57);
  });
});
