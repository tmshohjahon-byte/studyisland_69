import { MAX_BUILDING_LEVEL, SAVE_KEY, SAVE_VERSION, START_RESOURCES, TUTORIAL_STEPS } from './balance';
import { TOPIC_IDS } from './questionBank';
import type { BuildingId, DecorId, GameState, LearningState, Spot } from './types';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const BUILDING_IDS: readonly BuildingId[] = [
  'windmill',
  'garden',
  'cottage',
  'school',
  'farm',
  'lumberyard',
  'library',
  'mine',
  'lab',
  'workshop',
  'watchtower',
  'academy',
  'observatory',
  'castle',
];

const DECOR_IDS: readonly DecorId[] = ['tree', 'lamp', 'bench', 'flowerbed'];

const TOPIC_ALL: readonly string[] = ['mixed', ...TOPIC_IDS];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function toCount(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, value) : fallback;
}

function toWhole(value: number): number {
  return Math.max(0, Math.floor(value));
}

function toSpot(value: unknown): Spot | null {
  if (!isRecord(value)) return null;
  const { x, z, rotY } = value;
  if (typeof x !== 'number' || typeof z !== 'number' || typeof rotY !== 'number') return null;
  if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(rotY)) return null;
  if (Math.abs(x) > 17 || Math.abs(z) > 17) return null;
  return { x, z, rotY };
}

/** A new student on a fresh island. */
export function createDefaultState(): GameState {
  return {
    version: SAVE_VERSION,
    level: 1,
    xp: 0,
    totalXp: 0,
    ...START_RESOURCES,
    buildings: {},
    positions: {},
    decorations: {},
    topic: 'mixed',
    learning: {},
    tutorialStep: 0,
    settings: { reducedMotion: false },
    totalAnswered: 0,
    totalCorrect: 0,
    streak: 0,
    bestStreak: 0,
  };
}

function sanitizeLearning(raw: unknown): LearningState {
  const learning: LearningState = {};
  if (!isRecord(raw)) return learning;
  for (const id of Object.keys(raw)) {
    if (id.trim() === '') continue;
    const entry = raw[id];
    if (!isRecord(entry)) continue;
    const correct = toWhole(toCount(entry.correct, 0));
    const wrong = toWhole(toCount(entry.wrong, 0));
    if (correct > 0 || wrong > 0) learning[id] = { correct, wrong };
  }
  return learning;
}

/** Turns saved data of any shape or version into a valid game state. */
export function sanitizeState(raw: unknown): GameState {
  const base = createDefaultState();
  if (!isRecord(raw)) return base;

  const buildings: Partial<Record<BuildingId, number>> = {};
  if (isRecord(raw.buildings)) {
    for (const id of BUILDING_IDS) {
      const value = raw.buildings[id];
      if (typeof value === 'number' && Number.isFinite(value)) {
        const level = Math.min(MAX_BUILDING_LEVEL, Math.floor(value));
        if (level > 0) buildings[id] = level;
      }
    }
  }

  const positions: Partial<Record<BuildingId, Spot>> = {};
  if (isRecord(raw.positions)) {
    for (const id of BUILDING_IDS) {
      if (id === 'castle') continue;
      const spot = toSpot(raw.positions[id]);
      if (spot && (buildings[id] ?? 0) > 0) positions[id] = spot;
    }
  }

  const decorations: Partial<Record<DecorId, Spot[]>> = {};
  if (isRecord(raw.decorations)) {
    for (const id of DECOR_IDS) {
      const list = raw.decorations[id];
      if (!Array.isArray(list)) continue;
      const spots: Spot[] = [];
      for (const item of list) {
        const spot = toSpot(item);
        if (spot) spots.push(spot);
      }
      if (spots.length > 0) decorations[id] = spots;
    }
  }

  const level = Math.max(1, Math.floor(toCount(raw.level, base.level)));
  const totalAnswered = toCount(raw.totalAnswered, base.totalAnswered);
  const hasProgress = level > 1 || totalAnswered > 0 || Object.keys(buildings).length > 0;

  let tutorialStep = 0;
  if (typeof raw.tutorialStep === 'number' && Number.isFinite(raw.tutorialStep)) {
    tutorialStep = Math.min(TUTORIAL_STEPS, Math.max(0, Math.floor(raw.tutorialStep)));
  } else if (hasProgress) {
    // Saves from before the tutorial existed do not show it again.
    tutorialStep = TUTORIAL_STEPS;
  }

  const settingsRaw = isRecord(raw.settings) ? raw.settings : {};
  const settings = { reducedMotion: settingsRaw.reducedMotion === true };

  return {
    version: SAVE_VERSION,
    level,
    xp: toCount(raw.xp, base.xp),
    totalXp: toCount(raw.totalXp, base.totalXp),
    coins: toCount(raw.coins, base.coins),
    wood: toCount(raw.wood, base.wood),
    stone: toCount(raw.stone, base.stone),
    gems: toCount(raw.gems, base.gems),
    buildings,
    positions,
    decorations,
    topic: typeof raw.topic === 'string' && TOPIC_ALL.includes(raw.topic) ? raw.topic : 'mixed',
    learning: sanitizeLearning(raw.learning),
    tutorialStep,
    settings,
    totalAnswered,
    totalCorrect: toCount(raw.totalCorrect, base.totalCorrect),
    streak: toCount(raw.streak, base.streak),
    bestStreak: toCount(raw.bestStreak, base.bestStreak),
  };
}

/** The browser local storage, or null when it is blocked. */
export function browserStorage(): StorageLike | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch (error) {
    console.warn('Local storage is not available.', error);
    return null;
  }
}

export function loadState(storage: StorageLike | null = browserStorage()): GameState {
  if (!storage) return createDefaultState();
  try {
    const raw = storage.getItem(SAVE_KEY);
    if (!raw) return createDefaultState();
    return sanitizeState(JSON.parse(raw) as unknown);
  } catch (error) {
    console.warn('Saved island data could not be read. A new island starts.', error);
    return createDefaultState();
  }
}

export function saveState(state: GameState, storage: StorageLike | null = browserStorage()): void {
  if (!storage) return;
  try {
    storage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('The island could not be saved.', error);
  }
}

export function resetState(storage: StorageLike | null = browserStorage()): GameState {
  try {
    storage?.removeItem(SAVE_KEY);
  } catch (error) {
    console.warn('The saved island could not be deleted.', error);
  }
  return createDefaultState();
}
