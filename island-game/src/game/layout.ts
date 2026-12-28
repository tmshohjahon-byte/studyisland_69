import { PLACEABLE_DEFS } from './buildingDefs';
import { outlineRadius } from './islandShape';
import { questReservedSpots } from './quests/questTargets';

export interface Placement {
  x: number;
  z: number;
  rotY: number;
}

export type FixedId = 'castle' | 'fountain' | 'old_house' | 'deck';

/** Fixed structures. They give the starting town bonus. */
export const FIXED_PLACEMENTS: Record<FixedId, Placement> = {
  castle: { x: 0, z: -4.4, rotY: 0 },
  fountain: { x: 0, z: 1.4, rotY: 0 },
  old_house: { x: 8.0, z: -6.6, rotY: -0.55 },
  deck: { x: 0, z: 10.9, rotY: 0 },
};

/** Space kept free around each fixed structure (decorations stay out). */
export const FIXED_CLEARANCE: Record<FixedId, number> = {
  castle: 3.7,
  fountain: 2.3,
  old_house: 2.0,
  deck: 2.2,
};

/** Space kept free around each building plot. */
export const PLOT_CLEARANCE = 2.1;

/** River source pond and the point where the water falls off the island edge. */
export const RIVER_START: [number, number] = [-7.4, 6.2];
export const RIVER_END_ANGLE = 1.95;
export const RIVER_POINTS: [number, number][] = (() => {
  const radius = outlineRadius(RIVER_END_ANGLE) - 0.2;
  const endX = Math.cos(RIVER_END_ANGLE) * radius;
  const endZ = Math.sin(RIVER_END_ANGLE) * radius;
  const start = RIVER_START;
  return [
    start,
    [start[0] - 0.35, start[1] + 1.15],
    [endX + 0.45, endZ - 0.95],
    [endX, endZ],
  ];
})();

/** Main stone path: from the sky deck to the castle door, past the fountain. */
export const PATH_POINTS: [number, number][] = [
  [0, 10.5],
  [0, 8.0],
  [0, 5.2],
  [0, 2.4],
  [0, -0.4],
  [0, -1.3],
];

function pointSegmentDistance(px: number, pz: number, a: [number, number], b: [number, number]): number {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const lengthSquared = dx * dx + dz * dz;
  if (lengthSquared === 0) return Math.hypot(px - a[0], pz - a[1]);
  const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / lengthSquared));
  return Math.hypot(px - (a[0] + t * dx), pz - (a[1] + t * dz));
}

function distanceToPolyline(px: number, pz: number, points: [number, number][]): number {
  let best = Infinity;
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i] as [number, number];
    const b = points[i + 1] as [number, number];
    best = Math.min(best, pointSegmentDistance(px, pz, a, b));
  }
  return best;
}

/** True when a decoration at (x, z) with the given size must stay out of this spot. */
export function isReserved(x: number, z: number, margin = 0): boolean {
  for (const key of Object.keys(FIXED_PLACEMENTS) as FixedId[]) {
    const p = FIXED_PLACEMENTS[key];
    if (Math.hypot(x - p.x, z - p.z) < FIXED_CLEARANCE[key] + margin) return true;
  }
  for (const def of PLACEABLE_DEFS) {
    if (Math.hypot(x - def.plot.x, z - def.plot.z) < PLOT_CLEARANCE + margin) return true;
  }
  if (distanceToPolyline(x, z, RIVER_POINTS) < 1.5 + margin) return true;
  if (distanceToPolyline(x, z, PATH_POINTS) < 1.0 + margin) return true;
  for (const spot of questReservedSpots()) {
    if (Math.hypot(x - spot.x, z - spot.z) < spot.r + margin) return true;
  }
  return false;
}
