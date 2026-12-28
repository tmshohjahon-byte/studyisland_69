import type {
  QuestDefinition,
  QuestEvent,
  QuestObjective,
  QuestObjectiveDefinition,
} from './Quest';

/** Creates objectives with zero progress (or saved amounts, clamped to the required amount). */
export function createObjectives(
  def: QuestDefinition,
  counts: Record<string, number> = {},
  forceComplete = false,
): QuestObjective[] {
  return def.objectives.map((objective) => {
    const raw = counts[objective.id];
    const safe = typeof raw === 'number' && Number.isFinite(raw) ? Math.max(0, Math.floor(raw)) : 0;
    const currentAmount = forceComplete
      ? objective.requiredAmount
      : Math.min(objective.requiredAmount, safe);
    return {
      ...objective,
      currentAmount,
      completed: currentAmount >= objective.requiredAmount,
    };
  });
}

/** True when an objective matches the event and still needs progress. */
export function objectiveMatchesEvent(objective: QuestObjective, event: QuestEvent): boolean {
  if (objective.completed) return false;
  if (objective.type !== event.type) return false;
  if (objective.targetId !== event.targetId) return false;
  return true;
}

/** Progress added by one event for one objective. */
export function eventAmountFor(objective: QuestObjective, event: QuestEvent): number {
  if (objective.type !== 'collect') return 1;
  const amount = event.amount;
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return 1;
  return Math.max(1, Math.floor(amount));
}

/** Applies an event to an objective in place. Returns true when its amount changed. */
export function applyEventToObjective(objective: QuestObjective, event: QuestEvent): boolean {
  if (!objectiveMatchesEvent(objective, event)) return false;
  const before = objective.currentAmount;
  const next = Math.min(objective.requiredAmount, before + eventAmountFor(objective, event));
  objective.currentAmount = next;
  objective.completed = next >= objective.requiredAmount;
  return next !== before;
}

export function allObjectivesComplete(objectives: readonly QuestObjective[]): boolean {
  return objectives.length > 0 && objectives.every((objective) => objective.completed);
}

/** The initial objective list of a quest definition, for tests and fresh snapshots. */
export function emptyObjectiveList(def: QuestDefinition): QuestObjective[] {
  return createObjectives(def);
}

export function totalRequired(objective: QuestObjectiveDefinition): number {
  return objective.requiredAmount;
}
