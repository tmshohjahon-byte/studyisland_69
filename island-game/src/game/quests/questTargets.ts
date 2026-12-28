/**
 * Real world positions for quest NPCs, crystals and visit locations.
 * Shared by the 3D world, the layout reservation checks and the quest unit tests.
 * All coordinates are island ground coordinates (x, z); height comes from islandHeight().
 */

export interface QuestSpot {
  x: number;
  z: number;
}

export interface QuestInteractTarget extends QuestSpot {
  id: string;
  name: string;
  hint: string;
}

export interface QuestLocationTarget extends QuestSpot {
  id: string;
  name: string;
  /** The player reaches the location when the explorer stands within this distance. */
  radius: number;
  hint: string;
}

export interface QuestCrystalSpot extends QuestSpot {
  index: number;
}

export const ISLAND_GUIDE_TARGET_ID = 'island-guide';
export const KNOWLEDGE_CRYSTAL_TARGET_ID = 'knowledge-crystal';

/** Friendly guide near the stone path. */
export const ISLAND_GUIDE: QuestInteractTarget = {
  id: ISLAND_GUIDE_TARGET_ID,
  name: 'Island Guide',
  hint: 'click to talk',
  x: 3.4,
  z: 4.0,
};

/** Three existing-style knowledge crystals around the island. */
export const KNOWLEDGE_CRYSTALS: readonly QuestCrystalSpot[] = [
  { index: 0, x: 4.2, z: 8.6 },
  { index: 1, x: 4.6, z: 6.2 },
  { index: 2, x: -3.2, z: 2.2 },
];

/** Named visit locations, each tied to an existing landmark and a real ground point. */
export const QUEST_LOCATIONS: readonly QuestLocationTarget[] = [
  {
    id: 'old-library',
    name: 'Old Library',
    x: 6.0,
    z: -4.9,
    radius: 1.6,
    hint: 'old stone house on the east hill',
  },
  {
    id: 'sunset-deck',
    name: 'Sunset Deck',
    x: 2.0,
    z: 9.0,
    radius: 1.6,
    hint: 'wooden deck at the front of the island',
  },
];

export const QUEST_LOCATION_BY_ID: Record<string, QuestLocationTarget> = Object.fromEntries(
  QUEST_LOCATIONS.map((location) => [location.id, location]),
);

/** All target ids that quest objectives and world events may use. */
export const KNOWN_QUEST_TARGET_IDS: readonly string[] = [
  ISLAND_GUIDE_TARGET_ID,
  KNOWLEDGE_CRYSTAL_TARGET_ID,
  ...QUEST_LOCATIONS.map((location) => location.id),
];

export interface QuestReservedSpot extends QuestSpot {
  r: number;
  label: string;
}

/** Spots kept free of new decorations and buildings so quest objects stay reachable. */
export function questReservedSpots(): QuestReservedSpot[] {
  return [
    { x: ISLAND_GUIDE.x, z: ISLAND_GUIDE.z, r: 1.15, label: 'island-guide' },
    ...KNOWLEDGE_CRYSTALS.map((crystal) => ({ x: crystal.x, z: crystal.z, r: 0.95, label: 'knowledge-crystal' })),
    ...QUEST_LOCATIONS.map((location) => ({ x: location.x, z: location.z, r: location.radius - 0.2, label: location.id })),
  ];
}

/** Location near a ground point, or null when the point is not inside a visit location. */
export function locationAt(x: number, z: number): QuestLocationTarget | null {
  for (const location of QUEST_LOCATIONS) {
    if (Math.hypot(x - location.x, z - location.z) <= location.radius) return location;
  }
  return null;
}
