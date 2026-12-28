import type { BuildingDef, BuildingId } from '@/core/types';

/**
 * All buildings. Placeable buildings have a suggested site (`plot`) with a glowing marker
 * on the island. The player can also place them on any other valid free spot.
 * The castle is a fixed building: it stands in the middle from the start and can be upgraded.
 */
export const BUILDING_DEFS: BuildingDef[] = [
  {
    id: 'windmill',
    name: 'Windmill',
    desc: 'Turns grain into flour with its spinning sails.',
    cost: { coins: 60, wood: 8 },
    unlockLevel: 1,
    plot: { x: -7.2, z: -2.6, rotY: 0.5 },
    radius: 1.45,
    levelNotes: [
      'A wooden windmill with four spinning sails.',
      'Level 2: a taller tower, a stone base and warm windows.',
      'Level 3: gold trim, a blue roof and extra banners.',
    ],
  },
  {
    id: 'garden',
    name: 'Flower Garden',
    desc: 'A bright spot for study breaks.',
    cost: { coins: 70, wood: 6, stone: 6 },
    unlockLevel: 1,
    plot: { x: -4.0, z: 4.6, rotY: 0.15 },
    radius: 1.45,
    levelNotes: [
      'A small flower bed with a hedge.',
      'Level 2: more flowers and a little fence.',
      'Level 3: a fountain and a rose arch.',
    ],
  },
  {
    id: 'cottage',
    name: 'Sunset House',
    desc: 'A cozy home with a red roof.',
    cost: { coins: 85, wood: 12, stone: 4 },
    unlockLevel: 1,
    plot: { x: 4.6, z: -0.6, rotY: -0.25 },
    radius: 1.45,
    levelNotes: [
      'A cozy house with a red roof and a chimney.',
      'Level 2: a second floor and a garden wall.',
      'Level 3: a teal roof, a balcony and golden lights.',
    ],
  },
  {
    id: 'school',
    name: 'School',
    desc: 'A bright school with a bell for daily lessons.',
    cost: { coins: 80, wood: 8, stone: 4 },
    unlockLevel: 2,
    plot: { x: -10.2, z: -0.6, rotY: 1.4 },
    radius: 1.45,
    levelNotes: [
      'A one-room school with a teal roof and a bell tower.',
      'Level 2: a side wing, a clock and more desks.',
      'Level 3: a gold bell, white columns and school banners.',
    ],
  },
  {
    id: 'farm',
    name: 'Farm',
    desc: 'Grows food for the whole island.',
    cost: { coins: 90, wood: 8, stone: 6 },
    unlockLevel: 2,
    plot: { x: 7.0, z: 3.2, rotY: -0.6 },
    radius: 1.45,
    levelNotes: [
      'A red barn with a small field.',
      'Level 2: a silo and more crops.',
      'Level 3: a big field, a windmill pump and golden wheat.',
    ],
  },
  {
    id: 'lumberyard',
    name: 'Lumber Yard',
    desc: 'Cuts wood for new buildings.',
    cost: { coins: 100, wood: 8, stone: 6 },
    unlockLevel: 2,
    plot: { x: -9.0, z: 2.6, rotY: 0.75 },
    radius: 1.45,
    levelNotes: [
      'A small shed with log stacks.',
      'Level 2: a roof, a saw table and more logs.',
      'Level 3: a crane and a tall wood tower.',
    ],
  },
  {
    id: 'library',
    name: 'Library',
    desc: 'A quiet place to read and review.',
    cost: { coins: 120, wood: 10, stone: 10, gems: 1 },
    unlockLevel: 3,
    plot: { x: -6.2, z: -5.6, rotY: 0.45 },
    radius: 1.45,
    levelNotes: [
      'A stone library with tall columns.',
      'Level 2: a bigger reading room and a blue dome.',
      'Level 3: a clock tower, gold trim and more windows.',
    ],
  },
  {
    id: 'mine',
    name: 'Gold Mine',
    desc: 'Digs up stone and shiny gold.',
    cost: { coins: 130, wood: 14, stone: 8 },
    unlockLevel: 4,
    plot: { x: 9.4, z: -2.4, rotY: -1.1 },
    radius: 1.45,
    levelNotes: [
      'A mine entrance with a cart and gold rocks.',
      'Level 2: rails, more crystals and a crate stack.',
      'Level 3: a tall lift tower and a big gold vein.',
    ],
  },
  {
    id: 'lab',
    name: 'Laboratory',
    desc: 'Bubbling flasks and big ideas.',
    cost: { coins: 140, wood: 12, stone: 12, gems: 1 },
    unlockLevel: 4,
    plot: { x: 11.0, z: 1.6, rotY: -1.6 },
    radius: 1.45,
    levelNotes: [
      'A round lab with a glass dome and a bubbling flask.',
      'Level 2: a second tank, a glowing green flask and an antenna.',
      'Level 3: a glass tower, a gold cap and spinning atoms.',
    ],
  },
  {
    id: 'workshop',
    name: 'Workshop',
    desc: 'Saws planks and fixes things for the whole island.',
    cost: { coins: 90, wood: 10, stone: 6 },
    unlockLevel: 2,
    plot: { x: 0, z: -9.5, rotY: 0 },
    radius: 1.45,
    levelNotes: [
      'A timber workshop with a glowing window and a gear sign.',
      'Level 2: a side annex, plank stacks and a water barrel.',
      'Level 3: a tall gold-capped chimney, a crane and a red banner.',
    ],
  },
  {
    id: 'watchtower',
    name: 'Watchtower',
    desc: 'Keeps the island safe from above.',
    cost: { coins: 150, wood: 12, stone: 14, gems: 1 },
    unlockLevel: 5,
    plot: { x: 4.2, z: -7.6, rotY: -0.2 },
    radius: 1.45,
    levelNotes: [
      'A stone tower with a lookout and a flag.',
      'Level 2: a taller tower with a glowing beacon.',
      'Level 3: a blue roof, gold trim and a second flag.',
    ],
  },
  {
    id: 'academy',
    name: 'Academy',
    desc: 'A school for curious minds.',
    cost: { coins: 160, wood: 12, stone: 14, gems: 1 },
    unlockLevel: 6,
    plot: { x: 8.6, z: 6.6, rotY: -0.7 },
    radius: 1.45,
    levelNotes: [
      'An academy with a teal roof and a bell tower.',
      'Level 2: a side hall with tall windows.',
      'Level 3: a gold dome, banners and a grand entrance.',
    ],
  },
  {
    id: 'observatory',
    name: 'Observatory',
    desc: 'Study the stars after sunset.',
    cost: { coins: 180, wood: 14, stone: 16, gems: 2 },
    unlockLevel: 8,
    plot: { x: -3.0, z: 8.6, rotY: 0.3 },
    radius: 1.45,
    levelNotes: [
      'A white dome with a small telescope.',
      'Level 2: a bigger dome and a long telescope.',
      'Level 3: a golden dome, a ring and a star map.',
    ],
  },
  {
    id: 'castle',
    name: 'Sky Castle',
    desc: 'The heart of the island. Upgrade it to make the whole island proud.',
    cost: { coins: 200, wood: 30, stone: 30, gems: 3 },
    unlockLevel: 1,
    plot: { x: 0, z: -4.4, rotY: 0 },
    radius: 3.4,
    fixed: true,
    baseLevel: 1,
    levelNotes: [
      'The first castle of the island.',
      'Level 2: golden finials, torches at the gate and more flags.',
      'Level 3: golden roofs, a crown ring and a big gold star.',
    ],
  },
];

/** Placeable buildings (the ones the player can put on the island). */
export const PLACEABLE_DEFS: BuildingDef[] = BUILDING_DEFS.filter((def) => !def.fixed);

export const BUILDING_BY_ID: Record<BuildingId, BuildingDef> = Object.fromEntries(
  BUILDING_DEFS.map((def) => [def.id, def]),
) as Record<BuildingId, BuildingDef>;
