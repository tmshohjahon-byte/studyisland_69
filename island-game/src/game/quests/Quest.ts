/** Quest data model and validation helpers. Pure data: no Three.js, DOM or storage access. */

export type QuestStatus = 'locked' | 'available' | 'active' | 'completed';

export type QuestObjectiveType = 'interact' | 'reach-location' | 'collect';
export type QuestEventType = QuestObjectiveType;

export interface QuestObjectiveDefinition {
  id: string;
  description: string;
  type: QuestObjectiveType;
  targetId: string;
  requiredAmount: number;
}

export interface QuestDefinition {
  id: string;
  title: string;
  description: string;
  objectives: QuestObjectiveDefinition[];
  /** Quest ids that must be completed before this quest becomes available. */
  prerequisites?: string[];
}

export interface QuestObjective extends QuestObjectiveDefinition {
  currentAmount: number;
  completed: boolean;
}

/** A quest with its live status and objective progress (for the panel and tracker). */
export interface Quest {
  id: string;
  title: string;
  description: string;
  prerequisites: string[];
  objectives: QuestObjective[];
  status: QuestStatus;
}

/** A real world event that can move an active quest objective. */
export interface QuestEvent {
  type: QuestObjectiveType;
  targetId: string;
  /** Amount for a collect event. Other event types always count as 1. */
  amount?: number;
}

/** Saved quest progress. Only accepted quests and finished quests are stored. */
export interface QuestProgressState {
  version: number;
  /** quest id -> objective id -> progress amount. Presence means the quest is active. */
  active: Record<string, Record<string, number>>;
  /** Completed quest ids, unique and in completion order. */
  completed: string[];
}

export const QUEST_STATUS_LABEL: Record<QuestStatus, string> = {
  locked: 'Locked',
  available: 'Available',
  active: 'Active',
  completed: 'Completed',
};

export const QUEST_OBJECTIVE_TYPES: readonly QuestObjectiveType[] = ['interact', 'reach-location', 'collect'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyText(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

/** Checks the structure of one quest definition. Returns a list of readable problems. */
export function validateQuestDefinition(raw: unknown): string[] {
  const errors: string[] = [];
  if (!isRecord(raw)) return ['Quest definition must be an object.'];
  const id = isNonEmptyText(raw.id) ? raw.id.trim() : '';
  if (!id) errors.push('Quest needs a non-empty id.');
  else if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) errors.push(`Quest id "${id}" must use lowercase letters, numbers and hyphens.`);
  if (!isNonEmptyText(raw.title)) errors.push(`Quest "${id || '?'}" needs a title.`);
  if (!isNonEmptyText(raw.description)) errors.push(`Quest "${id || '?'}" needs a description.`);

  if (raw.prerequisites !== undefined) {
    if (!Array.isArray(raw.prerequisites) || !raw.prerequisites.every((value) => isNonEmptyText(value))) {
      errors.push(`Quest "${id || '?'}" prerequisites must be a list of quest ids.`);
    }
  }

  if (!Array.isArray(raw.objectives) || raw.objectives.length === 0) {
    errors.push(`Quest "${id || '?'}" needs at least one objective.`);
    return errors;
  }
  const seen = new Set<string>();
  raw.objectives.forEach((objective, index) => {
    if (!isRecord(objective)) {
      errors.push(`Quest "${id || '?'}" objective ${index + 1} must be an object.`);
      return;
    }
    const objectiveId = isNonEmptyText(objective.id) ? objective.id.trim() : '';
    if (!objectiveId) errors.push(`Quest "${id || '?'}" objective ${index + 1} needs an id.`);
    else if (seen.has(objectiveId)) errors.push(`Quest "${id || '?'}" has duplicate objective id "${objectiveId}".`);
    else seen.add(objectiveId);
    if (!isNonEmptyText(objective.description)) {
      errors.push(`Quest "${id || '?'}" objective "${objectiveId || '?'}" needs a description.`);
    }
    if (typeof objective.type !== 'string' || !QUEST_OBJECTIVE_TYPES.includes(objective.type as QuestObjectiveType)) {
      errors.push(`Quest "${id || '?'}" objective "${objectiveId || '?'}" has an unknown type.`);
    }
    if (!isNonEmptyText(objective.targetId)) {
      errors.push(`Quest "${id || '?'}" objective "${objectiveId || '?'}" needs a targetId.`);
    }
    if (
      typeof objective.requiredAmount !== 'number' ||
      !Number.isInteger(objective.requiredAmount) ||
      objective.requiredAmount < 1
    ) {
      errors.push(`Quest "${id || '?'}" objective "${objectiveId || '?'}" needs a whole requiredAmount of 1 or more.`);
    }
  });
  return errors;
}

/** Checks structure, duplicate ids, prerequisite links and dependency cycles of a full set. */
export function validateQuestDefinitions(rawDefs: unknown): string[] {
  if (!Array.isArray(rawDefs) || rawDefs.length === 0) return ['Quest registry needs at least one quest.'];
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const raw of rawDefs) {
    errors.push(...validateQuestDefinition(raw));
    if (isRecord(raw) && isNonEmptyText(raw.id)) {
      const id = raw.id.trim();
      if (ids.has(id)) errors.push(`Duplicate quest id "${id}".`);
      ids.add(id);
    }
  }

  const prerequisites = new Map<string, string[]>();
  for (const raw of rawDefs) {
    if (!isRecord(raw) || !isNonEmptyText(raw.id)) continue;
    const id = raw.id.trim();
    const list = Array.isArray(raw.prerequisites)
      ? raw.prerequisites.filter((value): value is string => typeof value === 'string')
      : [];
    const unique = [...new Set(list)];
    if (unique.length !== list.length) errors.push(`Quest "${id}" lists the same prerequisite twice.`);
    for (const prerequisite of unique) {
      if (prerequisite === id) errors.push(`Quest "${id}" cannot require itself.`);
      else if (!ids.has(prerequisite)) errors.push(`Quest "${id}" requires unknown quest "${prerequisite}".`);
    }
    prerequisites.set(id, unique);
  }

  // Cycle detection (depth-first search with three colours).
  const state = new Map<string, 'visiting' | 'done'>();
  const visit = (id: string): boolean => {
    const current = state.get(id);
    if (current === 'visiting') return true;
    if (current === 'done') return false;
    state.set(id, 'visiting');
    for (const prerequisite of prerequisites.get(id) ?? []) {
      if (prerequisites.has(prerequisite) && visit(prerequisite)) return true;
    }
    state.set(id, 'done');
    return false;
  };
  for (const id of prerequisites.keys()) {
    if (visit(id)) {
      errors.push(`Quest "${id}" is part of a prerequisite cycle.`);
      break;
    }
  }
  return errors;
}

/** True when the value is one of the supported objective types. */
export function isQuestObjectiveType(value: unknown): value is QuestObjectiveType {
  return typeof value === 'string' && QUEST_OBJECTIVE_TYPES.includes(value as QuestObjectiveType);
}

export { isRecord as isQuestRecord };
