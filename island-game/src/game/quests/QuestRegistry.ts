import {
  validateQuestDefinitions,
  type QuestDefinition,
  type QuestObjectiveDefinition,
  type QuestObjectiveType,
} from './Quest';
import {
  ISLAND_GUIDE_TARGET_ID,
  KNOWN_QUEST_TARGET_IDS,
  KNOWLEDGE_CRYSTAL_TARGET_ID,
  QUEST_LOCATIONS,
} from './questTargets';

function objective(
  id: string,
  description: string,
  type: QuestObjectiveType,
  targetId: string,
  requiredAmount = 1,
): QuestObjectiveDefinition {
  return { id, description, type, targetId, requiredAmount };
}

/**
 * The initial quest chain. It uses only real world actions that exist in the island game:
 * talking to the guide, walking to a location and collecting crystals. No XP or coin rewards.
 */
export const QUEST_DEFINITIONS: readonly QuestDefinition[] = [
  {
    id: 'welcome',
    title: 'Welcome to Study Island',
    description: 'The Island Guide is waiting beside the stone path. Say hello to start your island adventure.',
    objectives: [objective('talk-guide', 'Talk to the Island Guide', 'interact', ISLAND_GUIDE_TARGET_ID)],
  },
  {
    id: 'explore',
    title: 'Explore the Island',
    description: 'The Island Guide told you about an old stone house on the east hill. Walk over and visit the Old Library.',
    prerequisites: ['welcome'],
    objectives: [objective('visit-library', 'Visit the Old Library', 'reach-location', QUEST_LOCATIONS[0]!.id)],
  },
  {
    id: 'discover',
    title: 'Discover Knowledge',
    description: 'Three glowing Knowledge Crystals appeared around the island. Find them all and collect them.',
    prerequisites: ['explore'],
    objectives: [
      objective('collect-crystals', 'Collect 3 Knowledge Crystals', 'collect', KNOWLEDGE_CRYSTAL_TARGET_ID, 3),
    ],
  },
  {
    id: 'island-explorer',
    title: 'Island Explorer',
    description: 'You know your way around the island now. Visit the Sunset Deck and tell the Island Guide what you found.',
    prerequisites: ['discover'],
    objectives: [
      objective('visit-deck', 'Visit the Sunset Deck', 'reach-location', QUEST_LOCATIONS[1]!.id),
      objective('report-guide', 'Talk to the Island Guide again', 'interact', ISLAND_GUIDE_TARGET_ID),
    ],
  },
];

export const QUEST_BY_ID: Record<string, QuestDefinition> = Object.fromEntries(
  QUEST_DEFINITIONS.map((quest) => [quest.id, quest]),
);

export function questDefinition(id: string): QuestDefinition | null {
  return QUEST_BY_ID[id] ?? null;
}

/** Structural, dependency and world-target validation of the built-in registry. */
export function validateQuestRegistry(defs: readonly QuestDefinition[] = QUEST_DEFINITIONS): string[] {
  const errors = validateQuestDefinitions(defs);
  const knownTargets = new Set(KNOWN_QUEST_TARGET_IDS);
  for (const def of defs) {
    if (!Array.isArray(def.objectives)) continue;
    for (const obj of def.objectives) {
      if (!knownTargets.has(obj.targetId)) {
        errors.push(`Quest "${def.id}" objective "${obj.id}" uses unknown world target "${obj.targetId}".`);
      }
    }
  }
  return errors;
}
