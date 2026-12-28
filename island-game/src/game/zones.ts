import * as THREE from 'three';
import { islandHeight, outlineRadius } from './islandShape';
import { C, ball, box, cone, crystal, cyl, glowMat, mat } from './models/helpers';

export interface ZoneDef {
  id: string;
  name: string;
  unlockLevel: number;
  blurb: string;
}

/** New island areas that open as the student levels up. */
export const ZONES: ZoneDef[] = [
  { id: 'orchard', name: 'Sunny Orchard', unlockLevel: 2, blurb: 'Apple trees and a picnic bench.' },
  { id: 'crystal', name: 'Crystal Grove', unlockLevel: 4, blurb: 'Glowing crystals near the waterfall.' },
  { id: 'islets', name: 'Floating Sky Islets', unlockLevel: 6, blurb: 'Little islands that float beside the main island.' },
  { id: 'festival', name: 'Festival Garden', unlockLevel: 8, blurb: 'Balloons, gifts and a golden star.' },
];

interface ZoneView {
  def: ZoneDef;
  group: THREE.Group;
  revealed: boolean;
  anim: number;
  tick?: (time: number, dt: number) => void;
}

export interface ZonesPiece {
  group: THREE.Group;
  setLevel(level: number, instant: boolean): string[];
  update(dt: number, time: number): void;
}

function surfaceY(x: number, z: number): number {
  return islandHeight(x, z);
}

function buildOrchard(): { group: THREE.Group; tick: (time: number) => void } {
  const group = new THREE.Group();
  const leafA = mat(C.leaf);
  const leafB = mat(C.leafLight);
  const appleMat = mat(C.red, { roughness: 0.5 });
  const trees: { group: THREE.Group; phase: number }[] = [];
  const spots: [number, number, number][] = [
    [-10.6, -6.6, 0.95],
    [-8.7, -8.6, 0.8],
    [-11.1, -4.4, 0.75],
  ];
  for (const [x, z, scale] of spots) {
    const tree = new THREE.Group();
    tree.add(cyl(0.1, 0.16, 0.8, C.trunk, 0, 0.4, 0, 6));
    tree.add(ball(0.72, C.leaf, 0, 1.28, 0, 0));
    tree.add(ball(0.46, C.leafLight, 0.34, 1.72, 0.12, 0));
    tree.add(ball(0.42, C.leafDark, -0.36, 1.1, 0.2, 0));
    tree.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    const apples: THREE.Mesh[] = [];
    for (let i = 0; i < 7; i += 1) {
      const a = (i / 7) * Math.PI * 2;
      const apple = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), appleMat);
      apple.position.set(Math.cos(a) * 0.58, 1.2 + ((i * 3) % 5) * 0.12, Math.sin(a) * 0.55 + 0.18);
      tree.add(apple);
      apples.push(apple);
    }
    tree.position.set(x, surfaceY(x, z), z);
    tree.scale.setScalar(scale);
    group.add(tree);
    trees.push({ group: tree, phase: x });
  }

  // Picnic bench and a flower ring
  const bx = -9.9;
  const bz = -8.2;
  const by = surfaceY(bx, bz);
  group.add(box(1.15, 0.09, 0.42, C.woodLight, bx, by + 0.42, bz));
  group.add(box(0.14, 0.4, 0.36, C.woodDark, bx - 0.42, by + 0.2, bz));
  group.add(box(0.14, 0.4, 0.36, C.woodDark, bx + 0.42, by + 0.2, bz));
  group.add(box(0.34, 0.34, 0.34, C.orange, bx + 0.1, by + 0.63, bz));
  group.add(box(0.3, 0.3, 0.3, C.gold, bx - 0.3, by + 0.61, bz));

  const rng = (() => {
    let seed = 7;
    return (): number => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  })();
  const colors = [C.pink, C.gold, C.purple, C.white];
  for (let i = 0; i < 16; i += 1) {
    const a = rng() * Math.PI * 2;
    const r = 1.2 + rng() * 1.6;
    const x = -9.9 + Math.cos(a) * r;
    const z = -7.2 + Math.sin(a) * r * 0.8;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.22, 5), mat(C.leafDark));
    stem.position.set(x, surfaceY(x, z) + 0.11, z);
    const blossom = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 0), mat(colors[i % colors.length]!));
    blossom.position.set(x, surfaceY(x, z) + 0.26, z);
    group.add(stem, blossom);
  }

  const tick = (time: number): void => {
    for (const tree of trees) tree.group.rotation.z = Math.sin(time * 1.1 + tree.phase) * 0.025;
  };
  void leafA;
  void leafB;
  return { group, tick };
}

function buildCrystalGrove(): { group: THREE.Group; tick: (time: number) => void } {
  const group = new THREE.Group();
  const colors = ['#6fe3ff', '#b78cff', '#ff8fbf', '#7df0c4'];
  const clusters: [number, number, number][] = [
    [-9.9, 7.5, 1.0],
    [-11.1, 6.2, 0.75],
    [-8.6, 9.0, 0.7],
  ];
  const crystals: THREE.Mesh[] = [];
  let ci = 0;
  for (const [cx, cz, scale] of clusters) {
    const baseY = surfaceY(cx, cz);
    const rockBase = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.55 * scale, 0),
      mat('#9b9184'),
    );
    rockBase.position.set(cx, baseY + 0.18 * scale, cz);
    rockBase.scale.y = 0.55;
    rockBase.castShadow = true;
    group.add(rockBase);
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 + ci;
      const h = (0.65 + ((i * 3) % 4) * 0.22) * scale;
      const c = crystal(0.2 * scale, colors[ci % colors.length]!, cx + Math.cos(a) * 0.32 * scale, baseY + h * 0.55, cz + Math.sin(a) * 0.32 * scale);
      c.scale.set(0.8, 1.5 + (i % 2) * 0.5, 0.8);
      c.rotation.z = Math.cos(a) * 0.35;
      c.rotation.x = Math.sin(a) * 0.35;
      group.add(c);
      crystals.push(c);
      ci += 1;
    }
  }
  // A small glowing stone circle
  const ringY = surfaceY(-8.2, 8.0);
  group.add(cyl(0.9, 0.96, 0.12, C.stoneLight, -8.2, ringY + 0.06, 8.0, 12));
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 1), glowMat('#8be9ff', 1.3));
  orb.position.set(-8.2, ringY + 0.75, 8.0);
  orb.castShadow = false;
  group.add(orb);

  const tick = (time: number): void => {
    crystals.forEach((c, i) => {
      const m = c.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 0.35 + Math.sin(time * 2 + i * 0.7) * 0.2;
    });
    orb.position.y = ringY + 0.75 + Math.sin(time * 1.7) * 0.12;
    orb.rotation.y = time * 0.8;
  };
  return { group, tick };
}

function buildSkyIslets(): { group: THREE.Group; tick: (time: number, dt: number) => void } {
  const group = new THREE.Group();
  const islets: { g: THREE.Group; baseY: number; phase: number }[] = [];
  const spots: { angle: number; radius: number; y: number; size: number }[] = [
    { angle: -0.35, radius: 24.5, y: 5.6, size: 1.0 },
    { angle: 1.15, radius: 25.5, y: 6.8, size: 1.15 },
    { angle: 2.55, radius: 24.0, y: 5.2, size: 0.85 },
    { angle: -1.6, radius: 25.0, y: 7.0, size: 0.95 },
  ];
  const grassMat = mat('#74d94c');
  const rockMat = mat('#9a7b58');
  spots.forEach((s, index) => {
    const g = new THREE.Group();
    const size = s.size;
    const body = new THREE.Mesh(new THREE.ConeGeometry(1.5 * size, 2.6 * size, 8), rockMat);
    body.rotation.x = Math.PI;
    body.position.y = -1.4 * size;
    body.castShadow = true;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.55 * size, 1.5 * size, 0.24 * size, 9), grassMat);
    top.position.y = -0.02 * size;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(body, top);

    if (index % 2 === 0) {
      g.add(cyl(0.08 * size, 0.12 * size, 0.7 * size, C.trunk, 0, 0.45 * size, 0, 6));
      g.add(cone(0.55 * size, 1.15 * size, C.leaf, 0, 1.25 * size, 0, 7));
      g.add(cone(0.4 * size, 0.9 * size, C.leafLight, 0, 1.85 * size, 0, 7));
    } else {
      g.add(crystal(0.22 * size, '#8fe9ff', 0.2 * size, 0.55 * size, 0));
      g.add(box(0.22 * size, 0.54 * size, 0.22 * size, C.woodDark, -0.4 * size, 0.3 * size, 0.1 * size));
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14 * size, 8, 6), glowMat('#ffe38a', 1.3));
      lamp.position.set(-0.4 * size, 0.66 * size, 0.1 * size);
      g.add(lamp);
    }
    const x = Math.cos(s.angle) * s.radius;
    const z = Math.sin(s.angle) * s.radius;
    g.position.set(x, s.y, z);
    group.add(g);
    islets.push({ g, baseY: s.y, phase: index * 1.7 });
  });

  const tick = (time: number, dt: number): void => {
    for (const islet of islets) {
      islet.g.position.y = islet.baseY + Math.sin(time * 0.75 + islet.phase) * 0.3;
      islet.g.rotation.y += dt * 0.05;
    }
  };
  return { group, tick };
}

function buildFestivalGarden(): { group: THREE.Group; tick: (time: number) => void } {
  const group = new THREE.Group();
  const balloonColors = [C.red, C.roofBlue, C.gold, C.roofTeal, C.pink];
  const balloons: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
  const spots: [number, number][] = [
    [4.8, 9.7],
    [5.8, 8.7],
    [3.7, 10.3],
  ];
  spots.forEach(([x, z], postIndex) => {
    const y = surfaceY(x, z);
    group.add(cyl(0.045, 0.06, 1.7, C.woodDark, x, y + 0.85, z, 6));
    for (let b = 0; b < 2; b += 1) {
      const color = balloonColors[(postIndex * 2 + b) % balloonColors.length]!;
      const balloon = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), mat(color, { roughness: 0.35 }));
      const baseY = y + 2.15 + b * 0.38;
      balloon.position.set(x + (b === 0 ? 0.18 : -0.22), baseY, z + (b === 0 ? 0.05 : -0.08));
      balloon.scale.set(1, 1.18, 1);
      group.add(balloon);
      balloons.push({ mesh: balloon, baseY, phase: postIndex + b });
    }
  });
  // Gift boxes and a golden star
  const gx = 4.7;
  const gz = 8.5;
  const gy = surfaceY(gx, gz);
  group.add(box(0.42, 0.36, 0.42, C.red, gx, gy + 0.18, gz));
  group.add(box(0.46, 0.08, 0.46, C.gold, gx, gy + 0.28, gz));
  group.add(box(0.34, 0.3, 0.34, C.roofBlue, gx + 0.52, gy + 0.15, gz + 0.28));
  group.add(box(0.38, 0.07, 0.38, C.gold, gx + 0.52, gy + 0.24, gz + 0.28));
  const starY = surfaceY(5.4, 10.2);
  group.add(cyl(0.3, 0.4, 0.5, C.stoneLight, 5.4, starY + 0.25, 10.2, 8));
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), glowMat('#ffd23f', 0.9));
  star.position.set(5.4, starY + 1.0, 10.2);
  star.scale.set(1, 1.35, 1);
  star.castShadow = true;
  group.add(star);

  const tick = (time: number): void => {
    for (const balloon of balloons) {
      balloon.mesh.position.y = balloon.baseY + Math.sin(time * 1.5 + balloon.phase) * 0.08;
      balloon.mesh.rotation.z = Math.sin(time * 1.3 + balloon.phase) * 0.08;
    }
    star.position.y = starY + 1.0 + Math.sin(time * 1.8) * 0.08;
    star.rotation.y = time * 0.9;
  };
  return { group, tick };
}

export function createZones(): ZonesPiece {
  const group = new THREE.Group();
  const builders: Record<string, () => { group: THREE.Group; tick: (time: number, dt: number) => void }> = {
    orchard: buildOrchard,
    crystal: buildCrystalGrove,
    islets: buildSkyIslets,
    festival: buildFestivalGarden,
  };
  const views: ZoneView[] = ZONES.map((def) => {
    const content = builders[def.id]!();
    content.group.visible = false;
    content.group.scale.setScalar(0.01);
    group.add(content.group);
    return { def, group: content.group, revealed: false, anim: 0, tick: content.tick };
  });

  const setLevel = (level: number, instant: boolean): string[] => {
    const fresh: string[] = [];
    for (const view of views) {
      if (view.revealed) continue;
      if (level < view.def.unlockLevel) continue;
      view.revealed = true;
      view.group.visible = true;
      if (instant) {
        view.group.scale.setScalar(1);
        view.anim = 1;
      } else {
        view.group.scale.setScalar(0.01);
        view.anim = 0;
        fresh.push(view.def.name);
      }
    }
    return fresh;
  };
  setLevel(1, true);

  return {
    group,
    setLevel,
    update(dt: number, time: number) {
      for (const view of views) {
        if (!view.revealed) continue;
        if (view.anim < 1) {
          view.anim = Math.min(1, view.anim + dt / 0.9);
          const t = view.anim;
          const c1 = 1.70158;
          const c3 = c1 + 1;
          const eased = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
          view.group.scale.setScalar(Math.max(0.01, eased));
        }
        view.tick?.(time, dt);
      }
    },
  };
}

/** Radius of the island outline at an angle, exported for tests and checks. */
export function zoneReach(angle: number): number {
  return outlineRadius(angle);
}
