import { PLACEMENT_GAP } from '@/core/balance';
import type { BuildingDef, DecorDef, GameState, Spot } from '@/core/types';
import { PLACEABLE_DEFS } from './buildingDefs';
import { DECOR_DEFS } from './decorDefs';
import { outlineRadius } from './islandShape';
import { FIXED_CLEARANCE, FIXED_PLACEMENTS, PATH_POINTS, RIVER_POINTS, type FixedId } from './layout';
import { questReservedSpots } from './quests/questTargets';

/** Something solid on the island that a new building must not cover (tree, rock, bush). */
export interface Blocker {
  x: number;
  z: number;
  r: number;
  label: string;
}

/** Anything that needs a free spot: a building or a decoration. */
export interface PlacementSpec {
  id: string;
  radius: number;
}

export type PlacementIssue = 'outside' | 'fixed' | 'river' | 'path' | 'blocked' | 'building';

export const PLACEMENT_ISSUE_TEXT: Record<PlacementIssue, string> = {
  outside: 'Too close to the edge of the island.',
  fixed: 'That spot is taken by a landmark.',
  river: 'The river is in the way.',
  path: 'Do not block the stone path.',
  blocked: 'Something is in the way here.',
  building: 'Too close to another building or decoration.',
};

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
    const a = points[i]!;
    const b = points[i + 1]!;
    best = Math.min(best, pointSegmentDistance(px, pz, a, b));
  }
  return best;
}

/** Current spot of a built building: the saved position or the suggested site. */
export function spotOf(state: GameState, def: BuildingDef): Spot {
  return state.positions[def.id] ?? def.plot;
}

/**
 * Checks if a building or decoration may stand at (x, z).
 * Returns null when the spot is valid, otherwise the reason it is not.
 */
export function spotIssue(
  x: number,
  z: number,
  def: PlacementSpec,
  state: GameState,
  blockers: readonly Blocker[] = [],
  ignoreId?: string,
): PlacementIssue | null {
  if (!Number.isFinite(x) || !Number.isFinite(z)) return 'outside';

  const angle = Math.atan2(z, x);
  const reach = Math.hypot(x, z) + def.radius + 0.5;
  if (reach > outlineRadius(angle)) return 'outside';

  for (const key of Object.keys(FIXED_PLACEMENTS) as FixedId[]) {
    const p = FIXED_PLACEMENTS[key];
    if (Math.hypot(x - p.x, z - p.z) < FIXED_CLEARANCE[key] + def.radius - 0.45) return 'fixed';
  }
  if (distanceToPolyline(x, z, RIVER_POINTS) < 1.0 + def.radius * 0.55) return 'river';
  if (distanceToPolyline(x, z, PATH_POINTS) < 0.85 + def.radius * 0.5) return 'path';

  for (const other of PLACEABLE_DEFS) {
    if (other.id === ignoreId || other.id === def.id) continue;
    if ((state.buildings[other.id] ?? 0) <= 0) continue;
    const pos = spotOf(state, other);
    if (Math.hypot(x - pos.x, z - pos.z) < def.radius + other.radius + PLACEMENT_GAP) return 'building';
  }

  for (const decor of DECOR_DEFS) {
    const spots = state.decorations[decor.id] ?? [];
    for (const pos of spots) {
      if (Math.hypot(x - pos.x, z - pos.z) < def.radius + decor.radius + PLACEMENT_GAP) return 'building';
    }
  }

  for (const spot of questReservedSpots()) {
    if (Math.hypot(x - spot.x, z - spot.z) < spot.r + def.radius * 0.55) return 'fixed';
  }

  for (const blocker of blockers) {
    if (Math.hypot(x - blocker.x, z - blocker.z) < blocker.r + def.radius * 0.55) return 'blocked';
  }
  return null;
}

/** True when the building is built and can be clicked for its info panel. */
export function isBuilt(state: GameState, def: BuildingDef): boolean {
  return (state.buildings[def.id] ?? def.baseLevel ?? 0) > 0;
}

/** Finds a free spot for a building or decoration: its suggested site when free, else the nearest valid spot. */
export function findFreeSpot(
  def: BuildingDef | DecorDef,
  state: GameState,
  blockers: readonly Blocker[] = [],
): Spot | null {
  if (spotIssue(def.plot.x, def.plot.z, def, state, blockers, def.id) === null) return { ...def.plot };
  const step = 1.15;
  const candidates: { x: number; z: number; d: number }[] = [];
  for (let x = -12.5; x <= 12.5; x += step) {
    for (let z = -12.5; z <= 12.5; z += step) {
      candidates.push({ x, z, d: Math.hypot(x - def.plot.x, z - def.plot.z) });
    }
  }
  candidates.sort((a, b) => a.d - b.d);
  for (const candidate of candidates) {
    if (spotIssue(candidate.x, candidate.z, def, state, blockers, def.id) === null) {
      return { x: candidate.x, z: candidate.z, rotY: def.plot.rotY };
    }
  }
  return null;
}
