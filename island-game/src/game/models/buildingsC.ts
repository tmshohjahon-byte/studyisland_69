import * as THREE from 'three';
import { C, WINDOW_GLOW, ball, box, cone, cyl, flag, glowMat, gable, mat } from './helpers';

/** School: a bright one-room school with a teal roof and a bell tower. */
export function createSchool(level: number): THREE.Group {
  const g = new THREE.Group();
  const wavers: Array<(time: number) => void> = [];

  // Main hall
  g.add(box(2.3, 0.22, 1.7, C.stoneLight, 0, 0.42, 0));
  g.add(box(2.24, 1.12, 1.64, C.cream, 0, 1.07, 0));
  g.add(gable(2.62, 2.0, 1.0, C.roofTeal, 0, 1.63, 0));
  g.add(gable(2.7, 0.12, 1.04, C.roofTealDark, 0, 1.62, 1.0));

  // Door and steps
  g.add(box(0.62, 0.95, 0.12, C.woodDark, 0, 0.98, 0.86));
  g.add(ball(0.05, C.gold, 0.18, 0.98, 0.94));
  g.add(box(0.95, 0.12, 0.5, C.stone, 0, 0.44, 1.08));
  g.add(box(1.15, 0.1, 0.36, C.stone, 0, 0.34, 1.3));

  // Windows
  for (const x of [-0.78, 0.78]) {
    g.add(box(0.42, 0.46, 0.1, C.window, x, 1.18, 0.83, WINDOW_GLOW));
    g.add(box(0.52, 0.07, 0.16, C.wood, x, 0.9, 0.86));
  }

  // Bell tower on the roof
  g.add(box(0.62, 0.8, 0.62, C.cream, 0, 2.42, -0.32));
  g.add(box(0.35, 0.38, 0.66, C.woodDark, 0, 2.48, -0.32));
  g.add(cone(0.5, 0.66, C.roofBlue, 0, 3.12, -0.32, 8));
  const bell = ball(0.14, C.gold, 0, 2.42, -0.32, 1, { emissive: C.gold, emissiveIntensity: 0.25 });
  g.add(bell);
  const roofFlag = flag(level >= 3 ? C.gold : C.red, 0.52);
  roofFlag.group.position.set(0, 3.4, -0.32);
  g.add(roofFlag.group);
  wavers.push(roofFlag.wave);

  if (level >= 2) {
    // Side wing with its own roof
    g.add(box(1.02, 1.0, 1.3, C.cream, -1.58, 1.01, 0.18));
    g.add(box(1.06, 0.18, 1.34, C.stoneLight, -1.58, 0.46, 0.18));
    g.add(gable(1.34, 1.6, 0.72, C.roofTeal, -1.58, 1.5, 0.18));
    g.add(box(0.36, 0.42, 0.1, C.window, -1.58, 1.12, 0.86, WINDOW_GLOW));
    g.add(box(0.5, 0.12, 0.5, C.roofTealDark, -1.58, 2.08, 0.18));
    // Clock in the front gable
    g.add(cyl(0.26, 0.26, 0.08, C.white, 0, 2.02, 0.87, 14, { roughness: 0.5 }));
    g.add(box(0.05, 0.18, 0.05, C.dark, 0, 2.09, 0.92));
    g.add(box(0.14, 0.05, 0.05, C.dark, 0.05, 2.02, 0.92));
    // Flower box under the windows
    g.add(box(1.9, 0.12, 0.22, C.wood, 0, 0.75, 1.0));
    for (const x of [-0.78, -0.5, 0.5, 0.78]) g.add(ball(0.09, C.pink, x, 0.86, 1.0, 0));
  }

  if (level >= 3) {
    // White portico with columns
    for (const x of [-1.05, -0.4, 0.4, 1.05]) {
      g.add(cyl(0.065, 0.075, 0.9, C.white, x, 0.98, 1.32, 8));
    }
    g.add(box(2.5, 0.12, 0.66, C.white, 0, 1.48, 1.3));
    g.add(gable(2.56, 0.7, 0.34, C.gold, 0, 1.54, 1.3));
    // Gold bell
    bell.material = glowMat(C.gold, 0.5);
    // School banners
    for (const x of [-1.2, 1.2]) {
      g.add(box(0.3, 0.85, 0.06, x < 0 ? C.roofRed : C.roofBlue, x, 1.72, 0.88));
      g.add(box(0.38, 0.07, 0.1, C.gold, x, 2.16, 0.88));
    }
    // A second flag on the wing
    const wingFlag = flag(C.roofBlue, 0.42);
    wingFlag.group.position.set(-1.58, 2.06, 0.18);
    g.add(wingFlag.group);
    wavers.push(wingFlag.wave);
  }

  g.userData.tick = (time: number) => {
    for (const wave of wavers) wave(time);
  };
  return g;
}

/** Laboratory: a round lab with a glass dome, bubbling flasks and (higher levels) spinning atoms. */
export function createLaboratory(level: number): THREE.Group {
  const g = new THREE.Group();
  const wavers: Array<(time: number) => void> = [];

  // Round stone hall
  g.add(cyl(1.05, 1.18, 0.22, C.stoneDark, 0, 0.36, 0, 14));
  g.add(cyl(0.98, 1.04, 1.05, C.stoneLight, 0, 0.95, 0, 14));
  g.add(cyl(1.04, 1.04, 0.12, C.stone, 0, 1.5, 0, 14));

  // Door and round windows
  g.add(box(0.56, 0.88, 0.14, C.roofBlueDark, 0, 0.86, 1.0));
  g.add(ball(0.05, C.gold, 0.16, 0.86, 1.08));
  for (const a of [0.85, -0.85, 2.2]) {
    const wx = Math.sin(a) * 1.0;
    const wz = Math.cos(a) * 1.0;
    g.add(box(0.34, 0.34, 0.1, C.window, wx, 1.12, wz, WINDOW_GLOW).rotateY(a));
  }

  // Glass dome
  const glass = mat('#bfeeff', {
    transparent: true,
    opacity: 0.62,
    roughness: 0.12,
    metalness: 0.1,
    emissive: '#4fc3ff',
    emissiveIntensity: 0.25,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.92, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), glass);
  dome.position.y = 1.56;
  dome.castShadow = true;
  g.add(dome);
  // Dome ribs
  for (let i = 0; i < 4; i += 1) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.035, 5, 12, Math.PI), mat(C.silver));
    rib.rotation.y = (i / 4) * Math.PI;
    rib.position.y = 1.56;
    g.add(rib);
  }

  // Glowing core and bubbles inside the dome
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), glowMat('#8be9ff', 1.1));
  core.position.y = 1.86;
  g.add(core);
  const bubbles: { mesh: THREE.Mesh; baseY: number; phase: number; spread: number }[] = [];
  for (let i = 0; i < 5; i += 1) {
    const bubble = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.07 + (i % 2) * 0.03, 0),
      glowMat(i % 2 === 0 ? '#d9f7ff' : '#ffd0f0', 0.7),
    );
    const a = (i / 5) * Math.PI * 2;
    const spread = 0.42 + (i % 3) * 0.1;
    const baseY = 1.66;
    bubble.position.set(Math.cos(a) * spread, baseY, Math.sin(a) * spread);
    g.add(bubble);
    bubbles.push({ mesh: bubble, baseY, phase: i * 1.2, spread });
  }

  // Flask tank on the left with purple liquid
  const tankX = -1.05;
  const tankZ = 0.3;
  g.add(cyl(0.26, 0.3, 0.72, C.purple, tankX, 0.86, tankZ, 10, { emissive: '#6d3fd6', emissiveIntensity: 0.25 }));
  g.add(cyl(0.3, 0.32, 0.1, C.metal, tankX, 0.46, tankZ, 10));
  g.add(cyl(0.12, 0.26, 0.22, C.metal, tankX, 1.32, tankZ, 10));
  g.add(cyl(0.05, 0.05, 0.35, C.metal, tankX, 1.6, tankZ, 6));

  if (level >= 2) {
    // Green glowing tank on the right
    const tankX2 = 1.05;
    const tankZ2 = -0.1;
    g.add(cyl(0.28, 0.32, 0.82, '#49d68a', tankX2, 0.9, tankZ2, 10, { emissive: '#1f9e5c', emissiveIntensity: 0.35 }));
    g.add(cyl(0.32, 0.34, 0.1, C.metal, tankX2, 0.46, tankZ2, 10));
    g.add(box(0.9, 0.1, 0.14, C.metal, 1.05, 0.62, 0.1));
    g.add(box(0.95, 0.12, 0.2, C.stone, 0, 0.42, 0.96));
    // Antenna with a blinking light
    g.add(cyl(0.035, 0.045, 1.55, C.silver, 0.62, 2.2, -0.45, 6));
    const antennaLight = glowMat('#ff5a4a', 1.4);
    const light = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 0), antennaLight);
    light.position.set(0.62, 3.02, -0.45);
    g.add(light);
    g.userData.blink = light;
  }

  if (level >= 3) {
    // Tall glass tower with a glowing core
    const towerX = -0.72;
    const towerZ = -0.78;
    g.add(cyl(0.52, 0.6, 1.7, C.stoneLight, towerX, 1.05, towerZ, 12));
    const towerGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 1.5, 12), glass);
    towerGlass.position.set(towerX, 2.55, towerZ);
    towerGlass.castShadow = true;
    g.add(towerGlass);
    const towerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 1), glowMat('#8be9ff', 1.3));
    towerCore.position.set(towerX, 2.45, towerZ);
    g.add(towerCore);
    g.add(cyl(0.5, 0.5, 0.12, C.gold, towerX, 3.34, towerZ, 12));
    g.add(cone(0.46, 0.55, C.gold, towerX, 3.66, towerZ, 10));
    const labFlag = flag(C.roofBlue, 0.42);
    labFlag.group.position.set(towerX, 3.9, towerZ);
    g.add(labFlag.group);
    wavers.push(labFlag.wave);

    // Portico arch with gold trim
    for (const x of [-0.5, 0.5]) g.add(cyl(0.07, 0.08, 1.1, C.white, x, 1.02, 1.14, 8));
    g.add(box(1.34, 0.14, 0.26, C.gold, 0, 1.62, 1.14));

    // Spinning atom rings around the dome
    const atom = new THREE.Group();
    for (let i = 0; i < 3; i += 1) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.035, 5, 18), glowMat(['#8be9ff', '#ffb04a', '#b78cff'][i]!, 0.8));
      ring.rotation.set(i === 0 ? Math.PI / 2 : 0, i === 1 ? Math.PI / 2 : 0, i === 2 ? Math.PI / 3 : i * 0.6);
      atom.add(ring);
    }
    atom.position.y = 2.48;
    g.add(atom);
    g.userData.atom = atom;
  }

  g.userData.tick = (time: number) => {
    for (const wave of wavers) wave(time);
    core.scale.setScalar(1 + Math.sin(time * 2.4) * 0.12);
    core.material.emissiveIntensity = 0.95 + Math.sin(time * 2.4) * 0.3;
    for (const bubble of bubbles) {
      const t = (time * 0.45 + bubble.phase) % 1;
      const a = bubble.phase + time * 0.6;
      bubble.mesh.position.set(
        Math.cos(a) * bubble.spread,
        bubble.baseY + t * 0.62,
        Math.sin(a) * bubble.spread,
      );
      bubble.mesh.scale.setScalar(1 - t * 0.45);
    }
    const blob = g.userData.blink as THREE.Mesh | undefined;
    if (blob) {
      (blob.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.4 + (Math.sin(time * 4.2) > 0 ? 1.3 : 0.1);
    }
    const atom = g.userData.atom as THREE.Group | undefined;
    if (atom) {
      atom.rotation.y = time * 1.4;
      atom.rotation.x = Math.sin(time * 0.8) * 0.5;
    }
    (dome.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.25 + Math.sin(time * 1.6) * 0.1;
  };
  return g;
}

/** Workshop: a timber workshop with a glowing window, a gear sign, plank stacks and (higher levels) a crane. */
export function createWorkshop(level: number): THREE.Group {
  const g = new THREE.Group();
  const wavers: Array<(time: number) => void> = [];

  // Stone base and plaster hall with a dark timber frame
  g.add(box(2.3, 0.22, 1.8, C.stoneLight, 0, 0.42, 0));
  g.add(box(2.1, 1.12, 1.6, C.cream, 0, 1.08, 0));
  for (const x of [-1.02, 1.02]) g.add(box(0.16, 1.16, 1.68, C.woodDark, x, 1.08, 0));
  for (const z of [-0.82, 0.82]) g.add(box(2.16, 0.14, 0.14, C.woodDark, 0, 1.66, z));
  g.add(box(2.16, 0.14, 0.14, C.woodDark, 0, 0.5, 0.82));
  g.add(gable(2.62, 2.1, 0.98, C.orange, 0, 1.64, 0));
  g.add(gable(2.7, 0.12, 1.02, C.woodDark, 0, 1.63, 1.05));

  // Big double door with cross planks
  g.add(box(0.9, 1.0, 0.12, C.wood, 0, 1.0, 0.84));
  g.add(box(0.07, 1.0, 0.14, C.woodDark, 0, 1.0, 0.86));
  g.add(box(0.86, 0.08, 0.14, C.woodDark, 0, 1.0, 0.86));
  g.add(ball(0.05, C.gold, 0.3, 1.0, 0.92));

  // Glowing side window and a gear sign above the door
  g.add(box(0.5, 0.46, 0.1, C.window, -0.68, 1.18, 0.82, WINDOW_GLOW));
  g.add(box(0.6, 0.07, 0.16, C.wood, -0.68, 0.9, 0.85));
  g.add(box(0.72, 0.3, 0.08, C.woodDark, 0.62, 1.5, 0.86));
  const signGear = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.04, 5, 10), glowMat(C.gold, 0.5));
  signGear.position.set(0.62, 1.5, 0.92);
  signGear.castShadow = true;
  g.add(signGear);

  // Chimney with steam puffs
  g.add(box(0.34, 0.9, 0.34, C.stone, 0.66, 2.2, -0.42));
  g.add(box(0.42, 0.1, 0.42, C.stoneDark, 0.66, 2.67, -0.42));
  const steam = mat(C.white, { transparent: true, opacity: 0.75, flatShading: true });
  const puffs: { mesh: THREE.Mesh; phase: number }[] = [];
  for (let i = 0; i < 3; i += 1) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13 - i * 0.02, 0), steam.clone());
    puff.position.set(0.66, 2.85, -0.42);
    g.add(puff);
    puffs.push({ mesh: puff, phase: i / 3 });
  }

  // Saw horse with a log and a red toolbox
  const horseX = -0.95;
  const horseZ = 1.05;
  g.add(box(0.7, 0.08, 0.26, C.woodDark, horseX, 0.68, horseZ));
  for (const dx of [-0.26, 0.26]) g.add(box(0.07, 0.5, 0.22, C.woodDark, horseX + dx, 0.44, horseZ));
  const log = cyl(0.09, 0.09, 0.62, C.trunk, horseX, 0.8, horseZ, 6);
  log.rotation.z = Math.PI / 2;
  g.add(log);
  g.add(box(0.34, 0.2, 0.22, C.red, 0.95, 0.56, 1.0));
  g.add(box(0.2, 0.05, 0.06, C.dark, 0.95, 0.69, 1.0));

  if (level >= 2) {
    // Side annex on the left
    g.add(box(1.0, 0.96, 1.3, C.cream, -1.6, 1.0, 0.1));
    g.add(box(1.04, 0.18, 1.34, C.stoneLight, -1.6, 0.46, 0.1));
    g.add(gable(1.32, 1.62, 0.62, C.orange, -1.6, 1.46, 0.1));
    g.add(box(0.36, 0.4, 0.1, C.window, -1.6, 1.1, 0.77, WINDOW_GLOW));
    // Plank stack at the right wall
    for (let i = 0; i < 3; i += 1) {
      g.add(box(0.42, 0.1, 0.95, i % 2 === 0 ? C.woodLight : C.wood, 1.2, 0.46 + i * 0.11, 0.55));
    }
    // Water barrel at the back right
    g.add(cyl(0.22, 0.25, 0.5, C.wood, 1.1, 0.62, -0.75, 10));
    g.add(cyl(0.24, 0.24, 0.07, C.metal, 1.1, 0.74, -0.75, 10));
    g.add(cyl(0.24, 0.24, 0.07, C.metal, 1.1, 0.5, -0.75, 10));
  }

  if (level >= 3) {
    // Tall stone chimney with a gold cap
    g.add(box(0.5, 1.4, 0.5, C.stoneLight, 0.7, 2.95, -0.42));
    g.add(box(0.62, 0.12, 0.62, C.gold, 0.7, 3.68, -0.42));
    g.add(cone(0.3, 0.34, C.gold, 0.7, 3.9, -0.42, 8));
    // Crane with a hanging crate at the front right
    g.add(cyl(0.07, 0.09, 1.9, C.woodDark, 1.25, 1.25, 0.95, 7));
    g.add(box(1.15, 0.1, 0.1, C.woodDark, 1.05, 2.2, 0.95));
    g.add(cyl(0.02, 0.02, 0.6, C.woodDark, 0.55, 1.88, 0.95, 5));
    g.add(box(0.22, 0.2, 0.22, C.gold, 0.55, 1.5, 0.95));
    // Gold gear sign and a second glowing window
    signGear.material = glowMat(C.gold, 0.9);
    g.add(box(0.34, 0.42, 0.1, C.window, 0.62, 1.15, 0.82, WINDOW_GLOW));
    // Red flag on the gable peak
    const wflag = flag(C.red, 0.5);
    wflag.group.position.set(-0.55, 3.55, -0.42);
    g.add(wflag.group);
    wavers.push(wflag.wave);
  }

  g.userData.tick = (time: number) => {
    for (const wave of wavers) wave(time);
    signGear.rotation.z = time * 0.9;
    for (const puff of puffs) {
      const t = (time * 0.35 + puff.phase) % 1;
      puff.mesh.position.set(0.66 + Math.sin(t * 6 + puff.phase * 4) * 0.08, 2.85 + t * 0.9, -0.42);
      puff.mesh.scale.setScalar(0.7 + t * 0.8);
      (puff.mesh.material as THREE.MeshStandardMaterial).opacity = 0.75 * (1 - t);
    }
  };
  return g;
}
