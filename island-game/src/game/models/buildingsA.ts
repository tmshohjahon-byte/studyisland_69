import * as THREE from 'three';
import { C, WINDOW_GLOW, ball, box, cone, cyl, flag, gable } from './helpers';

/** Windmill: cream tower, red roof and four spinning sails. */
export function createWindmill(level: number): THREE.Group {
  const g = new THREE.Group();
  const towerH = 2.5 + (level - 1) * 0.55;

  g.add(cyl(0.95, 1.45, towerH, C.cream, 0, towerH / 2, 0, 10));
  g.add(cyl(1.52, 1.58, 0.2, C.stoneLight, 0, 0.1, 0, 12));
  g.add(cone(1.22, 1.15, C.roofRed, 0, towerH + 0.57, 0, 10));

  if (level >= 2) {
    g.add(cyl(1.32, 1.24, 0.14, C.wood, 0, towerH * 0.55, 0, 12));
    g.add(cone(1.2, 0.28, C.roofRedDark, 0, towerH + 1.2, 0, 10));
  }
  if (level >= 3) {
    g.add(ball(0.16, C.gold, 0, towerH + 1.46, 0, 0));
    const topFlag = flag(C.gold, 0.55);
    topFlag.group.position.set(0, towerH + 1.5, 0);
    g.add(topFlag.group);
    g.userData.tick = (time: number, dt: number) => {
      hub.rotation.z -= dt * 1.35;
      topFlag.wave(time);
    };
  }

  g.add(box(0.52, 0.88, 0.16, C.woodDark, 0, 0.48, 1.22));
  g.add(box(0.36, 0.42, 0.1, C.window, 0, towerH * 0.6, 0.99, WINDOW_GLOW));

  const hub = new THREE.Group();
  const axle = cyl(0.14, 0.18, 0.42, C.woodDark, 0, 0, 0, 8);
  axle.rotation.x = Math.PI / 2;
  hub.add(axle);
  for (let i = 0; i < 4; i += 1) {
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI) / 2;
    arm.add(box(0.13, 1.95, 0.08, C.woodDark, 0, 0.98, 0.04));
    arm.add(box(0.52, 1.36, 0.05, level >= 2 ? C.roofRed : C.cream, 0.31, 1.08, 0.06));
    if (level >= 3) arm.add(box(0.62, 0.13, 0.07, C.gold, 0.31, 1.8, 0.09));
    hub.add(arm);
  }
  hub.position.set(0, towerH * 0.78, 1.3);
  g.add(hub);

  if (level < 3) {
    g.userData.tick = (_time: number, dt: number) => {
      hub.rotation.z -= dt * (level >= 2 ? 1.1 : 0.9);
    };
  }
  return g;
}

/** Flower garden: soil beds of flowers, a rose arch and (higher levels) a bird bath and butterflies. */
export function createGarden(level: number): THREE.Group {
  const g = new THREE.Group();
  const rows = level === 1 ? 3 : 4;
  const bedDepth = rows * 0.48 + 0.16;
  const bedZ = 0.35;

  g.add(box(2.66, 0.1, bedDepth + 0.22, C.woodLight, 0, 0.05, bedZ));
  g.add(box(2.46, 0.16, bedDepth, C.soil, 0, 0.11, bedZ));

  const colors = [C.pink, C.gold, '#ffffff', C.purple, C.orange];
  const total = level === 1 ? 12 : level === 2 ? 20 : 28;
  let count = 0;
  for (let row = 0; row < rows && count < total; row += 1) {
    for (let col = 0; col < 5 && count < total; col += 1) {
      const x = -1.0 + col * 0.5;
      const z = bedZ - bedDepth / 2 + 0.36 + row * 0.48;
      const stemH = 0.28 + ((row + col) % 3) * 0.07;
      g.add(cyl(0.025, 0.03, stemH, C.leafDark, x, 0.18 + stemH / 2, z, 5));
      g.add(ball(0.11, colors[(row + col) % colors.length]!, x, 0.2 + stemH, z, 0));
    }
    count += 5;
  }

  // Rose arch at the back of the garden
  const archZ = bedZ - bedDepth / 2 - 0.22;
  const postColor = level >= 3 ? C.white : C.woodLight;
  g.add(cyl(0.07, 0.08, 1.55, postColor, -0.92, 0.78, archZ, 6));
  g.add(cyl(0.07, 0.08, 1.55, postColor, 0.92, 0.78, archZ, 6));
  g.add(box(2.0, 0.11, 0.11, postColor, 0, 1.57, archZ));
  for (let i = -2; i <= 2; i += 1) {
    g.add(ball(0.13, i % 2 === 0 ? C.pink : C.leaf, i * 0.36, 1.45 + (i % 2 === 0 ? 0.1 : 0), archZ, 0));
  }
  for (let i = 0; i < 3; i += 1) {
    g.add(ball(0.11, C.pink, -0.92, 0.5 + i * 0.35, archZ, 0));
    g.add(ball(0.11, C.pink, 0.92, 0.6 + i * 0.35, archZ, 0));
  }

  if (level >= 2) {
    // Bird bath on the right side
    g.add(cyl(0.06, 0.1, 0.72, C.stoneLight, 1.42, 0.36, 1.15, 6));
    g.add(cyl(0.34, 0.12, 0.14, C.stoneLight, 1.42, 0.78, 1.15, 10));
    g.add(cyl(0.27, 0.27, 0.06, C.water, 1.42, 0.86, 1.15, 10, { roughness: 0.15, emissive: '#1a86c9', emissiveIntensity: 0.35 }));
  }
  if (level >= 3) {
    // Garden gate roof makes the arch a little pavilion
    g.add(cone(0.55, 0.5, C.roofTeal, 0, 1.95, archZ, 4));
    g.add(ball(0.1, C.gold, 0, 2.24, archZ, 0));
    // Two little butterflies
    const butterflies: THREE.Group[] = [];
    for (let i = 0; i < 2; i += 1) {
      const b = new THREE.Group();
      const wingColor = i === 0 ? C.gold : C.pink;
      b.add(box(0.16, 0.05, 0.1, wingColor, 0.09, 0, 0));
      b.add(box(0.16, 0.05, 0.1, wingColor, -0.09, 0, 0));
      b.add(box(0.04, 0.04, 0.14, '#4a3a55', 0, 0, 0));
      b.position.set(0, 1.05, 0.4);
      g.add(b);
      butterflies.push(b);
    }
    const previousTick = g.userData.tick as ((time: number, dt: number) => void) | undefined;
    g.userData.tick = (time: number, dt: number) => {
      previousTick?.(time, dt);
      butterflies.forEach((b, i) => {
        const a = time * 1.3 + i * 2.4;
        b.position.set(Math.cos(a) * 0.85, 1.05 + Math.sin(time * 2.6 + i) * 0.22, 0.45 + Math.sin(a) * 0.7);
        b.rotation.y = -a;
      });
    };
  }
  return g;
}

/** Cozy cottage with a red roof and a smoking chimney. */
export function createCottage(level: number): THREE.Group {
  const g = new THREE.Group();
  const wavers: Array<(time: number) => void> = [];

  g.add(box(2.4, 1.7, 2.0, C.cream, 0, 0.85, 0));
  g.add(gable(2.85, 2.3, 1.1, C.roofRed, 0, 1.7, 0));
  g.add(box(0.4, 1.05, 0.4, C.stone, 0.72, 2.5, -0.45));
  g.add(box(0.46, 0.1, 0.46, C.stoneDark, 0.72, 3.04, -0.45));
  g.add(box(0.58, 0.95, 0.12, C.woodDark, 0, 0.5, 1.02));
  g.add(ball(0.06, C.gold, 0.2, 0.52, 1.1));

  for (const x of [-0.78, 0.78]) {
    g.add(box(0.44, 0.46, 0.1, C.window, x, 0.98, 1.02, WINDOW_GLOW));
    g.add(box(0.56, 0.1, 0.18, C.wood, x, 0.72, 1.06));
    g.add(ball(0.09, C.pink, x - 0.14, 0.84, 1.1, 0));
    g.add(ball(0.09, C.gold, x + 0.14, 0.84, 1.1, 0));
  }

  const puffs = [ball(0.19, '#ffffff', 0.74, 3.3, -0.45, 1), ball(0.15, '#ffffff', 0.88, 3.6, -0.45, 1)];
  puffs.forEach((puff) => {
    puff.castShadow = false;
    g.add(puff);
  });

  if (level >= 2) {
    g.add(box(1.0, 1.25, 1.5, C.cream, 1.68, 0.62, -0.1));
    g.add(gable(1.2, 1.7, 0.62, C.roofRedDark, 1.68, 1.24, -0.1));
    g.add(box(0.36, 0.4, 0.1, C.window, 1.68, 0.76, 0.68, WINDOW_GLOW));
  }
  if (level >= 3) {
    // Betten roof: dormer window, weathervane and a second chimney
    g.add(box(0.62, 0.5, 0.5, C.cream, 0, 2.55, 0.15));
    g.add(gable(0.84, 0.62, 0.4, C.roofRedDark, 0, 2.8, 0.15));
    g.add(box(0.3, 0.28, 0.1, C.window, 0, 2.6, 0.42, WINDOW_GLOW));
    g.add(cyl(0.025, 0.03, 0.6, C.woodDark, 0, 3.05, 0.15, 6));
    g.add(box(0.36, 0.07, 0.06, C.gold, 0.08, 3.3, 0.15));
    const weather = flag(C.gold, 0.5);
    weather.group.position.set(-0.28, 2.9, -0.45);
    g.add(weather.group);
    wavers.push(weather.wave);
    g.add(box(0.36, 0.8, 0.36, C.stone, -0.75, 2.35, -0.45));
  }

  g.userData.tick = (time: number) => {
    puffs.forEach((puff, i) => {
      puff.position.y = [3.3, 3.6][i]! + Math.sin(time * 1.7 + i) * 0.06;
    });
    for (const wave of wavers) wave(time);
  };
  return g;
}

/** Farm with a red barn, silo, crop rows and (higher levels) a scarecrow and fence. */
export function createFarm(level: number): THREE.Group {
  const g = new THREE.Group();

  // Barn
  g.add(box(1.7, 1.35, 1.5, C.red, -0.55, 0.68, -0.35));
  g.add(gable(2.05, 1.78, 0.8, C.roofRedDark, -0.55, 1.36, -0.35));
  g.add(box(0.62, 0.86, 0.1, C.white, -0.55, 0.44, 0.42));
  g.add(box(0.62, 0.1, 0.12, C.red, -0.55, 0.44, 0.44));
  g.add(box(0.08, 0.9, 0.12, C.red, -0.55, 0.44, 0.44));
  g.add(box(0.34, 0.34, 0.1, C.window, -0.55, 1.06, 0.42, WINDOW_GLOW));

  // Silo
  g.add(cyl(0.42, 0.46, 1.9, C.cream, 0.85, 0.95, -0.85, 10));
  g.add(cyl(0.45, 0.45, 0.14, C.stoneLight, 0.85, 1.22, -0.85, 10));
  g.add(cone(0.52, 0.62, C.roofBlue, 0.85, 2.22, -0.85, 10));
  g.add(ball(0.1, C.gold, 0.85, 2.58, -0.85, 0));

  // Crop field
  const rows = level === 1 ? 2 : 3;
  for (let r = 0; r < rows; r += 1) {
    const z = 0.62 + r * 0.48;
    g.add(box(2.4, 0.1, 0.3, C.soil, 0, 0.08, z));
    const pumpkins = level >= 3 && r === rows - 1;
    for (let c = 0; c < 5; c += 1) {
      const x = -0.92 + c * 0.46;
      g.add(cyl(0.02, 0.025, 0.14, C.leafDark, x, 0.16, z, 5));
      g.add(pumpkins ? ball(0.17, C.orange, x, 0.28, z, 0) : ball(0.13, C.leafLight, x, 0.25, z, 0));
    }
  }

  if (level >= 2) {
    // Scarecrow
    g.add(cyl(0.05, 0.06, 1.12, C.woodDark, 1.12, 0.56, 0.35, 6));
    g.add(box(0.82, 0.07, 0.07, C.woodDark, 1.12, 0.86, 0.35));
    g.add(box(0.34, 0.4, 0.2, C.roofBlue, 1.12, 0.8, 0.35));
    g.add(ball(0.16, '#ffe0b0', 1.12, 1.22, 0.35, 0));
    g.add(cone(0.23, 0.26, C.wood, 1.12, 1.44, 0.35, 8));
  }
  if (level >= 3) {
    for (let i = 0; i < 6; i += 1) {
      g.add(box(0.07, 0.44, 0.07, C.white, -1.2 + i * 0.48, 0.22, 1.62));
    }
    g.add(box(2.5, 0.07, 0.06, C.white, 0, 0.34, 1.62));
  }

  g.add(cyl(0.2, 0.2, 0.32, '#f0c756', -1.24, 0.16, 0.12, 8));
  return g;
}

/** Lumber yard with a shed, log stacks and a spinning saw blade. */
export function createLumberyard(level: number): THREE.Group {
  const g = new THREE.Group();

  // Shed
  for (const [x, z] of [[-0.9, -0.95], [0.9, -0.95], [-0.9, 0.05], [0.9, 0.05]] as [number, number][]) {
    g.add(box(0.14, 1.55, 0.14, C.wood, x, 0.78, z));
  }
  const roof = box(2.3, 0.14, 1.5, C.woodDark, 0, 1.66, -0.45);
  roof.rotation.x = 0.13;
  g.add(roof);
  g.add(box(2.0, 1.12, 0.12, C.woodLight, 0, 0.74, -0.98));
  g.add(box(0.6, 1.2, 0.1, C.wood, 1.35, 0.62, -0.98));

  // Log stack helper
  const makeLog = (): THREE.Group => {
    const log = new THREE.Group();
    const body = cyl(0.16, 0.16, 1.25, C.wood, 0, 0, 0, 8);
    body.rotation.z = Math.PI / 2;
    log.add(body);
    for (const x of [-0.63, 0.63]) {
      const end = cyl(0.115, 0.115, 0.03, '#f0d9a8', x, 0, 0, 8);
      end.rotation.z = Math.PI / 2;
      end.castShadow = false;
      log.add(end);
    }
    return log;
  };

  const pile = new THREE.Group();
  const spots: [number, number, number, THREE.ColorRepresentation][] = [
    [0.55, 0.17, 0.18, C.wood],
    [0.55, 0.17, 0.58, C.woodLight],
    [0.55, 0.17, 0.98, C.wood],
    [0.55, 0.45, 0.38, C.woodLight],
    [0.55, 0.45, 0.78, C.wood],
    [0.55, 0.73, 0.58, C.woodLight],
  ];
  for (const [x, y, z, color] of spots) {
    const log = makeLog();
    log.position.set(x, y, z);
    const body = log.children[0] as THREE.Mesh;
    (body.material as THREE.MeshStandardMaterial).color.set(color);
    pile.add(log);
  }
  g.add(pile);

  if (level >= 2) {
    for (const [x, y, z] of [[0.15, 0.16, 1.15], [0.45, 0.16, 1.15]] as [number, number, number][]) {
      const log = makeLog();
      log.position.set(x - 0.45, y, z - 0.25);
      g.add(log);
    }
  }
  if (level >= 3) {
    for (const [x, y, z] of [[-0.9, 0.16, 0.55], [-0.6, 0.16, 0.55], [-0.75, 0.44, 0.55]] as [number, number, number][]) {
      const log = makeLog();
      log.position.set(x, y, z);
      log.scale.setScalar(0.9);
      g.add(log);
    }
  }

  // Tree stump
  g.add(cyl(0.32, 0.42, 0.36, C.wood, -0.92, 0.18, 1.05, 9));
  g.add(cyl(0.27, 0.27, 0.04, '#f0d9a8', -0.92, 0.38, 1.05, 9));

  // Saw table with spinning blade
  g.add(box(0.72, 0.5, 0.55, C.woodDark, -0.2, 0.25, 0.55));
  const sawSpin = new THREE.Group();
  const blade = cyl(0.36, 0.36, 0.06, level >= 3 ? C.gold : C.silver, 0, 0, 0, 12, { metalness: 0.5, roughness: 0.3 });
  blade.rotation.x = Math.PI / 2;
  sawSpin.add(blade);
  sawSpin.position.set(-0.2, 0.86, 0.55);
  g.add(sawSpin);

  // Crane from level 2
  if (level >= 2) {
    g.add(cyl(0.09, 0.11, 2.5, C.wood, -1.2, 1.25, -0.2, 6));
    g.add(box(1.7, 0.12, 0.12, C.woodDark, -0.45, 2.42, -0.2));
    g.add(cyl(0.025, 0.025, 1.05, C.dark, 0.35, 1.86, -0.2, 5));
    const hanging = makeLog();
    hanging.position.set(0.35, 1.22, -0.2);
    hanging.scale.setScalar(0.8);
    g.add(hanging);
  }
  if (level >= 3) {
    const shedFlag = flag(C.gold, 0.55);
    shedFlag.group.position.set(0.9, 1.65, -0.95);
    g.add(shedFlag.group);
    g.userData.tick = (time: number, dt: number) => {
      sawSpin.rotation.z -= dt * 5;
      shedFlag.wave(time);
    };
  } else {
    g.userData.tick = (_time: number, dt: number) => {
      sawSpin.rotation.z -= dt * 4;
    };
  }
  return g;
}

