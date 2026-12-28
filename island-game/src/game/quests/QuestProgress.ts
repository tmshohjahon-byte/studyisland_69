import { QUEST_SAVE_KEY, QUEST_SAVE_VERSION } from '@/core/balance';
import { browserStorage, type StorageLike } from '@/core/storage';
import { isQuestRecord, type QuestDefinition, type QuestProgressState } from './Quest';

/** Empty quest progress for a new student. */
export function createEmptyQuestProgress(): QuestProgressState {
  return { version: QUEST_SAVE_VERSION, active: {}, completed: [] };
}

function clampCount(value: unknown, required: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  return Math.min(required, Math.max(0, Math.floor(value)));
}

/**
 * Turns saved quest data of any shape into safe progress. Unknown quests, unknown objectives,
 * duplicates and malformed values are dropped. Active quests whose prerequisites are not
 * completed fall back to locked, and an active quest with every objective done becomes completed.
 */
export function sanitizeQuestProgress(raw: unknown, defs: readonly QuestDefinition[]): QuestProgressState {
  const empty = createEmptyQuestProgress();
  if (!isQuestRecord(raw)) return empty;
  const byId = new Map(defs.map((def) => [def.id, def]));

  const completed: string[] = [];
  if (Array.isArray(raw.completed)) {
    for (const value of raw.completed) {
      if (typeof value !== 'string' || !byId.has(value) || completed.includes(value)) continue;
      completed.push(value);
    }
  }

  const completedSet = new Set(completed);
  const active: Record<string, Record<string, number>> = {};
  if (isQuestRecord(raw.active)) {
    for (const def of defs) {
      if (completedSet.has(def.id)) continue;
      const rawCounts = raw.active[def.id];
      if (!isQuestRecord(rawCounts)) continue;
      const prerequisitesDone = (def.prerequisites ?? []).every((id) => completedSet.has(id));
      if (!prerequisitesDone) continue;
      const counts: Record<string, number> = {};
      let allDone = def.objectives.length > 0;
      for (const objective of def.objectives) {
        const amount = clampCount(rawCounts[objective.id], objective.requiredAmount);
        counts[objective.id] = amount;
        if (amount < objective.requiredAmount) allDone = false;
      }
      if (allDone) {
        completed.push(def.id);
        completedSet.add(def.id);
      } else {
        active[def.id] = counts;
      }
    }
  }

  return { version: QUEST_SAVE_VERSION, active, completed };
}

/** Reads quest progress from local storage. Broken data never stops the game. */
export function loadQuestProgress(
  defs: readonly QuestDefinition[],
  storage: StorageLike | null = browserStorage(),
): QuestProgressState {
  if (!storage) return createEmptyQuestProgress();
  try {
    const raw = storage.getItem(QUEST_SAVE_KEY);
    if (!raw) return createEmptyQuestProgress();
    return sanitizeQuestProgress(JSON.parse(raw) as unknown, defs);
  } catch (error) {
    console.warn('Saved quest progress could not be read. Quests start fresh.', error);
    return createEmptyQuestProgress();
  }
}

/** Saves quest progress under its own key, so the island save stays untouched. */
export function saveQuestProgress(
  progress: QuestProgressState,
  storage: StorageLike | null = browserStorage(),
): void {
  if (!storage) return;
  try {
    storage.setItem(QUEST_SAVE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn('Quest progress could not be saved.', error);
  }
}

/** Deletes only the quest progress key and returns fresh progress. */
export function resetQuestProgress(storage: StorageLike | null = browserStorage()): QuestProgressState {
  try {
    storage?.removeItem(QUEST_SAVE_KEY);
  } catch (error) {
    console.warn('Saved quest progress could not be deleted.', error);
  }
  return createEmptyQuestProgress();
}
