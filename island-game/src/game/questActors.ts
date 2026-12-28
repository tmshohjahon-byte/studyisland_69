import * as THREE from 'three';
import { islandHeight } from './islandShape';
import { C, ball, box, cone, crystal, cyl, glowMat, mat } from './models/helpers';
import type { QuestObjectiveType } from './quests/Quest';
import {
  ISLAND_GUIDE,
  ISLAND_GUIDE_TARGET_ID,
  KNOWLEDGE_CRYSTALS,
  KNOWLEDGE_CRYSTAL_TARGET_ID,
  QUEST_LOCATIONS,
} from './quests/questTargets';

export interface QuestPickTarget {
  type: QuestObjectiveType;
  targetId: string;
  crystalIndex?: number;
}

/** Explorer avatar starting point on the stone path. */
export const AVATAR_HOME = { x: 1.2, z: 5.8 } as const;

interface MarkerEntry {
  object: THREE.Object3D;
  targetId: string;
  float?: THREE.Object3D;
  baseY?: number;
  phase?: number;
  crystalIndex?: number;
}

export interface QuestActorsPiece {
  group: THREE.Group;
  pickRoots: THREE.Object3D[];
  avatar: THREE.Group;
  setMarkers(targetIds: readonly string[]): void;
  setCollectedCrystals(count: number): void;
  collectCrystal(index: number): void;
  isCrystalCollected(index: number): boolean;
  collectedCount(): number;
  projectTarget(name: string): { x: number; z: number; y: number } | null;
  update(time: number): void;
}

function enableShadows(group: THREE.Group): void {
  group.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
  });
}

function buildGuide(): { group: THREE.Group; marker: THREE.Group } {
  const group = new THREE.Group();
  // Friendly low-poly guide in the island style.
  group.add(cyl(0.25, 0.34, 0.72, C.roofTeal, 0, 0.72, 0, 8));
  group.add(cyl(0.3, 0.3, 0.1, C.woodDark, 0, 0.42, 0, 8));
  group.add(cyl(0.09, 0.1, 0.42, '#4b6b8f', -0.14, 0.21, 0, 6));
  group.add(cyl(0.09, 0.1, 0.42, '#4b6b8f', 0.14, 0.21, 0, 6));
  for (const x of [-0.34, 0.34]) {
    const arm = cyl(0.07, 0.08, 0.46, C.roofTeal, x, 0.86, 0.02, 6);
    arm.rotation.z = x < 0 ? -0.55 : 0.55;
    group.add(arm);
    group.add(ball(0.08, '#ffd9b0', x * 1.28, 1.04, 0.02, 0));
  }
  group.add(ball(0.24, '#ffd9b0', 0, 1.33, 0, 1));
  group.add(ball(0.045, '#22314f', -0.09, 1.37, 0.2, 0));
  group.add(ball(0.045, '#22314f', 0.09, 1.37, 0.2, 0));
  group.add(box(0.16, 0.04, 0.04, C.roofRedDark, 0, 1.24, 0.23));
  // Straw-ish guide hat so the NPC reads as "Island Guide".
  group.add(cyl(0.36, 0.36, 0.06, C.gold, 0, 1.55, 0, 10));
  group.add(cone(0.22, 0.26, C.gold, 0, 1.7, 0, 8));
  group.add(cyl(0.24, 0.24, 0.07, C.roofTeal, 0, 1.6, 0, 8));
  enableShadows(group);

  // Golden quest indicator above the guide.
  const marker = new THREE.Group();
  const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), glowMat(C.gold, 1.15));
  diamond.scale.set(0.85, 1.35, 0.85);
  diamond.castShadow = false;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.5, 0.6, 20),
    new THREE.MeshBasicMaterial({ color: '#ffe27a', transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -1.5;
  marker.add(diamond, ring);
  marker.position.set(0, 2.35, 0);
  marker.visible = false;
  group.add(marker);

  return { group, marker };
}

function buildCrystal(index: number, color: string): { group: THREE.Group; shard: THREE.Mesh; ring: THREE.Mesh } {
  const group = new THREE.Group();
  const base = new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0), mat('#9b9184'));
  base.position.y = 0.14;
  base.scale.y = 0.6;
  group.add(base);
  const shard = crystal(0.24, color, 0, 0.62, 0);
  shard.scale.set(0.8, 1.55, 0.8);
  group.add(shard);
  const small = crystal(0.13, color, 0.24, 0.36, 0.12);
  small.rotation.z = -0.3;
  group.add(small);
  enableShadows(group);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.5, 0.64, 20),
    new THREE.MeshBasicMaterial({ color: '#a8f4ff', transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.07;
  ring.visible = false;
  group.add(ring);

  group.userData.questTarget = {
    type: 'collect',
    targetId: KNOWLEDGE_CRYSTAL_TARGET_ID,
    crystalIndex: index,
  } satisfies QuestPickTarget;
  return { group, shard, ring };
}

function buildLocationMarker(locationId: string, radius: number): { marker: THREE.Group; ring: THREE.Mesh } {
  const marker = new THREE.Group();
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(radius * 0.62, radius * 0.74, 32),
    new THREE.MeshBasicMaterial({ color: '#ffe27a', transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;
  const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), glowMat('#ffe27a', 1.1));
  diamond.scale.set(0.85, 1.35, 0.85);
  diamond.position.y = 1.45;
  diamond.castShadow = false;
  marker.add(ring, diamond);
  marker.visible = false;
  marker.userData.locationId = locationId;
  return { marker, ring };
}

/** Builds a small explorer avatar that walks to clicked ground locations. */
function buildAvatar(): THREE.Group {
  const group = new THREE.Group();
  group.add(cyl(0.22, 0.3, 0.62, C.roofBlue, 0, 0.64, 0, 8));
  group.add(cyl(0.27, 0.27, 0.09, C.gold, 0, 0.38, 0, 8));
  group.add(cyl(0.085, 0.095, 0.38, '#3f4c66', -0.12, 0.19, 0, 6));
  group.add(cyl(0.085, 0.095, 0.38, '#3f4c66', 0.12, 0.19, 0, 6));
  for (const x of [-0.3, 0.3]) {
    const arm = cyl(0.06, 0.07, 0.4, C.roofBlue, x, 0.76, 0, 6);
    arm.rotation.z = x < 0 ? -0.45 : 0.45;
    group.add(arm);
  }
  group.add(ball(0.21, '#ffd9b0', 0, 1.17, 0, 1));
  group.add(ball(0.04, '#22314f', -0.08, 1.2, 0.18, 0));
  group.add(ball(0.04, '#22314f', 0.08, 1.2, 0.18, 0));
  // Explorer cap and small backpack.
  group.add(cyl(0.26, 0.26, 0.05, C.roofRed, 0, 1.35, 0, 8));
  group.add(cone(0.18, 0.2, C.roofRed, 0, 1.47, 0, 8));
  group.add(box(0.3, 0.34, 0.16, C.wood, 0, 0.78, -0.26));
  enableShadows(group);
  return group;
}

export function createQuestActors(): QuestActorsPiece {
  const group = new THREE.Group();
  const pickRoots: THREE.Object3D[] = [];
  const markers: MarkerEntry[] = [];
  const markerTargets = new Set<string>();

  // Island Guide NPC
  const guideY = islandHeight(ISLAND_GUIDE.x, ISLAND_GUIDE.z);
  const guide = buildGuide();
  guide.group.position.set(ISLAND_GUIDE.x, guideY, ISLAND_GUIDE.z);
  guide.group.rotation.y = Math.atan2(-ISLAND_GUIDE.x, 6 - ISLAND_GUIDE.z) * 0.35;
  guide.group.userData.questTarget = {
    type: 'interact',
    targetId: ISLAND_GUIDE_TARGET_ID,
  } satisfies QuestPickTarget;
  group.add(guide.group);
  pickRoots.push(guide.group);
  markers.push({ object: guide.marker, targetId: ISLAND_GUIDE_TARGET_ID, float: guide.marker, baseY: 2.35, phase: 0 });

  // Knowledge Crystals
  const colors = ['#6fe3ff', '#b78cff', '#ffd86b'];
  const crystalGroups: THREE.Group[] = [];
  const collected: boolean[] = [];
  KNOWLEDGE_CRYSTALS.forEach((spot) => {
    const built = buildCrystal(spot.index, colors[spot.index % colors.length]!);
    const y = islandHeight(spot.x, spot.z);
    built.group.position.set(spot.x, y, spot.z);
    group.add(built.group);
    pickRoots.push(built.group);
    crystalGroups[spot.index] = built.group;
    collected[spot.index] = false;
    markers.push({
      object: built.ring,
      targetId: KNOWLEDGE_CRYSTAL_TARGET_ID,
      crystalIndex: spot.index,
    });
    // Gentle spin/bob is stored on the group's own data for update().
    built.group.userData.crystalBaseY = y;
    built.group.userData.crystalShard = built.shard;
    built.group.userData.crystalPhase = spot.index * 1.7;
  });

  // Named visit locations (ground ring + small floating marker)
  for (const location of QUEST_LOCATIONS) {
    const built = buildLocationMarker(location.id, location.radius);
    const y = islandHeight(location.x, location.z);
    built.marker.position.set(location.x, y, location.z);
    group.add(built.marker);
    markers.push({
      object: built.marker,
      targetId: location.id,
      float: built.marker.children[1],
      baseY: 1.45,
      phase: location.x,
    });
  }

  // Explorer avatar
  const avatar = buildAvatar();
  avatar.position.set(AVATAR_HOME.x, islandHeight(AVATAR_HOME.x, AVATAR_HOME.z), AVATAR_HOME.z);
  group.add(avatar);

  const refreshMarkers = (): void => {
    for (const entry of markers) {
      const wanted = markerTargets.has(entry.targetId);
      if (entry.crystalIndex !== undefined) {
        entry.object.visible = wanted && !collected[entry.crystalIndex];
      } else {
        entry.object.visible = wanted;
      }
    }
  };

  const hideCrystal = (index: number): void => {
    const crystalGroup = crystalGroups[index];
    if (!crystalGroup || collected[index]) return;
    collected[index] = true;
    crystalGroup.visible = false;
    refreshMarkers();
  };

  return {
    group,
    pickRoots,
    avatar,
    setMarkers(targetIds: readonly string[]): void {
      markerTargets.clear();
      for (const id of targetIds) markerTargets.add(id);
      refreshMarkers();
    },
    setCollectedCrystals(count: number): void {
      const safe = Math.max(0, Math.min(crystalGroups.length, Math.floor(count)));
      const hidden = collected.filter(Boolean).length;
      if (hidden === safe) return;
      if (hidden > safe) {
        for (let i = 0; i < crystalGroups.length; i += 1) {
          collected[i] = false;
          crystalGroups[i]!.visible = true;
        }
      }
      let toHide = safe - collected.filter(Boolean).length;
      for (let i = 0; i < crystalGroups.length && toHide > 0; i += 1) {
        if (collected[i]) continue;
        collected[i] = true;
        crystalGroups[i]!.visible = false;
        toHide -= 1;
      }
      refreshMarkers();
    },
    collectCrystal(index: number): void {
      hideCrystal(index);
    },
    isCrystalCollected(index: number): boolean {
      return collected[index] === true;
    },
    collectedCount(): number {
      return collected.filter(Boolean).length;
    },
    projectTarget(name: string): { x: number; z: number; y: number } | null {
      if (name === ISLAND_GUIDE_TARGET_ID) return { x: ISLAND_GUIDE.x, z: ISLAND_GUIDE.z, y: 1.3 };
      const crystalMatch = /^crystal-(\d+)$/.exec(name);
      if (crystalMatch) {
        const index = Number(crystalMatch[1]);
        const spot = KNOWLEDGE_CRYSTALS.find((item) => item.index === index);
        if (!spot || collected[index]) return null;
        return { x: spot.x, z: spot.z, y: 0.75 };
      }
      const location = QUEST_LOCATIONS.find((item) => item.id === name);
      if (location) return { x: location.x, z: location.z, y: 0.2 };
      return null;
    },
    update(time: number): void {
      for (const entry of markers) {
        if (!entry.object.visible) continue;
        if (entry.float && entry.baseY !== undefined) {
          const base = entry.float === entry.object ? 0 : entry.baseY;
          entry.float.position.y = base + Math.sin(time * 1.9 + (entry.phase ?? 0)) * 0.12;
          if (entry.float !== entry.object) entry.float.rotation.y = time * 0.9;
        }
        if (entry.targetId === ISLAND_GUIDE_TARGET_ID && entry.float === entry.object) {
          const diamond = entry.object.children[0] as THREE.Mesh | undefined;
          if (diamond) diamond.rotation.y = time * 1.2;
        }
      }
      for (let i = 0; i < crystalGroups.length; i += 1) {
        const crystalGroup = crystalGroups[i];
        if (!crystalGroup || !crystalGroup.visible) continue;
        const shard = crystalGroup.userData.crystalShard as THREE.Mesh | undefined;
        const baseY = crystalGroup.userData.crystalBaseY as number | undefined;
        const phase = crystalGroup.userData.crystalPhase as number | undefined;
        if (baseY !== undefined && phase !== undefined) {
          crystalGroup.position.y = baseY + Math.sin(time * 1.4 + phase) * 0.04;
        }
        if (shard) shard.rotation.y = time * 0.8 + (phase ?? 0);
      }
    },
  };
}
