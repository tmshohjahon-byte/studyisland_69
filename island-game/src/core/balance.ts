/** Game balance values. Shared numbers match the legacy 2D game (game.js). */

export const ANSWER_XP = 10;
export const BUILD_XP = 25;
export const ANSWER_BASE_COINS = 15;
export const STREAK_BONUS_COINS = 5;
export const STREAK_BONUS_MAX_STEPS = 3;
export const ANSWER_WOOD = 1;
export const STONE_EVERY = 2;

/** Practice reward (question already answered correctly before): share of the normal reward. */
export const PRACTICE_COIN_FACTOR = 0.5;
export const PRACTICE_XP_FACTOR = 0.5;

export const PERFECT_ROUND_GEMS = 2;
export const GOOD_ROUND_MIN_CORRECT = 4;
export const GOOD_ROUND_GEMS = 1;

/** Coins bonus in percent for each built structure. */
export const BUILDING_BONUS_PERCENT = 5;
/** Fixed structures that give the town bonus from the start (castle, fountain, old house, deck). */
export const FIXED_STRUCTURE_COUNT = 4;

export const LEVEL_UP_COINS = 40;
export const LEVEL_UP_GEMS = 1;

export const XP_BASE = 60;
export const XP_LEVEL_STEP = 35;

export const MAX_BUILDING_LEVEL = 3;

/** Extra space kept between two placed buildings (world units). */
export const PLACEMENT_GAP = 0.05;

export const ROUND_SIZE = 5;

/** Number of tutorial steps. The value TUTORIAL_STEPS means "tutorial done". */
export const TUTORIAL_STEPS = 4;

export const START_RESOURCES = { coins: 45, wood: 6, stone: 2, gems: 0 } as const;

/** Save schema version written by this build. Older saves are upgraded by sanitizeState. */
export const SAVE_VERSION = 2;
export const SAVE_KEY = 'study-island-3d-v1';
/** Imported question bank (from the teacher platform) is kept apart from player progress. */
export const QUESTION_BANK_KEY = 'study-island-questions-v1';
/** Quest progress (Game Phase 1) has its own versioned key, apart from the island save. */
export const QUEST_SAVE_VERSION = 1;
export const QUEST_SAVE_KEY = 'study-island-quests-v1';
/** Learning progress (Game Phase 2) has its own versioned key, apart from the island and quest saves. */
export const LEARNING_SAVE_VERSION = 1;
export const LEARNING_SAVE_KEY = 'study-island-learning-v1';
