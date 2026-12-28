import {
  QUEST_STATUS_LABEL,
  type Quest,
  type QuestDefinition,
  type QuestEvent,
  type QuestEventType,
  type QuestObjective,
  type QuestProgressState,
  type QuestStatus,
} from './Quest';
import { allObjectivesComplete, applyEventToObjective, createObjectives } from './QuestObjectives';
import { createEmptyQuestProgress } from './QuestProgress';

export type AcceptFailure = 'unknown' | 'locked' | 'active' | 'completed';

export interface AcceptResult {
  ok: boolean;
  reason?: AcceptFailure;
  quest: Quest | null;
}

export interface ObjectiveCompletedNotice {
  questId: string;
  questTitle: string;
  objectiveId: string;
  description: string;
  currentAmount: number;
  requiredAmount: number;
}

export interface QuestCompletedNotice {
  questId: string;
  questTitle: string;
  unlocked: Array<{ id: string; title: string }>;
}

export interface QuestEventResult {
  changed: boolean;
  objectiveCompleted: ObjectiveCompletedNotice[];
  questCompleted: QuestCompletedNotice[];
}

/**
 * Quest lifecycle manager: locked -> available -> active -> completed.
 * It is event driven and has no per-frame work. Storage is handled by the caller.
 */
export class QuestManager {
  private readonly defs: QuestDefinition[];
  private readonly byId = new Map<string, QuestDefinition>();
  private progress: QuestProgressState;

  constructor(defs: readonly QuestDefinition[], progress: QuestProgressState = createEmptyQuestProgress()) {
    this.defs = [...defs];
    for (const def of this.defs) this.byId.set(def.id, def);
    this.progress = sanitizeFor(this.defs, progress);
  }

  /** Current saved-shape progress (deep copy, safe to persist). */
  progressState(): QuestProgressState {
    const active: Record<string, Record<string, number>> = {};
    for (const [questId, counts] of Object.entries(this.progress.active)) active[questId] = { ...counts };
    return { version: this.progress.version, active, completed: [...this.progress.completed] };
  }

  reset(): void {
    this.progress = createEmptyQuestProgress();
  }

  statusOf(questId: string): QuestStatus | null {
    const def = this.byId.get(questId);
    if (!def) return null;
    if (this.progress.completed.includes(def.id)) return 'completed';
    if (Object.prototype.hasOwnProperty.call(this.progress.active, def.id)) return 'active';
    const prerequisites = def.prerequisites ?? [];
    return prerequisites.every((id) => this.progress.completed.includes(id)) ? 'available' : 'locked';
  }

  /** One quest with live status and objectives, or null for an unknown id. */
  quest(questId: string): Quest | null {
    const def = this.byId.get(questId);
    if (!def) return null;
    const status = this.statusOf(questId) ?? 'locked';
    let objectives: QuestObjective[];
    if (status === 'completed') objectives = createObjectives(def, {}, true);
    else if (status === 'active') objectives = createObjectives(def, this.progress.active[def.id] ?? {});
    else objectives = createObjectives(def);
    return {
      id: def.id,
      title: def.title,
      description: def.description,
      prerequisites: [...(def.prerequisites ?? [])],
      objectives,
      status,
    };
  }

  /** All quests in registry order. */
  snapshot(): Quest[] {
    return this.defs.map((def) => this.quest(def.id)).filter((quest): quest is Quest => quest !== null);
  }

  /** Active quests only (used by the compact HUD tracker). */
  activeQuests(): Quest[] {
    return this.snapshot().filter((quest) => quest.status === 'active');
  }

  /** World targets that need a marker right now (available and active quests only). */
  markersNeeded(): string[] {
    const targets = new Set<string>();
    for (const quest of this.snapshot()) {
      if (quest.status !== 'available' && quest.status !== 'active') continue;
      for (const objective of quest.objectives) targets.add(objective.targetId);
    }
    return [...targets];
  }

  /** True when an event would move any active objective. */
  canProgress(event: QuestEvent): boolean {
    if (!isValidEvent(event)) return false;
    for (const questId of Object.keys(this.progress.active)) {
      const def = this.byId.get(questId);
      if (!def) continue;
      if (def.objectives.some((objective) => objective.type === event.type && objective.targetId === event.targetId)) {
        const objectives = createObjectives(def, this.progress.active[questId] ?? {});
        if (objectives.some((objective) => !objective.completed && objective.type === event.type && objective.targetId === event.targetId)) {
          return true;
        }
      }
    }
    return false;
  }

  /** Accepts an available quest. Locked, active, completed and unknown quests are rejected. */
  accept(questId: string): AcceptResult {
    const status = this.statusOf(questId);
    if (status === null) return { ok: false, reason: 'unknown', quest: null };
    if (status === 'completed') return { ok: false, reason: 'completed', quest: this.quest(questId) };
    if (status === 'active') return { ok: false, reason: 'active', quest: this.quest(questId) };
    if (status === 'locked') return { ok: false, reason: 'locked', quest: this.quest(questId) };
    const def = this.byId.get(questId)!;
    const counts: Record<string, number> = {};
    for (const objective of def.objectives) counts[objective.id] = 0;
    this.progress.active[questId] = counts;
    return { ok: true, quest: this.quest(questId) };
  }

  /**
   * Applies one real world event to every matching active objective. When all objectives of a
   * quest are done, the quest becomes completed once and any quest that now has its
   * prerequisites met is reported as unlocked.
   */
  handleEvent(event: QuestEvent): QuestEventResult {
    const result: QuestEventResult = { changed: false, objectiveCompleted: [], questCompleted: [] };
    if (!isValidEvent(event)) return result;
    const lockedBefore = new Set(
      this.defs.filter((def) => this.statusOf(def.id) === 'locked').map((def) => def.id),
    );

    for (const def of this.defs) {
      if (!Object.prototype.hasOwnProperty.call(this.progress.active, def.id)) continue;
      const counts = this.progress.active[def.id]!;
      const objectives = createObjectives(def, counts);
      let questChanged = false;
      for (const objective of objectives) {
        const wasComplete = objective.completed;
        if (applyEventToObjective(objective, event)) {
          questChanged = true;
          result.changed = true;
          counts[objective.id] = objective.currentAmount;
        }
        if (!wasComplete && objective.completed) {
          result.objectiveCompleted.push({
            questId: def.id,
            questTitle: def.title,
            objectiveId: objective.id,
            description: objective.description,
            currentAmount: objective.currentAmount,
            requiredAmount: objective.requiredAmount,
          });
        }
      }
      if (!questChanged) continue;
      if (allObjectivesComplete(objectives)) {
        delete this.progress.active[def.id];
        if (!this.progress.completed.includes(def.id)) this.progress.completed.push(def.id);
        const unlocked: Array<{ id: string; title: string }> = [];
        for (const other of this.defs) {
          if (lockedBefore.has(other.id) && this.statusOf(other.id) === 'available') {
            unlocked.push({ id: other.id, title: other.title });
          }
        }
        result.questCompleted.push({ questId: def.id, questTitle: def.title, unlocked });
      }
    }
    return result;
  }

  /** Saved progress for a snapshot (helper for checks and tests). */
  statusLabels(): Record<string, string> {
    const labels: Record<string, string> = {};
    for (const quest of this.snapshot()) labels[quest.id] = QUEST_STATUS_LABEL[quest.status];
    return labels;
  }

  /** Highest collect progress for one target across all quests (world crystal restore). */
  collectedCount(targetId: string): number {
    let count = 0;
    for (const quest of this.snapshot()) {
      for (const objective of quest.objectives) {
        if (objective.type === 'collect' && objective.targetId === targetId) {
          count = Math.max(count, objective.currentAmount);
        }
      }
    }
    return count;
  }
}

function isValidEvent(event: QuestEvent): boolean {
  if (!event || typeof event !== 'object') return false;
  const types: QuestEventType[] = ['interact', 'reach-location', 'collect'];
  if (!types.includes(event.type)) return false;
  if (typeof event.targetId !== 'string' || event.targetId.trim() === '') return false;
  if (event.amount !== undefined && (typeof event.amount !== 'number' || !Number.isFinite(event.amount))) return false;
  return true;
}

/** Re-checks progress passed to the constructor against the current definitions. */
function sanitizeFor(defs: readonly QuestDefinition[], progress: QuestProgressState): QuestProgressState {
  const byId = new Map(defs.map((def) => [def.id, def]));
  const completed: string[] = [];
  for (const id of progress.completed) {
    if (byId.has(id) && !completed.includes(id)) completed.push(id);
  }
  const active: Record<string, Record<string, number>> = {};
  for (const def of defs) {
    if (completed.includes(def.id)) continue;
    const raw = progress.active[def.id];
    if (!raw) continue;
    if (!(def.prerequisites ?? []).every((id) => completed.includes(id))) continue;
    const counts: Record<string, number> = {};
    let allDone = def.objectives.length > 0;
    for (const objective of def.objectives) {
      const value = raw[objective.id];
      const amount =
        typeof value === 'number' && Number.isFinite(value)
          ? Math.min(objective.requiredAmount, Math.max(0, Math.floor(value)))
          : 0;
      counts[objective.id] = amount;
      if (amount < objective.requiredAmount) allDone = false;
    }
    if (allDone) completed.push(def.id);
    else active[def.id] = counts;
  }
  return { version: progress.version, active, completed };
}
