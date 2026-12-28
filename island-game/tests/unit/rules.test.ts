import { describe, expect, it } from 'vitest';
import { BUILDING_BY_ID } from '@/game/buildingDefs';
import {
  applyCorrectAnswer,
  applyWrongAnswer,
  buildingLevel,
  costForLevel,
  purchaseBuilding,
  roundGemReward,
  scoreCorrectAnswer,
  townBonusPercent,
  xpForLevel,
} from '@/core/rules';
import { createDefaultState } from '@/core/storage';

describe('xp rules', () => {
  it('uses the legacy XP curve', () => {
    expect(xpForLevel(1)).toBe(60);
    expect(xpForLevel(2)).toBe(95);
    expect(xpForLevel(3)).toBe(130);
  });

  it('throws on invalid level or XP', () => {
    expect(() => xpForLevel(0)).toThrow(RangeError);
    expect(() => applyCorrectAnswer({ ...createDefaultState(), xp: -5 }, 'math-01', 1)).not.toThrow();
  });
});

describe('town bonus', () => {
  it('starts at +20% for the four fixed structures', () => {
    const state = createDefaultState();
    expect(townBonusPercent(state)).toBe(20);
  });

  it('adds +5% for each built building', () => {
    const state = createDefaultState();
    state.buildings = { windmill: 1, garden: 2 };
    expect(townBonusPercent(state)).toBe(30);
  });
});

describe('answer scoring', () => {
  it('scores a first correct answer with the town bonus', () => {
    const state = createDefaultState();
    const score = scoreCorrectAnswer(state, 1, 1);
    expect(score).toEqual({ coins: 18, wood: 1, stone: 0, xp: 10 });
  });

  it('adds streak coins up to the cap', () => {
    const state = createDefaultState();
    expect(scoreCorrectAnswer(state, 2, 1).coins).toBe(24);
    expect(scoreCorrectAnswer(state, 3, 1).coins).toBe(30);
    expect(scoreCorrectAnswer(state, 4, 1).coins).toBe(36);
    expect(scoreCorrectAnswer(state, 9, 1).coins).toBe(36);
  });

  it('gives a stone on every second correct answer in the round', () => {
    const state = createDefaultState();
    expect(scoreCorrectAnswer(state, 2, 2).stone).toBe(1);
    expect(scoreCorrectAnswer(state, 3, 3).stone).toBe(0);
    expect(scoreCorrectAnswer(state, 4, 4).stone).toBe(1);
  });

  it('applies a correct answer to the state and levels up', () => {
    const state = { ...createDefaultState(), xp: 55 };
    const { state: next, score, practice, newCorrect } = applyCorrectAnswer(state, 'math-01', 1);
    expect(practice).toBe(false);
    expect(newCorrect).toBe(true);
    expect(next.learning['math-01']).toEqual({ correct: 1, wrong: 0 });
    expect(score.coins).toBe(18);
    expect(next.coins).toBe(45 + 18 + 40);
    expect(next.gems).toBe(1);
    expect(next.level).toBe(2);
    expect(next.xp).toBe(5);
    expect(next.wood).toBe(7);
    expect(next.streak).toBe(1);
    expect(next.totalAnswered).toBe(1);
    expect(next.totalCorrect).toBe(1);
    expect(state.coins).toBe(45);
  });

  it('breaks the streak on a wrong answer', () => {
    const state = { ...createDefaultState(), streak: 3, bestStreak: 3 };
    const next = applyWrongAnswer(state);
    expect(next.streak).toBe(0);
    expect(next.bestStreak).toBe(3);
    expect(next.totalAnswered).toBe(1);
  });

  it('gives gems for good and perfect rounds', () => {
    expect(roundGemReward(5, 5)).toBe(2);
    expect(roundGemReward(4, 5)).toBe(1);
    expect(roundGemReward(3, 5)).toBe(0);
  });
});

describe('building costs and purchases', () => {
  it('keeps the base cost for a new build and scales upgrades', () => {
    const windmill = BUILDING_BY_ID.windmill.cost;
    expect(costForLevel(windmill, 1)).toEqual({ coins: 60, wood: 8 });
    expect(costForLevel(windmill, 2)).toEqual({ coins: 40, wood: 5 });
    expect(costForLevel(windmill, 3)).toEqual({ coins: 60, wood: 10 });

    const library = BUILDING_BY_ID.library.cost;
    expect(costForLevel(library, 2)).toEqual({ coins: 75, wood: 10, stone: 10, gems: 1 });
    expect(costForLevel(library, 3)).toEqual({ coins: 115, wood: 10, stone: 10, gems: 2 });
  });

  it('blocks a locked building', () => {
    const state = { ...createDefaultState(), coins: 500, wood: 500, stone: 500, gems: 10 };
    const result = purchaseBuilding(state, BUILDING_BY_ID.farm);
    expect(result.ok).toBe(false);
    expect(result.reason).toBe('locked');
    expect(result.state).toBe(state);
  });

  it('blocks a building when resources are short', () => {
    const state = createDefaultState();
    const result = purchaseBuilding(state, BUILDING_BY_ID.windmill, { x: -7.2, z: -2.6, rotY: 0.5 });
    expect(result.ok).toBe(false);
    expect(result.reason).toBe('cost');
    expect(result.state).toBe(state);
  });

  it('needs a spot for a new building and spends nothing without one', () => {
    const state = { ...createDefaultState(), coins: 60, wood: 8 };
    const result = purchaseBuilding(state, BUILDING_BY_ID.windmill);
    expect(result.ok).toBe(false);
    expect(result.reason).toBe('spot');
    expect(result.state).toBe(state);
    expect(result.state.coins).toBe(60);
    expect(result.state.wood).toBe(8);
    expect(result.state.buildings.windmill).toBeUndefined();
  });

  it('rejects a spot outside the island and spends nothing', () => {
    const state = { ...createDefaultState(), coins: 60, wood: 8 };
    const result = purchaseBuilding(state, BUILDING_BY_ID.windmill, { x: 30, z: 0, rotY: 0 });
    expect(result.ok).toBe(false);
    expect(result.reason).toBe('spot');
    expect(result.state).toBe(state);
  });

  it('builds a windmill at a spot, spends resources, saves the spot and adds XP', () => {
    const state = { ...createDefaultState(), coins: 60, wood: 8 };
    const spot = { x: -7.2, z: -2.6, rotY: 0.5 };
    const result = purchaseBuilding(state, BUILDING_BY_ID.windmill, spot);
    expect(result.ok).toBe(true);
    expect(result.state.buildings.windmill).toBe(1);
    expect(result.state.positions.windmill).toEqual(spot);
    expect(result.state.coins).toBe(0);
    expect(result.state.wood).toBe(0);
    expect(result.state.xp).toBe(25);
    expect(townBonusPercent(result.state)).toBe(25);
  });

  it('upgrades up to level 3 and then reports the max level', () => {
    let state = { ...createDefaultState(), level: 5, coins: 9999, wood: 999, stone: 999, gems: 50 };
    const def = BUILDING_BY_ID.windmill;
    for (let i = 0; i < 3; i += 1) {
      const spot = i === 0 ? { x: -7.2, z: -2.6, rotY: 0.5 } : undefined;
      const result = purchaseBuilding(state, def, spot);
      expect(result.ok).toBe(true);
      state = result.state;
    }
    expect(state.buildings.windmill).toBe(3);
    const maxed = purchaseBuilding(state, def);
    expect(maxed.ok).toBe(false);
    expect(maxed.reason).toBe('max-level');
  });

  it('upgrades the fixed castle from level 1 without a spot and without town bonus', () => {
    let state = { ...createDefaultState(), coins: 1000, wood: 100, stone: 100, gems: 20 };
    const castle = BUILDING_BY_ID.castle;
    expect(buildingLevel(state, castle)).toBe(1);
    const first = purchaseBuilding(state, castle);
    expect(first.ok).toBe(true);
    state = first.state;
    expect(state.buildings.castle).toBe(2);
    expect(townBonusPercent(state)).toBe(20);
    expect(state.coins).toBe(1000 - 120);
    const second = purchaseBuilding(state, castle);
    expect(second.ok).toBe(true);
    expect(second.state.buildings.castle).toBe(3);
    expect(purchaseBuilding(second.state, castle).reason).toBe('max-level');
  });

  it('lists the new School and Laboratory with their unlock levels', () => {
    expect(BUILDING_BY_ID.school.unlockLevel).toBe(2);
    expect(BUILDING_BY_ID.lab.unlockLevel).toBe(4);
    expect(BUILDING_BY_ID.school.cost).toEqual({ coins: 80, wood: 8, stone: 4 });
    expect(BUILDING_BY_ID.lab.cost).toEqual({ coins: 140, wood: 12, stone: 12, gems: 1 });
  });
});
