import { describe, expect, it } from 'vitest';
import {
  GOOD_ROUND_GEMS,
  PERFECT_ROUND_GEMS,
  PRACTICE_COIN_FACTOR,
  PRACTICE_XP_FACTOR,
  SAVE_VERSION,
  TUTORIAL_STEPS,
} from '@/core/balance';
import { bankInfo, importQuestionText, initBank, useBuiltInBank } from '@/core/bankStore';
import {
  QUESTION_BANK_SCHEMA,
  parseQuestionBank,
  serializeQuestionBank,
  validateQuestionBank,
} from '@/core/questionBank';
import { BASELINE_QUESTIONS, resetActiveQuestions } from '@/core/questions';
import {
  applyCorrectAnswer,
  applyWrongAnswer,
  purchaseDecor,
  roundGemReward,
  scoreCorrectAnswer,
} from '@/core/rules';
import { createDefaultState, loadState, sanitizeState, saveState, type StorageLike } from '@/core/storage';
import type { GameState } from '@/core/types';
import { BUILDING_BY_ID } from '@/game/buildingDefs';
import { DECOR_BY_ID, DECOR_DEFS } from '@/game/decorDefs';
import { findFreeSpot, spotIssue } from '@/game/placement';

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

function bankFile(questions: unknown[]) {
  return JSON.stringify({ schema: QUESTION_BANK_SCHEMA, version: 1, questions });
}

const goodQuestion = {
  id: 'math-99',
  topic: 'math',
  type: 'multiple-choice',
  difficulty: 'easy',
  text: 'What is 2 + 2?',
  choices: ['3', '4', '5', '6'],
  answer: 1,
  why: '2 + 2 = 4.',
};

describe('anti-farm: learning progress and practice rewards', () => {
  it('gives the full reward the first time a question is answered correctly', () => {
    const state = createDefaultState();
    const full = scoreCorrectAnswer(state, 1, 1);
    const result = applyCorrectAnswer(state, 'math-01', 1);
    expect(result.practice).toBe(false);
    expect(result.newCorrect).toBe(true);
    expect(result.score).toEqual(full);
    expect(result.state.learning['math-01']).toEqual({ correct: 1, wrong: 0 });
  });

  it('gives only a practice reward for the same question again', () => {
    let state = createDefaultState();
    state = applyCorrectAnswer(state, 'math-01', 1).state;
    const coinsBefore = state.coins;
    const woodBefore = state.wood;
    const stoneBefore = state.stone;
    const xpBefore = state.xp;
    const full = scoreCorrectAnswer(state, 2, 2);
    const again = applyCorrectAnswer(state, 'math-01', 2);
    expect(again.practice).toBe(true);
    expect(again.newCorrect).toBe(false);
    expect(again.score.coins).toBe(Math.round(full.coins * PRACTICE_COIN_FACTOR));
    expect(again.score.xp).toBe(Math.round(full.xp * PRACTICE_XP_FACTOR));
    expect(again.score.wood).toBe(0);
    expect(again.score.stone).toBe(0);
    expect(again.state.coins).toBe(coinsBefore + again.score.coins);
    expect(again.state.wood).toBe(woodBefore);
    expect(again.state.stone).toBe(stoneBefore);
    expect(again.state.xp).toBe(xpBefore + again.score.xp);
    expect(again.state.learning['math-01']).toEqual({ correct: 2, wrong: 0 });
  });

  it('still gives the full reward after a wrong answer', () => {
    let state = applyWrongAnswer(createDefaultState(), 'math-02');
    expect(state.learning['math-02']).toEqual({ correct: 0, wrong: 1 });
    state = applyCorrectAnswer(state, 'math-02', 1).state;
    const again = applyCorrectAnswer(state, 'math-02', 2);
    expect(again.practice).toBe(true);
    expect(state.learning['math-02']).toEqual({ correct: 1, wrong: 1 });
  });

  it('counts wrong answers per question', () => {
    let state = applyWrongAnswer(createDefaultState(), 'q1');
    state = applyWrongAnswer(state, 'q1');
    expect(state.learning.q1).toEqual({ correct: 0, wrong: 2 });
    expect(state.streak).toBe(0);
  });

  it('keeps practice rewards deterministic', () => {
    const base = createDefaultState();
    const first = applyCorrectAnswer(base, 'geo-01', 1).state;
    const a = applyCorrectAnswer(first, 'geo-01', 2).state;
    const b = applyCorrectAnswer(first, 'geo-01', 2).state;
    expect(a).toEqual(b);
  });

  it('pays round gems only for first-time correct answers', () => {
    expect(roundGemReward(5, 5, 5)).toBe(PERFECT_ROUND_GEMS);
    expect(roundGemReward(4, 5, 4)).toBe(GOOD_ROUND_GEMS);
    expect(roundGemReward(3, 5, 3)).toBe(0);
    // Perfect round made only of repeated questions: no gems.
    expect(roundGemReward(5, 5, 0)).toBe(0);
    // 2 new + 3 practice: no gems.
    expect(roundGemReward(5, 5, 2)).toBe(0);
    // 4 new + 1 practice: good round gem.
    expect(roundGemReward(5, 5, 4)).toBe(GOOD_ROUND_GEMS);
    // Default keeps old behavior when newCorrect is not given.
    expect(roundGemReward(5, 5)).toBe(PERFECT_ROUND_GEMS);
  });
});

describe('versioned save', () => {
  it('writes version 2 with learning, decorations, tutorial and settings', () => {
    const fresh = createDefaultState();
    expect(fresh.version).toBe(SAVE_VERSION);
    expect(fresh.learning).toEqual({});
    expect(fresh.decorations).toEqual({});
    expect(fresh.tutorialStep).toBe(0);
    expect(fresh.settings).toEqual({ reducedMotion: false });
  });

  it('upgrades a version 1 save without tutorial or learning data', () => {
    const clean = sanitizeState({
      version: 1,
      coins: 150,
      level: 3,
      buildings: { windmill: 2 },
      positions: { windmill: { x: 1, z: 2, rotY: 0 } },
    });
    expect(clean.version).toBe(SAVE_VERSION);
    expect(clean.coins).toBe(150);
    expect(clean.learning).toEqual({});
    expect(clean.decorations).toEqual({});
    // Saves with progress do not show the tutorial again.
    expect(clean.tutorialStep).toBe(TUTORIAL_STEPS);
  });

  it('shows the tutorial for a fresh save and remembers a finished tutorial', () => {
    expect(sanitizeState({}).tutorialStep).toBe(0);
    const storage = new MemoryStorage();
    const state: GameState = { ...createDefaultState(), tutorialStep: TUTORIAL_STEPS, settings: { reducedMotion: true } };
    saveState(state, storage);
    const loaded = loadState(storage);
    expect(loaded.tutorialStep).toBe(TUTORIAL_STEPS);
    expect(loaded.settings.reducedMotion).toBe(true);
  });

  it('keeps valid learning, decorations and drops bad entries', () => {
    const clean = sanitizeState({
      learning: { 'math-01': { correct: 2, wrong: 1 }, 'math-02': { correct: 0, wrong: 0 }, bad: { correct: 'x' }, '': { correct: 1 } },
      decorations: {
        tree: [{ x: 2, z: 3, rotY: 0 }, { x: 'near', z: 0, rotY: 0 }, { x: 99, z: 0, rotY: 0 }],
        lamp: 'nope',
        unknown: [{ x: 0, z: 0, rotY: 0 }],
      },
      tutorialStep: 99,
      settings: { reducedMotion: 'yes' },
    });
    expect(clean.learning).toEqual({ 'math-01': { correct: 2, wrong: 1 } });
    expect(clean.decorations).toEqual({ tree: [{ x: 2, z: 3, rotY: 0 }] });
    expect(clean.tutorialStep).toBe(TUTORIAL_STEPS);
    expect(clean.settings.reducedMotion).toBe(false);
  });

  it('accepts the Workshop in saves and keeps saved decoration spots', () => {
    const storage = new MemoryStorage();
    const state: GameState = {
      ...createDefaultState(),
      workshop: undefined,
      buildings: { workshop: 2 },
      positions: { workshop: { x: 0, z: -9.5, rotY: 0 } },
      decorations: { tree: [{ x: 5, z: -3, rotY: 0 }], lamp: [{ x: 1.8, z: 3.4, rotY: 0 }] },
    } as unknown as GameState;
    saveState(state, storage);
    const loaded = loadState(storage);
    expect(loaded.buildings.workshop).toBe(2);
    expect(loaded.positions.workshop).toEqual({ x: 0, z: -9.5, rotY: 0 });
    expect(loaded.decorations.tree).toHaveLength(1);
    expect(loaded.decorations.lamp).toHaveLength(1);
  });
});

describe('question bank file validation', () => {
  it('accepts the shared baseline bank', () => {
    const text = serializeQuestionBank({ schema: QUESTION_BANK_SCHEMA, version: 1, questions: BASELINE_QUESTIONS });
    const parsed = parseQuestionBank(text);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.bank.questions).toHaveLength(57);
      expect(parsed.bank.questions[0]!.id).toBe('math-01');
    }
  });

  it('rejects bad JSON, wrong schema, empty lists and unknown types', () => {
    expect(parseQuestionBank('{oops').ok).toBe(false);
    expect(validateQuestionBank({ schema: 'other', version: 1, questions: [goodQuestion] }).ok).toBe(false);
    expect(validateQuestionBank({ schema: QUESTION_BANK_SCHEMA, version: 1, questions: [] }).ok).toBe(false);
    const shortAnswer = validateQuestionBank({
      schema: QUESTION_BANK_SCHEMA,
      version: 1,
      questions: [{ ...goodQuestion, type: 'short-answer' }],
    });
    expect(shortAnswer.ok).toBe(false);
    if (!shortAnswer.ok) expect(shortAnswer.errors[0]).toContain('not supported');
  });

  it('accepts true-false questions with the choices True and False', () => {
    const result = validateQuestionBank({
      schema: QUESTION_BANK_SCHEMA,
      version: 1,
      questions: [{ ...goodQuestion, type: 'true-false', choices: ['True', 'False'], answer: 1 }],
    });
    expect(result.ok).toBe(true);
  });

  it('reports a bad answer index, missing fields, duplicate ids and duplicate choices', () => {
    const bad = validateQuestionBank({
      schema: QUESTION_BANK_SCHEMA,
      version: 2,
      questions: [
        { ...goodQuestion, id: 'math-96', answer: 9 },
        { ...goodQuestion, id: 'math-98', text: '  ' },
        { ...goodQuestion, id: 'MATH-99' },
        { ...goodQuestion, id: 'math-97', choices: ['4', '4', '5', '6'] },
        { ...goodQuestion, id: 'bad id!' },
        { ...goodQuestion },
      ],
    });
    expect(bad.ok).toBe(false);
    if (!bad.ok) {
      const text = bad.errors.join('\n');
      expect(text).toContain('correct answer');
      expect(text).toContain('question text is missing');
      expect(text).toContain('used more than once');
      expect(text).toContain('must be different');
      expect(text).toContain('may only use letters');
    }
  });

  it('normalizes difficulty default and keeps extra fields out', () => {
    const result = validateQuestionBank({
      schema: QUESTION_BANK_SCHEMA,
      version: 1,
      questions: [{ ...goodQuestion, difficulty: undefined, source: ' Teacher ' }],
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.bank.questions[0]).toMatchObject({ id: 'math-99', difficulty: 'medium', source: 'Teacher' });
    }
  });
});

describe('question bank store', () => {
  it('imports a valid file, saves it apart from progress and falls back on bad files', () => {
    const storage = new MemoryStorage();
    resetActiveQuestions();
    const fresh = createDefaultState();
    saveState(fresh, storage);

    const bad = importQuestionText(bankFile([{ ...goodQuestion, answer: 7 }]), storage);
    expect(bad.ok).toBe(false);
    expect(bankInfo().custom).toBe(false);
    expect(bankInfo().count).toBe(57);

    const good = importQuestionText(bankFile([goodQuestion, { ...goodQuestion, id: 'math-100', answer: 0 }]), storage);
    expect(good.ok).toBe(true);
    expect(good.count).toBe(2);
    expect(bankInfo()).toEqual({ source: 'imported file', count: 2, custom: true });
    // Progress is unchanged by the import.
    expect(loadState(storage)).toEqual(fresh);

    // The saved file is used again at the next start.
    resetActiveQuestions();
    const info = initBank(storage);
    expect(info).toEqual({ source: 'imported file', count: 2, custom: true });

    const back = useBuiltInBank(storage);
    expect(back).toEqual({ source: 'built-in', count: 57, custom: false });
    expect(initBank(storage).count).toBe(57);
    resetActiveQuestions();
  });

  it('ignores a broken saved file at start and logs a warning', () => {
    const storage = new MemoryStorage();
    storage.setItem('study-island-questions-v1', '{broken');
    const warn = console.warn;
    let warned = false;
    console.warn = () => {
      warned = true;
    };
    const info = initBank(storage);
    console.warn = warn;
    expect(info.count).toBe(57);
    expect(warned).toBe(true);
    expect(storage.getItem('study-island-questions-v1')).toBeNull();
    resetActiveQuestions();
  });
});

describe('workshop and decorations', () => {
  it('adds the Workshop as a level 2 building with its own site', () => {
    const workshop = BUILDING_BY_ID.workshop;
    expect(workshop.unlockLevel).toBe(2);
    expect(workshop.cost).toEqual({ coins: 90, wood: 10, stone: 6 });
    expect(workshop.fixed).toBeUndefined();
    expect(spotIssue(workshop.plot.x, workshop.plot.z, workshop, createDefaultState(), [], workshop.id)).toBeNull();
  });

  it('has four placeable decorations with unlock levels and costs', () => {
    expect(DECOR_DEFS.map((d) => d.id)).toEqual(['tree', 'flowerbed', 'bench', 'lamp']);
    expect(DECOR_BY_ID.bench.unlockLevel).toBe(2);
    expect(DECOR_BY_ID.lamp.unlockLevel).toBe(3);
    for (const def of DECOR_DEFS) {
      expect(def.cost.coins).toBeGreaterThan(0);
      expect(spotIssue(def.plot.x, def.plot.z, def, createDefaultState())).toBeNull();
    }
  });

  it('places a decoration, spends only on success and adds no town bonus or XP', () => {
    const state = { ...createDefaultState(), coins: 100, wood: 10 };
    const spot = { x: 2.6, z: 6.4, rotY: 0 };
    const result = purchaseDecor(state, DECOR_BY_ID.tree, spot);
    expect(result.ok).toBe(true);
    expect(result.state.coins).toBe(100 - (DECOR_BY_ID.tree.cost.coins ?? 0));
    expect(result.state.wood).toBe(10 - (DECOR_BY_ID.tree.cost.wood ?? 0));
    expect(result.state.decorations.tree).toEqual([spot]);
    expect(result.state.xp).toBe(0);
    expect(result.state.level).toBe(1);
    expect(state.coins).toBe(100);

    const locked = purchaseDecor(createDefaultState(), DECOR_BY_ID.lamp, spot);
    expect(locked.ok).toBe(false);
    expect(locked.reason).toBe('locked');

    const poor = purchaseDecor({ ...createDefaultState(), coins: 10 }, DECOR_BY_ID.tree, spot);
    expect(poor.ok).toBe(false);
    expect(poor.reason).toBe('cost');

    const noSpot = purchaseDecor({ ...createDefaultState(), coins: 100 }, DECOR_BY_ID.tree);
    expect(noSpot.ok).toBe(false);
    expect(noSpot.reason).toBe('spot');

    const outside = purchaseDecor({ ...createDefaultState(), coins: 100 }, DECOR_BY_ID.tree, { x: 40, z: 0, rotY: 0 });
    expect(outside.ok).toBe(false);
    expect(outside.reason).toBe('spot');
  });

  it('lets a student place several decorations but not on top of each other', () => {
    let state = { ...createDefaultState(), coins: 500, wood: 50 };
    const spot = { x: 2.6, z: 6.4, rotY: 0 };
    for (let i = 0; i < 2; i += 1) {
      const found = findFreeSpot(DECOR_BY_ID.flowerbed, state);
      expect(found).not.toBeNull();
      if (!found) return;
      expect(spotIssue(found.x, found.z, DECOR_BY_ID.flowerbed, state)).toBeNull();
      const result = purchaseDecor(state, DECOR_BY_ID.flowerbed, found);
      expect(result.ok).toBe(true);
      state = result.state;
    }
    expect(state.decorations.flowerbed).toHaveLength(2);
    expect(spotIssue(spot.x, spot.z, DECOR_BY_ID.flowerbed, state)).toBe('building');
    expect(spotIssue(spot.x + 0.5, spot.z, BUILDING_BY_ID.school, state)).toBe('building');
  });
});
