import * as THREE from 'three';
import type { BuildingId } from '@/core/types';
import type { FixedId } from '../layout';
import {
  createCottage,
  createFarm,
  createGarden,
  createLumberyard,
  createWindmill,
} from './buildingsA';
import {
  createAcademy,
  createLibrary,
  createMine,
  createObservatory,
  createWatchtower,
} from './buildingsB';
import { createLaboratory, createSchool, createWorkshop } from './buildingsC';
import { FIXED_BUILDERS } from './fixed';
import { C, cyl } from './helpers';

const BUILDERS: Record<BuildingId, (level: number) => THREE.Group> = {
  windmill: createWindmill,
  garden: createGarden,
  cottage: createCottage,
  school: createSchool,
  farm: createFarm,
  lumberyard: createLumberyard,
  library: createLibrary,
  mine: createMine,
  lab: createLaboratory,
  workshop: createWorkshop,
  watchtower: createWatchtower,
  academy: createAcademy,
  observatory: createObservatory,
  castle: () => {
    throw new Error('The castle is a fixed building. Use createFixedModel("castle", level).');
  },
};

/**
 * Builds one building model. Level 1..3 changes the size and the details.
 * The model stands on a shared round stone pad.
 */
export function createBuildingModel(id: BuildingId, level: number): THREE.Group {
  const group = new THREE.Group();

  const pad = cyl(1.52, 1.66, 0.16, C.stoneLight, 0, 0.08, 0, 14);
  pad.castShadow = false;
  const ring = cyl(1.72, 1.76, 0.09, C.stone, 0, 0.045, 0, 14);
  ring.castShadow = false;
  group.add(ring, pad);

  const safeLevel = Math.min(3, Math.max(1, Math.round(level)));
  const model = BUILDERS[id](safeLevel);
  group.add(model);

  const tick = model.userData.tick as ((time: number, dt: number) => void) | undefined;
  if (tick) group.userData.tick = tick;

  return group;
}

/** Builds one of the four fixed structures. The castle takes its level (1..3). */
export function createFixedModel(id: FixedId, level = 1): THREE.Group {
  return FIXED_BUILDERS[id](level);
}
