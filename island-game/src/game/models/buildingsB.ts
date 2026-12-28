import * as THREE from 'three';
import { C, WINDOW_GLOW, ball, box, cone, crystal, cyl, flag, glowMat, gable, mat, rock } from './helpers';

/** Library with front columns, a blue roof and a dome. */
export function createLibrary(level: number): THREE.Group {
  const g = new THREE.Group();

  g.add(box(2.3, 1.5, 1.9, C.cream, 0, 0.85, 0));
  g.add(box(2.4, 0.32, 2.0, C.stoneLight, 0, 0.26, 0));
  g.add(gable(2.8, 2.2, 0.95, C.roofBlue, 0, 1.6, 0));

  // Front portico
  for (const x of [-0.85, -0.3, 0.3, 0.85]) {
    g.add(cyl(0.11, 0.13, 1.3, C.stoneLight, x, 0.82, 1.02, 8));
  }
  g.add(box(2.35, 0.16, 0.3, C.stoneLight, 0, 1.5, 1.02));
  g.add(box(1.15, 0.16, 1.5, C.stone, 0, 0.08, 1.25));
  g.add(box(0.62, 0.95, 0.1, C.woodDark, 0, 0.56, 0.97));
  g.add(box(0.56, 0.3, 0.1, C.window, 0, 1.26, 0.96, WINDOW_GLOW));

  for (const x of [-1.17, 1.17]) {
    g.add(box(0.08, 0.5, 0.62, C.window, x, 0.92, 0, WINDOW_GLOW));
  }

  // Dome
  const domeBase = cyl(0.7, 0.78, 0.42, C.stoneLight, 0, 2.3, 0, 12);
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.68, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    mat(level >= 3 ? C.roofBlue : C.roofBlueDark, { metalness: 0.15, roughness: 0.5 }),
  );
  dome.position.set(0, 2.46, 0);
  dome.castShadow = true;
  dome.receiveShadow = true;
  g.add(domeBase, dome);
  g.add(ball(0.12, C.gold, 0, 3.16, 0, 0));

  if (level >= 2) {
    g.add(box(0.9, 1.1, 1.55, C.cream, 1.55, 0.55, -0.1));
    g.add(gable(1.1, 1.75, 0.55, C.roofBlueDark, 1.55, 1.1, -0.1));
    g.add(box(0.34, 0.42, 0.1, C.window, 1.55, 0.72, 0.69, WINDOW_GLOW));
    g.add(box(0.34, 0.42, 0.1, C.window, 2.02, 0.72, -0.1, WINDOW_GLOW));
  }
  if (level >= 3) {
    g.add(cone(0.11, 0.62, C.gold, 0, 3.5, 0, 6));
    g.add(ball(0.09, C.gold, 0, 3.85, 0, 0));
    for (const x of [-1.02, 1.02]) {
      g.add(box(0.3, 0.82, 0.06, C.roofRed, x, 2.05, 1.13));
      g.add(box(0.38, 0.08, 0.1, C.gold, x, 2.5, 1.13));
    }
    // Clock above the door
    const clock = cyl(0.24, 0.24, 0.06, '#fff8e6', 0, 2.02, 1.14, 12);
    clock.rotation.x = Math.PI / 2;
    g.add(clock);
    g.add(box(0.05, 0.16, 0.04, C.dark, 0, 2.08, 1.19));
    g.add(box(0.12, 0.05, 0.04, C.dark, 0.04, 2.02, 1.19));
  }
  return g;
}

/** Gold mine with glowing crystals, rails and a cart full of gold. */
export function createMine(level: number): THREE.Group {
  const g = new THREE.Group();

  // Rock mound
  g.add(rock(1.15, '#8b7d70', -0.6, 0.72, -0.55));
  g.add(rock(0.95, '#a39584', 0.6, 0.58, -0.72));
  g.add(rock(0.78, '#7d7064', 0.9, 0.38, -0.05));
  g.add(rock(0.66, '#94877a', -1.08, 0.32, 0.02));

  // Entrance frame
  g.add(box(0.2, 1.35, 0.26, C.woodDark, -0.5, 0.68, 0.55));
  g.add(box(0.2, 1.35, 0.26, C.woodDark, 0.5, 0.68, 0.55));
  g.add(box(1.5, 0.22, 0.32, C.woodDark, 0, 1.4, 0.55));
  g.add(box(0.95, 1.15, 0.2, '#201b26', 0, 0.58, 0.36));
  const lantern = box(0.13, 0.2, 0.13, C.window, 0, 1.64, 0.58, WINDOW_GLOW);
  g.add(lantern);

  // Rails and sleepers
  for (const x of [-0.28, 0.28]) {
    g.add(box(0.06, 0.07, 1.45, C.metal, x, 0.1, 1.25));
  }
  for (let i = 0; i < 4; i += 1) {
    g.add(box(0.78, 0.06, 0.14, C.woodDark, 0, 0.07, 0.72 + i * 0.37));
  }

  // Mine cart
  g.add(box(0.64, 0.34, 0.72, '#6c7787', 0, 0.44, 1.24));
  g.add(box(0.5, 0.12, 0.56, C.gold, 0, 0.64, 1.24));
  g.add(ball(0.12, C.gold, -0.12, 0.72, 1.18, 0));
  g.add(ball(0.1, C.gold, 0.14, 0.7, 1.3, 0));
  for (const [wx, wz] of [[-0.36, 1.0], [0.36, 1.0], [-0.36, 1.48], [0.36, 1.48]] as [number, number][]) {
    const wheel = cyl(0.13, 0.13, 0.08, '#3b3f49', wx, 0.22, wz, 8);
    wheel.rotation.z = Math.PI / 2;
    g.add(wheel);
  }

  // Gold and gem crystals
  const crystals: THREE.Mesh[] = [];
  const addCrystal = (x: number, y: number, z: number, size: number, color: string): void => {
    const c = crystal(size, color, x, y, z);
    g.add(c);
    crystals.push(c);
  };
  addCrystal(-0.88, 0.42, -0.05, 0.3, C.gold);
  addCrystal(0.82, 0.48, 0.3, 0.26, C.gold);
  addCrystal(-0.4, 0.2, 0.95, 0.2, C.gold);
  if (level >= 2) {
    addCrystal(1.0, 0.34, -0.36, 0.25, '#6fe3ff');
    addCrystal(-1.18, 0.3, 0.42, 0.23, C.gold);
    // Wooden sign
    g.add(box(0.07, 0.6, 0.07, C.woodDark, 1.25, 0.3, 0.72));
    g.add(box(0.44, 0.28, 0.07, C.woodLight, 1.25, 0.62, 0.72));
  }
  if (level >= 3) {
    addCrystal(0.12, 0.44, 1.0, 0.28, C.gold);
    addCrystal(0.98, 0.68, -0.5, 0.24, '#6fe3ff');
    addCrystal(-0.72, 0.66, -0.95, 0.26, C.gold);
    // Small derrick over the entrance
    g.add(box(0.1, 1.7, 0.1, C.wood, -0.62, 0.85, -0.1));
    g.add(box(0.1, 1.7, 0.1, C.wood, 0.62, 0.85, -0.1));
    g.add(box(1.5, 0.12, 0.12, C.wood, 0, 1.72, -0.1));
    g.add(box(0.5, 0.22, 0.5, C.gold, 0, 1.95, -0.1));
  }

  g.userData.tick = (time: number) => {
    crystals.forEach((c, i) => {
      c.rotation.y = time * 0.6 + i;
      const s = 1 + Math.sin(time * 2.2 + i * 1.3) * 0.08;
      c.scale.set(0.8 * s, 1.4 * s, 0.8 * s);
    });
  };
  return g;
}

/** Tall watchtower with battlements and a flag. */
export function createWatchtower(level: number): THREE.Group {
  const g = new THREE.Group();
  const towerH = 2.9 + (level - 1) * 0.65;
  const top = 0.65 + towerH;

  g.add(cyl(0.98, 1.16, 0.65, C.stone, 0, 0.33, 0, 12));
  g.add(cyl(0.55, 0.84, towerH, C.stoneLight, 0, 0.65 + towerH / 2, 0, 12));

  // Arrow slits on the front wall
  for (const y of [1.4, 2.3, 3.1]) {
    if (y > top - 0.5) continue;
    const radius = 0.84 - ((y - 0.65) / towerH) * 0.29;
    g.add(box(0.15, 0.36, 0.08, '#4a4657', 0, y, radius));
  }

  // Platform and battlements
  g.add(cyl(0.95, 0.75, 0.22, C.wood, 0, top + 0.1, 0, 12));
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    g.add(box(0.2, 0.32, 0.2, C.stoneLight, Math.cos(a) * 0.82, top + 0.36, Math.sin(a) * 0.82));
  }
  g.add(cone(0.94, 1.15, level >= 3 ? C.roofGold : C.roofBlue, 0, top + 1.02, 0, 10));
  g.add(box(0.52, 0.82, 0.14, C.woodDark, 0, 1.06, 0.79));
  g.add(ball(0.08, C.gold, 0.15, 1.04, 0.88, 0));

  const towerFlag = flag(C.roofRed, 0.85);
  towerFlag.group.position.set(0, top + 1.56, 0);
  g.add(towerFlag.group);

  // Hanging banners from level 2
  if (level >= 2) {
    for (const x of [-0.58, 0.58]) {
      g.add(box(0.28, 0.8, 0.06, x < 0 ? C.roofBlue : C.roofRed, x, top - 0.15, 0.86));
      g.add(box(0.36, 0.08, 0.1, C.gold, x, 0.22 + top - 0.15, 0.86));
    }
    g.add(box(0.16, 0.24, 0.16, C.window, 0, top + 0.32, 0, WINDOW_GLOW));
  }
  // Beacon orb from level 3
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.15, 0), glowMat('#ffe27a', 1.5));
  if (level >= 3) {
    orb.position.set(0, top + 1.04, 0.92);
    g.add(orb);
    g.add(ball(0.14, C.gold, 0, top + 1.72, 0, 0));
  }

  g.userData.tick = (time: number) => {
    towerFlag.wave(time);
    if (level >= 3) {
      const m = orb.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 1.1 + Math.sin(time * 3) * 0.4;
    }
  };
  return g;
}

/** Academy: school building with columns, a bell tower and banners. */
export function createAcademy(level: number): THREE.Group {
  const g = new THREE.Group();

  g.add(box(2.4, 1.55, 1.9, C.cream, 0, 0.95, 0));
  g.add(box(2.52, 0.36, 2.02, C.stoneLight, 0, 0.3, 0));
  g.add(gable(2.85, 2.25, 0.95, C.roofTeal, 0, 1.72, 0));

  for (const x of [-0.82, -0.3, 0.3, 0.82]) {
    g.add(cyl(0.1, 0.12, 1.2, C.white, x, 0.92, 1.0, 8));
  }
  g.add(box(2.15, 0.14, 0.28, C.white, 0, 1.56, 1.0));
  g.add(box(1.05, 0.15, 1.35, C.stone, 0, 0.2, 1.2));
  g.add(box(0.6, 0.95, 0.1, C.woodDark, 0, 0.72, 0.96));
  g.add(box(0.5, 0.32, 0.1, C.window, 0, 1.32, 0.96, WINDOW_GLOW));
  for (const x of [-1.18, 1.18]) {
    g.add(box(0.08, 0.5, 0.62, C.window, x, 1.0, 0, WINDOW_GLOW));
  }

  // Bell tower at the back
  g.add(box(0.62, 1.15, 0.62, C.cream, 0, 2.28, -0.35));
  g.add(box(0.7, 0.14, 0.7, C.stoneLight, 0, 2.88, -0.35));
  const bell = ball(0.16, C.gold, 0, 2.72, -0.02, 0);
  g.add(bell);
  g.add(cone(0.56, 1.0, C.roofTeal, 0, 3.42, -0.35, 4));

  if (level >= 2) {
    g.add(box(0.95, 1.15, 1.5, C.cream, -1.56, 0.72, -0.05));
    g.add(gable(1.15, 1.72, 0.56, C.roofTealDark, -1.56, 1.3, -0.05));
    g.add(box(0.34, 0.42, 0.1, C.window, -1.56, 0.85, 0.71, WINDOW_GLOW));
    g.add(box(0.34, 0.42, 0.1, C.window, -2.04, 0.85, -0.05, WINDOW_GLOW));
  }
  if (level >= 3) {
    g.add(cone(0.3, 0.6, C.gold, 0, 4.2, -0.35, 6));
    const star = crystal(0.18, C.gold, 0, 4.65, -0.35);
    g.add(star);
    for (const x of [-1.0, 1.0]) {
      g.add(cyl(0.04, 0.05, 1.5, C.woodDark, x, 1.3, 1.12, 6));
      const banner = flag(x < 0 ? C.roofBlue : C.gold, 0.6);
      banner.group.position.set(x, 1.55, 1.12);
      g.add(banner.group);
    }
    const clock = cyl(0.26, 0.26, 0.06, '#fff8e6', 0, 2.28, 0.02, 12);
    clock.rotation.x = Math.PI / 2;
    g.add(clock);
    g.add(box(0.05, 0.17, 0.04, C.dark, 0, 2.34, 0.07));
    g.add(box(0.12, 0.05, 0.04, C.dark, 0.04, 2.28, 0.07));
    g.userData.tick = (time: number) => {
      star.rotation.y = time * 1.2;
    };
  }
  return g;
}

/** Observatory: stone base, dome and a big telescope. */
export function createObservatory(level: number): THREE.Group {
  const g = new THREE.Group();

  g.add(cyl(1.25, 1.45, 0.85, C.stoneLight, 0, 0.42, 0, 14));
  g.add(cyl(1.16, 1.26, 0.16, C.stone, 0, 0.9, 0, 14));
  if (level >= 2) {
    g.add(cyl(1.46, 1.46, 0.12, C.stone, 0, 0.99, 0, 16));
  }

  const domeMat = mat(level >= 3 ? C.roofGold : C.roofBlue, {
    metalness: level >= 3 ? 0.4 : 0.1,
    roughness: 0.45,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.05, 14, 9, 0, Math.PI * 2, 0, Math.PI / 2), domeMat);
  dome.position.set(0, 0.96, 0);
  dome.castShadow = true;
  dome.receiveShadow = true;
  g.add(dome);

  if (level >= 3) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.06, 6, 20), mat(C.roofBlueDark));
    rib.rotation.x = Math.PI / 2;
    rib.position.set(0, 1.07, 0);
    rib.castShadow = true;
    g.add(rib);
  }

  // Slit and door
  g.add(box(0.26, 0.52, 0.1, '#273449', 0, 1.62, 0.86));
  g.add(box(0.52, 0.78, 0.12, C.woodDark, 0, 0.47, 1.34));
  g.add(ball(0.06, C.gold, 0.16, 0.47, 1.41, 0));
  for (const x of [-0.88, 0.88]) {
    g.add(box(0.32, 0.3, 0.12, C.window, x, 0.58, 1.08, WINDOW_GLOW));
  }

  // Telescope
  const scope = new THREE.Group();
  scope.add(cyl(0.13, 0.19, 1.45, level >= 3 ? C.gold : C.roofBlueDark, 0, 0.72, 0, 10));
  scope.add(cyl(0.22, 0.22, 0.12, C.gold, 0, 1.42, 0, 10));
  const lens = new THREE.Mesh(new THREE.IcosahedronGeometry(0.14, 0), glowMat('#fff0a8', 0.9));
  lens.position.set(0, 1.55, 0);
  lens.castShadow = false;
  scope.add(lens);
  scope.position.set(0.1, 1.3, 0.6);
  scope.rotation.x = 0.8;
  g.add(scope);

  if (level >= 3) {
    const star = crystal(0.2, '#ffe27a', 0, 2.24, 0);
    g.add(star);
    g.userData.tick = (time: number) => {
      scope.rotation.y = Math.sin(time * 0.4) * 0.6;
      star.rotation.y = time * 1.1;
    };
  } else {
    g.userData.tick = (time: number) => {
      scope.rotation.y = Math.sin(time * 0.4) * 0.45;
    };
  }
  return g;
}
