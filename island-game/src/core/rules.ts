import {
  ANSWER_BASE_COINS,
  ANSWER_WOOD,
  ANSWER_XP,
  BUILDING_BONUS_PERCENT,
  BUILD_XP,
  FIXED_STRUCTURE_COUNT,
  GOOD_ROUND_GEMS,
  GOOD_ROUND_MIN_CORRECT,
  LEVEL_UP_COINS,
  LEVEL_UP_GEMS,
  MAX_BUILDING_LEVEL,
  PERFECT_ROUND_GEMS,
  PRACTICE_COIN_FACTOR,
  PRACTICE_XP_FACTOR,
  STONE_EVERY,
  STREAK_BONUS_COINS,
  STREAK_BONUS_MAX_STEPS,
  XP_BASE,
  XP_LEVEL_STEP,
} from './balance';
import type {
  AnswerScore,
  BuildingDef,
  BuildingId,
  CorrectAnswerResult,
  Cost,
  DecorDef,
  DecorPurchaseResult,
  GameState,
  LearningEntry,
  PurchaseResult,
  ResourceKey,
  Resources,
  Spot,
} from './types';

const RESOURCE_KEYS: readonly ResourceKey[] = ['coins', 'wood', 'stone', 'gems'];

/** Fixed buildings that exist from the start and give no town bonus. */
const NO_BONUS_IDS: readonly BuildingId[] = ['castle'];

/** XP needed to move from this level to the next level. */
export function xpForLevel(level: number): number {
  if (!Number.isInteger(level) || level < 1) {
    throw new RangeError(`Level must be a positive integer. Got: ${level}`);
  }
  return XP_BASE + (level - 1) * XP_LEVEL_STEP;
}

/** Number of placed buildings on the island (level 1 or higher). */
export function builtCount(state: GameState): number {
  return (Object.keys(state.buildings) as BuildingId[]).filter(
    (id) => !NO_BONUS_IDS.includes(id) && (state.buildings[id] ?? 0) > 0,
  ).length;
}

/** Coin bonus in percent: each fixed structure and each built building adds +5%. */
export function townBonusPercent(state: GameState): number {
  return (FIXED_STRUCTURE_COUNT + builtCount(state)) * BUILDING_BONUS_PERCENT;
}

/** Current level of a building (fixed buildings start at their base level). */
export function buildingLevel(state: GameState, def: BuildingDef): number {
  return state.buildings[def.id] ?? def.baseLevel ?? 0;
}

/** Adds XP and applies every level up. Returns a new state. */
export function grantXp(state: GameState, amount: number): { state: GameState; levelsGained: number } {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError(`XP amount must be 0 or more. Got: ${amount}`);
  }
  let level = state.level;
  let xp = state.xp + amount;
  let levelsGained = 0;
  while (xp >= xpForLevel(level)) {
    xp -= xpForLevel(level);
    level += 1;
    levelsGained += 1;
  }
  return {
    state: {
      ...state,
      level,
      xp,
      totalXp: state.totalXp + amount,
      coins: state.coins + levelsGained * LEVEL_UP_COINS,
      gems: state.gems + levelsGained * LEVEL_UP_GEMS,
    },
    levelsGained,
  };
}

/** Reward for one correct answer. The streak and the town bonus raise the coins. */
export function scoreCorrectAnswer(state: GameState, streak: number, correctInRound: number): AnswerScore {
  const steps = Math.min(STREAK_BONUS_MAX_STEPS, Math.max(0, Math.floor(streak) - 1));
  const base = ANSWER_BASE_COINS + steps * STREAK_BONUS_COINS;
  const coins = Math.round(base * (1 + townBonusPercent(state) / 100));
  const stone = correctInRound > 0 && correctInRound % STONE_EVERY === 0 ? 1 : 0;
  return { coins, wood: ANSWER_WOOD, stone, xp: ANSWER_XP };
}

/**
 * Applies one correct answer for a question: streak, learning progress, resources and XP.
 * A question answered correctly for the first time pays the full reward. A question
 * already answered correctly before pays a practice reward (reduced coins and XP, no materials).
 */
export function applyCorrectAnswer(state: GameState, questionId: string, correctInRound: number): CorrectAnswerResult {
  const previous: LearningEntry = state.learning[questionId] ?? { correct: 0, wrong: 0 };
  const practice = previous.correct > 0;
  const streak = state.streak + 1;
  const full = scoreCorrectAnswer(state, streak, correctInRound);
  const score: AnswerScore = practice
    ? {
        coins: Math.round(full.coins * PRACTICE_COIN_FACTOR),
        wood: 0,
        stone: 0,
        xp: Math.round(full.xp * PRACTICE_XP_FACTOR),
      }
    : full;
  const withResources: GameState = {
    ...state,
    streak,
    bestStreak: Math.max(state.bestStreak, streak),
    totalAnswered: state.totalAnswered + 1,
    totalCorrect: state.totalCorrect + 1,
    coins: state.coins + score.coins,
    wood: state.wood + score.wood,
    stone: state.stone + score.stone,
    learning: {
      ...state.learning,
      [questionId]: { correct: previous.correct + 1, wrong: previous.wrong },
    },
  };
  const { state: next } = grantXp(withResources, score.xp);
  return { state: next, score, practice, newCorrect: !practice };
}

/** Applies one wrong answer: the streak breaks and the question counts as wrong. */
export function applyWrongAnswer(state: GameState, questionId?: string): GameState {
  const previous: LearningEntry = questionId ? state.learning[questionId] ?? { correct: 0, wrong: 0 } : { correct: 0, wrong: 0 };
  return {
    ...state,
    streak: 0,
    totalAnswered: state.totalAnswered + 1,
    learning: questionId
      ? { ...state.learning, [questionId]: { correct: previous.correct, wrong: previous.wrong + 1 } }
      : state.learning,
  };
}

/**
 * Gems at the end of a round. Only first-time correct answers count, so repeating
 * mastered questions pays practice rewards but no round gems.
 */
export function roundGemReward(correct: number, total: number, newCorrect: number = correct): number {
  if (total > 0 && correct >= total && newCorrect >= total) return PERFECT_ROUND_GEMS;
  if (newCorrect >= GOOD_ROUND_MIN_CORRECT) return GOOD_ROUND_GEMS;
  return 0;
}

/** True when the resources cover every part of the cost. */
export function canAfford(state: Resources, cost: Cost): boolean {
  return RESOURCE_KEYS.every((key) => state[key] >= (cost[key] ?? 0));
}

/**
 * Cost of the next level of a building.
 * Level 1 (new build) uses the base cost. Level 2 costs 60% of the base.
 * Level 3 costs 95% of the base. Coin, wood and stone costs round up to 5.
 */
export function costForLevel(base: Cost, targetLevel: number): Cost {
  if (targetLevel <= 1) return { ...base };
  const factor = targetLevel === 2 ? 0.6 : 0.95;
  const cost: Cost = {};
  for (const key of ['coins', 'wood', 'stone'] as const) {
    const amount = base[key];
    if (amount) cost[key] = Math.ceil((amount * factor) / 5) * 5;
  }
  if (base.gems) cost.gems = targetLevel === 2 ? base.gems : base.gems + 1;
  return cost;
}

/** Why the next level of this building cannot be bought right now, or null when it can. */
export function purchaseBlocker(state: GameState, def: BuildingDef): 'locked' | 'max-level' | 'cost' | null {
  if (state.level < def.unlockLevel) return 'locked';
  const current = buildingLevel(state, def);
  if (current >= MAX_BUILDING_LEVEL) return 'max-level';
  if (!canAfford(state, costForLevel(def.cost, current + 1))) return 'cost';
  return null;
}

/**
 * Builds the next level of a building, or explains why it is not possible.
 * A new building needs a spot (position) on the island. Fixed buildings need no spot.
 * Resources are spent only when the purchase succeeds.
 */
export function purchaseBuilding(state: GameState, def: BuildingDef, position?: Spot): PurchaseResult {
  const current = buildingLevel(state, def);
  if (state.level < def.unlockLevel) {
    return { ok: false, state, reason: 'locked', levelsGained: 0 };
  }
  if (current >= MAX_BUILDING_LEVEL) {
    return { ok: false, state, reason: 'max-level', levelsGained: 0 };
  }
  const level = current + 1;
  const cost = costForLevel(def.cost, level);
  const needsSpot = !def.fixed && current === 0;
  if (needsSpot) {
    if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.z) || !Number.isFinite(position.rotY)) {
      return { ok: false, state, reason: 'spot', cost, levelsGained: 0 };
    }
    if (position.x > 17 || position.x < -17 || position.z > 17 || position.z < -17) {
      return { ok: false, state, reason: 'spot', cost, levelsGained: 0 };
    }
  }
  if (!canAfford(state, cost)) {
    return { ok: false, state, reason: 'cost', cost, levelsGained: 0 };
  }
  const spent: GameState = {
    ...state,
    coins: state.coins - (cost.coins ?? 0),
    wood: state.wood - (cost.wood ?? 0),
    stone: state.stone - (cost.stone ?? 0),
    gems: state.gems - (cost.gems ?? 0),
    buildings: { ...state.buildings, [def.id]: level },
    positions: position && needsSpot ? { ...state.positions, [def.id]: { ...position } } : state.positions,
  };
  const { state: next, levelsGained } = grantXp(spent, BUILD_XP);
  return { ok: true, state: next, cost, levelsGained };
}

/**
 * Places a decoration item (tree, lamp, bench, flower bed) at a spot.
 * Decorations give no town bonus and no XP. Resources are spent only on success.
 */
export function purchaseDecor(state: GameState, def: DecorDef, position?: Spot): DecorPurchaseResult {
  if (state.level < def.unlockLevel) {
    return { ok: false, state, reason: 'locked' };
  }
  if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.z) || !Number.isFinite(position.rotY)) {
    return { ok: false, state, reason: 'spot', cost: { ...def.cost } };
  }
  if (position.x > 17 || position.x < -17 || position.z > 17 || position.z < -17) {
    return { ok: false, state, reason: 'spot', cost: { ...def.cost } };
  }
  if (!canAfford(state, def.cost)) {
    return { ok: false, state, reason: 'cost', cost: { ...def.cost } };
  }
  const spent: GameState = {
    ...state,
    coins: state.coins - (def.cost.coins ?? 0),
    wood: state.wood - (def.cost.wood ?? 0),
    stone: state.stone - (def.cost.stone ?? 0),
    gems: state.gems - (def.cost.gems ?? 0),
    decorations: {
      ...state.decorations,
      [def.id]: [...(state.decorations[def.id] ?? []), { ...position }],
    },
  };
  return { ok: true, state: spent, cost: { ...def.cost } };
}
