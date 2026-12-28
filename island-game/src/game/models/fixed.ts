import * as THREE from 'three';
import type { FixedId } from '../layout';
import { C, WINDOW_GLOW, ball, box, cone, cyl, flag, glowMat, gable, mat } from './helpers';

/** The hero castle in the middle of the island. Higher levels add gold, torches and flags. */
function createCastle(level = 1): THREE.Group {
  const g = new THREE.Group();
  const wavers: Array<(time: number) => void> = [];
  const WHITE = '#fdf8ee';
  const WARM_WHITE = '#f6edda';

  // Round stone terrace with two steps and a front stair
  g.add(cyl(3.7, 3.95, 0.2, '#c9c0ad', 0, 0.1, 0, 20));
  g.add(cyl(3.25, 3.55, 0.5, '#efe8d8', 0, 0.42, 0, 20));
  g.add(cyl(3.25, 3.25, 0.12, '#fbf6ea', 0, 0.72, 0, 20));
  for (let i = 0; i < 3; i += 1) {
    g.add(box(2.1 + i * 0.3, 0.16, 0.5, i === 0 ? '#fbf6ea' : '#e2dac8', 0, 0.82 - i * 0.17, 3.35 + i * 0.4));
  }
  for (const x of [-1.25, 1.25]) {
    g.add(box(0.26, 0.72, 0.26, '#e7dfcd', x, 0.86, 4.05));
    g.add(ball(0.16, C.gold, x, 1.28, 4.05, 0));
  }

  // Main keep (white stone) with corner pilasters and a battlement crown
  g.add(box(3.15, 2.95, 2.75, WHITE, 0, 2.25, -0.15));
  for (const [x, z] of [[-1.58, -1.5], [1.58, -1.5], [-1.58, 1.2], [1.58, 1.2]] as [number, number][]) {
    g.add(box(0.26, 2.95, 0.26, WARM_WHITE, x, 2.25, z));
  }
  g.add(box(3.42, 0.24, 3.02, '#eae2d2', 0, 3.74, -0.15));
  // Crenellation merlons on all four sides of the keep
  for (let i = -3; i <= 3; i += 1) {
    g.add(box(0.3, 0.36, 0.3, '#f7f0e2', i * 0.45, 4.02, 1.28));
    g.add(box(0.3, 0.36, 0.3, '#f7f0e2', i * 0.45, 4.02, -1.58));
  }
  for (let i = -2; i <= 2; i += 1) {
    g.add(box(0.3, 0.36, 0.3, '#f7f0e2', -1.6, 4.02, -0.15 + i * 0.5));
    g.add(box(0.3, 0.36, 0.3, '#f7f0e2', 1.6, 4.02, -0.15 + i * 0.5));
  }

  // Arched wooden gate with a stone frame and a gold portcullis
  g.add(box(1.5, 1.72, 0.22, '#e9e1d0', 0, 1.55, 1.26));
  g.add(cyl(0.75, 0.75, 0.22, '#e9e1d0', 0, 2.41, 1.26, 14));
  g.add(box(1.02, 1.5, 0.16, C.woodDark, 0, 1.5, 1.36));
  g.add(cyl(0.51, 0.51, 0.16, C.woodDark, 0, 2.25, 1.36, 12));
  for (let i = -1; i <= 1; i += 1) {
    g.add(box(0.06, 1.34, 0.05, '#d9a13a', i * 0.27, 1.56, 1.45));
  }
  g.add(box(0.94, 0.07, 0.05, '#d9a13a', 0, 1.98, 1.45));
  for (const x of [-0.36, 0.36]) g.add(ball(0.08, C.gold, x, 1.22, 1.47, 0));

  // Warm glowing windows on the front and sides of the keep
  for (const x of [-0.86, 0.86]) {
    g.add(box(0.42, 0.7, 0.1, C.window, x, 2.68, 1.27, WINDOW_GLOW));
    g.add(box(0.42, 0.36, 0.1, C.window, x, 3.36, 1.27, WINDOW_GLOW));
    g.add(box(0.5, 0.09, 0.16, '#e3d9c4', x, 2.28, 1.32));
  }
  for (const z of [-0.75, 0.45]) {
    for (const x of [-1.6, 1.6]) {
      g.add(box(0.1, 0.62, 0.38, C.window, x, 2.72, z, WINDOW_GLOW));
    }
  }

  // Banners on the keep front
  for (const x of [-1.36, 1.36]) {
    g.add(box(0.36, 1.02, 0.07, x < 0 ? C.roofRed : C.roofBlue, x, 2.62, 1.32));
    g.add(box(0.46, 0.09, 0.12, C.gold, x, 3.16, 1.32));
    g.add(box(0.18, 0.18, 0.07, C.gold, x, 2.72, 1.37));
  }

  // Central tall round tower with the big red conical roof and the royal flag
  const spireTop = 6.05;
  g.add(cyl(0.98, 1.18, 2.35, WHITE, 0, 4.75, -0.35, 12));
  g.add(cyl(1.2, 1.2, 0.22, '#eae2d2', 0, spireTop, -0.35, 12));
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    g.add(box(0.3, 0.34, 0.3, '#f7f0e2', Math.cos(a) * 1.06, spireTop + 0.24, -0.35 + Math.sin(a) * 1.06));
  }
  for (const x of [-0.5, 0.5]) {
    g.add(box(0.34, 0.52, 0.1, C.window, x, 5.02, 0.68, WINDOW_GLOW));
  }
  const spireRoofBase = spireTop + 0.38;
  g.add(cone(1.55, 2.75, C.roofRed, 0, spireRoofBase + 1.375, -0.35, 12));
  g.add(cyl(1.62, 1.62, 0.14, C.roofRedDark, 0, spireRoofBase + 0.07, -0.35, 12));
  const spireBallY = spireRoofBase + 2.75 + 0.08;
  g.add(ball(0.17, C.gold, 0, spireBallY, -0.35, 1));
  const topFlag = flag(C.gold, 1.3);
  topFlag.group.position.set(0, spireBallY + 0.05, -0.35);
  g.add(topFlag.group);
  wavers.push(topFlag.wave);

  // Four corner towers (white stone, blue roofs). Back towers are taller.
  const corners: [number, number][] = [
    [-2.0, -1.5],
    [2.0, -1.5],
    [-2.0, 1.1],
    [2.0, 1.1],
  ];
  const towerTop = (z: number): number => 0.95 + (z > 0 ? 3.5 : 4.25);
  corners.forEach(([x, z], index) => {
    const base = 0.95;
    const top = towerTop(z);
    const h = top - base;
    g.add(cyl(0.68, 0.82, h, WHITE, x, base + h / 2, z, 12));
    g.add(cyl(0.9, 0.9, 0.2, '#eae2d2', x, top + 0.04, z, 12));
    for (let i = 0; i < 7; i += 1) {
      const a = (i / 7) * Math.PI * 2 + 0.3;
      g.add(box(0.24, 0.3, 0.24, '#f7f0e2', x + Math.cos(a) * 0.78, top + 0.26, z + Math.sin(a) * 0.78));
    }
    const goldBack = level >= 3 && z < 0;
    const roofColor = goldBack ? C.gold : (index % 2 === 0 ? C.roofBlue : C.roofBlue);
    const roofBase = top + 0.4;
    g.add(cone(1.0, 1.85, roofColor, x, roofBase + 0.925, z, 12, goldBack ? { emissive: C.goldDark, emissiveIntensity: 0.25 } : {}));
    g.add(cyl(1.05, 1.05, 0.12, goldBack ? C.goldDark : C.roofBlueDark, x, roofBase + 0.06, z, 12));
    // Warm slit windows facing the front and the outer side
    g.add(box(0.24, 0.48, 0.1, C.window, x, base + h * 0.62, z + 0.72, WINDOW_GLOW));
    g.add(box(0.1, 0.44, 0.24, C.window, x + (x > 0 ? 0.7 : -0.7), base + h * 0.4, z, WINDOW_GLOW));
    if (z < 0) {
      const cornerFlag = flag(index === 0 ? C.roofRed : C.roofBlue, 0.72);
      cornerFlag.group.position.set(x, roofBase + 1.86, z);
      g.add(cornerFlag.group);
      wavers.push(cornerFlag.wave);
    }
  });

  if (level >= 2) {
    // Golden finials on every corner roof and flags on the front towers
    for (const [x, z] of corners) {
      const roofBase = towerTop(z) + 0.4;
      g.add(ball(0.16, C.gold, x, roofBase + 1.94, z, 1, { emissive: C.goldDark, emissiveIntensity: 0.3 }));
      if (z > 0) {
        const frontFlag = flag(x < 0 ? C.roofBlue : C.roofRed, 0.7);
        frontFlag.group.position.set(x, roofBase + 1.92, z);
        g.add(frontFlag.group);
        wavers.push(frontFlag.wave);
      }
    }
    // Torches at the gate
    for (const x of [-1.3, 1.3]) {
      g.add(cyl(0.09, 0.12, 0.85, C.stone, x, 1.36, 1.85, 6));
      g.add(cyl(0.2, 0.11, 0.2, C.stoneDark, x, 1.82, 1.85, 8));
      const flame = ball(0.2, '#ffd86b', x, 2.06, 1.85, 1, { emissive: '#ff9a3c', emissiveIntensity: 1.25 });
      flame.castShadow = false;
      g.add(flame);
    }
    // Gold trim line under the battlements
    g.add(box(3.22, 0.1, 2.82, C.gold, 0, 3.88, -0.15));
  }

  if (level >= 3) {
    // Crown ring around the central spire
    const crown = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.1, 6, 18), mat(C.gold, { emissive: C.goldDark, emissiveIntensity: 0.35 }));
    crown.rotation.x = Math.PI / 2;
    crown.position.set(0, spireTop + 0.14, -0.35);
    crown.castShadow = true;
    g.add(crown);
    // Gold rings on every tower
    for (const [x, z] of corners) {
      const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.07, 5, 14), mat(C.gold));
      ringMesh.rotation.x = Math.PI / 2;
      ringMesh.position.set(x, towerTop(z) + 0.42, z);
      g.add(ringMesh);
    }
    // Big glowing gold star above the central flag
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), glowMat(C.gold, 0.9));
    star.position.set(0, spireBallY + 1.72, -0.35);
    star.scale.set(1, 1.35, 1);
    g.add(star);
  }

  g.userData.tick = (time: number) => {
    for (const wave of wavers) wave(time);
  };
  return g;
}

/** Fountain near the centre of the island. */
function createFountain(): THREE.Group {
  const g = new THREE.Group();
  g.add(cyl(1.95, 2.08, 0.42, C.stoneLight, 0, 0.21, 0, 18));
  g.add(cyl(1.78, 1.78, 0.1, C.stone, 0, 0.45, 0, 18));
  const water = { roughness: 0.12, metalness: 0.08, emissive: '#1a86c9', emissiveIntensity: 0.35 };
  g.add(cyl(1.56, 1.56, 0.12, C.water, 0, 0.5, 0, 18, water));
  g.add(cyl(0.26, 0.42, 1.05, C.stoneLight, 0, 1.0, 0, 10));
  g.add(cyl(0.82, 0.32, 0.24, C.stone, 0, 1.6, 0, 12));
  g.add(cyl(0.68, 0.68, 0.08, C.water, 0, 1.74, 0, 12, water));
  g.add(ball(0.22, C.gold, 0, 1.94, 0, 1));

  // Water spout and droplets
  const spout = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.13, 0.85, 6),
    glowMat('#bff0ff', 0.7),
  );
  spout.position.set(0, 2.28, 0);
  spout.castShadow = false;
  g.add(spout);

  const drops: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const drop = new THREE.Mesh(new THREE.IcosahedronGeometry(0.085, 0), glowMat('#dff7ff', 0.5));
    drop.position.set(Math.cos(a) * (0.55 + (i % 2) * 0.28), 1.2 + (i % 3) * 0.22, Math.sin(a) * (0.55 + (i % 2) * 0.28));
    drop.castShadow = false;
    g.add(drop);
    drops.push(drop);
  }

  const ripple = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 20), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
  ripple.rotation.x = -Math.PI / 2;
  ripple.position.set(0, 0.57, 0);
  g.add(ripple);

  const ripple2 = ripple.clone();
  ripple2.position.set(0, 0.18, 0);
  ripple2.scale.setScalar(3.4);
  g.add(ripple2);

  g.userData.tick = (time: number) => {
    drops.forEach((drop, i) => {
      drop.position.y = 1.2 + (i % 3) * 0.22 + Math.sin(time * 3 + i * 1.4) * 0.07;
    });
    const s = 1 + ((time * 0.6) % 1) * 1.6;
    ripple.scale.setScalar(s);
    (ripple.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - ((time * 0.6) % 1));
  };
  return g;
}

/** A small old house to the back right of the castle. */
function createOldHouse(): THREE.Group {
  const g = new THREE.Group();
  g.add(box(2.2, 0.55, 1.9, C.stone, 0, 0.27, 0));
  g.add(box(2.2, 1.3, 1.9, C.cream, 0, 1.05, 0));
  g.add(gable(2.65, 2.25, 1.05, C.roofRed, 0, 1.68, 0));
  g.add(box(0.42, 1.0, 0.42, C.stone, 0.72, 2.35, -0.5));
  g.add(box(0.3, 0.16, 0.34, C.stoneDark, 0.72, 2.9, -0.5));
  g.add(box(0.55, 0.9, 0.12, C.woodDark, 0, 0.66, 0.96));
  for (const x of [-0.72, 0.72]) {
    g.add(box(0.4, 0.42, 0.1, C.window, x, 1.05, 0.96, WINDOW_GLOW));
    g.add(box(0.52, 0.09, 0.18, C.wood, x, 0.8, 1.0));
  }

  const puffs = [
    ball(0.2, '#ffffff', 0.72, 3.15, -0.5, 1),
    ball(0.16, '#ffffff', 0.86, 3.45, -0.5, 1),
    ball(0.12, '#ffffff', 0.96, 3.72, -0.5, 1),
  ];
  puffs.forEach((puff) => {
    puff.castShadow = false;
    g.add(puff);
  });

  g.userData.tick = (time: number) => {
    puffs.forEach((puff, i) => {
      puff.position.y = [3.15, 3.45, 3.72][i]! + Math.sin(time * 1.6 + i) * 0.06;
      puff.position.x = 0.72 + i * 0.12 + Math.sin(time * 1.1 + i * 2) * 0.04;
    });
  };
  return g;
}

/** Wooden overlook deck at the front edge of the island. */
function createSkyDeck(): THREE.Group {
  const g = new THREE.Group();
  g.add(box(3.0, 0.22, 2.3, C.wood, 0, 0.06, 0.25));
  for (let i = -2; i <= 2; i += 1) {
    g.add(box(0.08, 0.05, 2.25, C.woodDark, i * 0.55, 0.19, 0.25));
  }
  g.add(box(0.3, 1.7, 0.3, C.woodDark, -1.2, -0.75, 1.15));
  g.add(box(0.3, 1.7, 0.3, C.woodDark, 1.2, -0.75, 1.15));

  const posts: [number, number][] = [
    [-1.42, 1.28],
    [1.42, 1.28],
    [-1.42, -0.78],
    [1.42, -0.78],
  ];
  for (const [x, z] of posts) {
    g.add(cyl(0.07, 0.085, 0.95, C.wood, x, 0.62, z, 6));
  }
  g.add(box(0.09, 0.09, 2.15, C.woodLight, -1.42, 1.05, 0.25));
  g.add(box(0.09, 0.09, 2.15, C.woodLight, 1.42, 1.05, 0.25));
  g.add(box(2.95, 0.09, 0.09, C.woodLight, 0, 1.05, -0.78));

  // Telescope
  const scope = new THREE.Group();
  scope.add(cyl(0.11, 0.17, 1.25, C.roofBlueDark, 0, 0.1, 0, 10));
  scope.add(cyl(0.09, 0.09, 0.34, C.gold, 0, 0.82, 0, 10));
  scope.add(cyl(0.055, 0.075, 0.95, C.woodDark, 0, -0.85, 0, 6));
  scope.position.set(0.8, 1.42, -0.3);
  scope.rotation.z = -0.75;
  g.add(scope);

  // Lanterns on the two front posts
  for (const x of [-1.42, 1.42]) {
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), glowMat('#ffd86b', 1.2));
    lantern.position.set(x, 1.24, 1.28);
    g.add(lantern);
  }

  const deckFlag = flag(C.orange, 0.72);
  deckFlag.group.position.set(-1.42, 1.08, -0.78);
  g.add(deckFlag.group);

  g.userData.tick = (time: number) => {
    deckFlag.wave(time);
    scope.rotation.y = Math.sin(time * 0.5) * 0.35;
  };
  return g;
}

export const FIXED_BUILDERS: Record<FixedId, (level: number) => THREE.Group> = {
  castle: (level: number) => createCastle(level),
  fountain: createFountain,
  old_house: createOldHouse,
  deck: createSkyDeck,
};
