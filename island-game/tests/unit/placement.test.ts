import { describe, expect, it } from 'vitest';
import { BUILDING_BY_ID, PLACEABLE_DEFS } from '@/game/buildingDefs';
import { findFreeSpot, spotIssue } from '@/game/placement';
import { createDefaultState } from '@/core/storage';
import type { GameState } from '@/core/types';

function withWindmill(): GameState {
  return {
    ...createDefaultState(),
    buildings: { windmill: 1 },
    positions: { windmill: { x: -7.2, z: -2.6, rotY: 0.5 } },
  };
}

describe('building placement rules', () => {
  it('accepts the suggested site of every placeable building on a fresh island', () => {
    const state = createDefaultState();
    for (const def of PLACEABLE_DEFS) {
      expect(spotIssue(def.plot.x, def.plot.z, def, state), def.id).toBeNull();
    }
  });

  it('does not let two suggested sites overlap each other', () => {
    let state = createDefaultState();
    for (const def of PLACEABLE_DEFS) {
      expect(spotIssue(def.plot.x, def.plot.z, def, state, [], def.id), def.id).toBeNull();
      state = {
        ...state,
        buildings: { ...state.buildings, [def.id]: 1 },
        positions: { ...state.positions, [def.id]: { ...def.plot } },
      };
    }
  });

  it('rejects a building too close to another building', () => {
    const state = withWindmill();
    const library = BUILDING_BY_ID.library;
    expect(spotIssue(-6.6, -2.4, library, state)).toBe('building');
    expect(spotIssue(-10.2, -0.6, library, state)).toBeNull();
  });

  it('rejects spots off the island, on landmarks, the path and the river', () => {
    const state = createDefaultState();
    const windmill = BUILDING_BY_ID.windmill;
    expect(spotIssue(14.5, 0, windmill, state)).toBe('outside');
    expect(spotIssue(0, 1.4, windmill, state)).toBe('fixed');
    expect(spotIssue(0, 5.0, windmill, state)).toBe('path');
    expect(spotIssue(-7.4, 6.2, windmill, state)).toBe('river');
    expect(spotIssue(Number.NaN, 0, windmill, state)).toBe('outside');
  });

  it('rejects a spot blocked by a tree and accepts a clear spot near it', () => {
    const state = createDefaultState();
    const def = BUILDING_BY_ID.school;
    const blockers = [{ x: -10.2 + 0.5, z: -0.6, r: 0.5, label: 'tree' }];
    expect(spotIssue(-10.2, -0.6, def, state, blockers)).toBe('blocked');
    expect(spotIssue(-10.2, -0.6, def, state, [])).toBeNull();
  });

  it('ignores buildings that are not built yet', () => {
    const state = createDefaultState();
    const def = BUILDING_BY_ID.farm;
    // The farm site is close to the academy site, but the academy is not built.
    expect(spotIssue(7.0, 3.2, def, state)).toBeNull();
  });

  it('finds a valid free spot for every building, also with blockers', () => {
    const state = createDefaultState();
    const blockers = [{ x: -7.2, z: -2.6, r: 1.2, label: 'tree' }];
    for (const def of PLACEABLE_DEFS) {
      const spot = findFreeSpot(def, state, blockers);
      expect(spot, def.id).not.toBeNull();
      if (spot) expect(spotIssue(spot.x, spot.z, def, state, blockers, def.id), def.id).toBeNull();
    }
  });
});
