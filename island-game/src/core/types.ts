export type ResourceKey = 'coins' | 'wood' | 'stone' | 'gems';
export type Resources = Record<ResourceKey, number>;
export type Cost = Partial<Record<ResourceKey, number>>;

export type BuildingId =
  | 'windmill'
  | 'garden'
  | 'cottage'
  | 'school'
  | 'farm'
  | 'lumberyard'
  | 'library'
  | 'mine'
  | 'lab'
  | 'workshop'
  | 'watchtower'
  | 'academy'
  | 'observatory'
  | 'castle';

export type DecorId = 'tree' | 'lamp' | 'bench' | 'flowerbed';

/** A placed building or decoration: island position and facing. */
export interface Spot {
  x: number;
  z: number;
  rotY: number;
}

export interface BuildingDef {
  id: BuildingId;
  name: string;
  desc: string;
  cost: Cost;
  unlockLevel: number;
  /** Suggested site on the island (marker, default position). */
  plot: Spot;
  /** Footprint radius used for placement and overlap checks. */
  radius: number;
  /** Fixed buildings exist from the start and cannot be moved. */
  fixed?: boolean;
  /** Level a fixed building starts at. */
  baseLevel?: number;
  /** Short note for level 1, 2 and 3 shown in the info panel. */
  levelNotes: [string, string, string];
}

/** Placeable decoration item (tree, lamp, bench, flower bed). */
export interface DecorDef {
  id: DecorId;
  name: string;
  desc: string;
  cost: Cost;
  unlockLevel: number;
  radius: number;
  /** Search origin for a free spot. */
  plot: Spot;
}

export interface Topic {
  id: string;
  name: string;
}

export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionType = 'multiple-choice' | 'true-false' | 'short-answer';

export interface Question {
  id: string;
  topic: string;
  type: QuestionType;
  difficulty: Difficulty;
  text: string;
  choices: string[];
  answer: number;
  why: string;
  source?: string;
}

/** Learning progress for one question. */
export interface LearningEntry {
  correct: number;
  wrong: number;
}

/** Question id -> learning progress. */
export type LearningState = Record<string, LearningEntry>;

export interface GameSettings {
  reducedMotion: boolean;
}

/** Saved progress of one student. */
export interface GameState extends Resources {
  version: number;
  level: number;
  xp: number;
  totalXp: number;
  /** Building id -> built level (1..3). A missing id is not built. */
  buildings: Partial<Record<BuildingId, number>>;
  /** Building id -> placed spot. Missing spot means "use the suggested site". */
  positions: Partial<Record<BuildingId, Spot>>;
  /** Decoration id -> placed spots. */
  decorations: Partial<Record<DecorId, Spot[]>>;
  /** Subject chosen for study rounds ('mixed' = all subjects). */
  topic: string;
  learning: LearningState;
  /** Tutorial step reached (TUTORIAL_STEPS means the tutorial is done). */
  tutorialStep: number;
  settings: GameSettings;
  totalAnswered: number;
  totalCorrect: number;
  streak: number;
  bestStreak: number;
}

export interface AnswerScore {
  coins: number;
  wood: number;
  stone: number;
  xp: number;
}

export interface CorrectAnswerResult {
  state: GameState;
  score: AnswerScore;
  /** True when this question was answered correctly before (practice reward). */
  practice: boolean;
  /** True when this is the first correct answer for the question. */
  newCorrect: boolean;
}

export type BuildFailure = 'locked' | 'max-level' | 'cost' | 'spot';

export interface PurchaseResult {
  ok: boolean;
  state: GameState;
  reason?: BuildFailure;
  cost?: Cost;
  levelsGained: number;
}

export interface DecorPurchaseResult {
  ok: boolean;
  state: GameState;
  reason?: BuildFailure;
  cost?: Cost;
}
