import type { DecorDef, DecorId } from '@/core/types';

/** Placeable decoration items for the Build panel. They give no town bonus. */
export const DECOR_DEFS: DecorDef[] = [
  {
    id: 'tree',
    name: 'Island Tree',
    desc: 'A leafy tree for a green corner.',
    cost: { coins: 35, wood: 2 },
    unlockLevel: 1,
    radius: 0.8,
    plot: { x: 5.2, z: -3.0, rotY: 0 },
  },
  {
    id: 'flowerbed',
    name: 'Flower Bed',
    desc: 'A stone ring full of bright flowers.',
    cost: { coins: 30 },
    unlockLevel: 1,
    radius: 0.85,
    plot: { x: 2.6, z: 6.4, rotY: 0 },
  },
  {
    id: 'bench',
    name: 'Park Bench',
    desc: 'A wooden bench to rest and read.',
    cost: { coins: 45, wood: 4 },
    unlockLevel: 2,
    radius: 0.75,
    plot: { x: -2.2, z: 6.4, rotY: 0.3 },
  },
  {
    id: 'lamp',
    name: 'Path Lamp',
    desc: 'A warm glowing lamp for the paths.',
    cost: { coins: 40, wood: 2 },
    unlockLevel: 3,
    radius: 0.65,
    plot: { x: 1.8, z: 3.4, rotY: 0 },
  },
];

export const DECOR_BY_ID: Record<DecorId, DecorDef> = Object.fromEntries(
  DECOR_DEFS.map((def) => [def.id, def]),
) as Record<DecorId, DecorDef>;
