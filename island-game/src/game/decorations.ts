import * as THREE from 'three';
import { mulberry32 } from '@/core/random';
import { islandHeight, outlineRadius } from './islandShape';
import { PATH_POINTS, isReserved } from './layout';
import { C, box, glowMat, mat } from './models/helpers';
import type { Blocker } from './placement';

export interface DecorationsPiece {
  group: THREE.Group;
  /** Solid things (trees, rocks, bushes) that a new building must not cover. */
  blockers: Blocker[];
  setLevel(level: number): void;
  update(dt: number, time: number): void;
}

type Spot = { x: number; z: number };

function randomSpot(rng: () => number, minR: number, maxR: number, margin: number, avoid: Spot[] = [], minGap = 0): Spot | null {
  for (let attempt = 0; attempt < 70; attempt += 1) {
    const angle = rng() * Math.PI * 2;
    const maxRadius = Math.min(maxR, outlineRadius(angle) - 1.0);
    if (maxRadius <= minR) continue;
    const r = minR + Math.sqrt(rng()) * (maxRadius - minR);
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    if (isReserved(x, z, margin)) continue;
    if (avoid.some((spot) => Math.hypot(spot.x - x, spot.z - z) < minGap)) continue;
    return { x, z };
  }
  return null;
}

/** Trees, rocks, bushes, flowers, grass, path stones and level-based decorations. */
export function createDecorations(): DecorationsPiece {
  const group = new THREE.Group();
  const rng = mulberry32(2024);

  const materials = {
    trunk: mat('#8a5a33'),
    trunkLight: mat('#a66c3e'),
    leaf: mat('#4fc043'),
    leafDark: mat('#2f9a3a'),
    leafDeep: mat('#257f38'),
    leafLight: mat('#83dd58'),
    leafSun: mat('#a9eb6a'),
    blossom: mat('#ff9ec4'),
    blossomLight: mat('#ffc2dc'),
    blossomDark: mat('#f27eac'),
    rockA: mat('#bcb5a8'),
    rockB: mat('#9fa49b'),
    rockC: mat('#8c918c'),
    rockWarm: mat('#b39a7c'),
    pathA: mat('#f7e7c0'),
    pathB: mat('#edd8a7'),
    post: mat(C.woodDark),
  };

  const treeSpots: Spot[] = [];
  const blockers: Blocker[] = [];

  const makePine = (scale: number, variant: number): THREE.Group => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.21, 0.95, 7), materials.trunk);
    trunk.position.y = 0.48;
    trunk.castShadow = true;
    tree.add(trunk);
    const greens = [
      [materials.leafDark, materials.leaf, materials.leafLight],
      [materials.leafDeep, materials.leafDark, materials.leaf],
      [materials.leaf, materials.leafLight, materials.leafSun],
    ][variant % 3]!;
    const layers: [number, number, number][] = [
      [0.98, 1.15, 1.0],
      [0.8, 1.05, 1.52],
      [0.62, 0.95, 2.02],
      [0.44, 0.82, 2.48],
      [0.26, 0.68, 2.9],
    ];
    layers.forEach(([radius, height, y], index) => {
      const coneMesh = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 8), greens[index % 3]!);
      coneMesh.position.y = y;
      coneMesh.rotation.y = index * 0.4;
      coneMesh.castShadow = true;
      coneMesh.receiveShadow = true;
      tree.add(coneMesh);
    });
    tree.scale.setScalar(scale);
    tree.rotation.y = rng() * Math.PI;
    return tree;
  };

  const makeRoundTree = (scale: number, variant: number): THREE.Group => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 1.05, 7), variant % 2 === 0 ? materials.trunk : materials.trunkLight);
    trunk.position.y = 0.52;
    trunk.castShadow = true;
    tree.add(trunk);
    const blobs: [number, number, number, number, THREE.Material][] = [
      [0.86, 1.42, 0, 0, materials.leaf],
      [0.62, 1.98, 0.32, 0.18, materials.leafLight],
      [0.55, 1.15, -0.48, 0.24, materials.leafDark],
      [0.5, 1.62, 0.46, -0.34, materials.leafLight],
      [0.4, 1.86, -0.22, -0.35, materials.leafSun],
      [0.34, 1.32, 0.1, 0.52, materials.leaf],
    ];
    for (const [radius, y, dx, dz, material] of blobs) {
      const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 0), material);
      blob.position.set(dx, y, dz);
      blob.castShadow = true;
      blob.receiveShadow = true;
      tree.add(blob);
    }
    tree.scale.setScalar(scale);
    tree.rotation.y = rng() * Math.PI;
    return tree;
  };

  const makeBlossomTree = (scale: number): THREE.Group => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.0, 7), materials.trunk);
    trunk.position.y = 0.5;
    trunk.rotation.z = 0.06;
    trunk.castShadow = true;
    tree.add(trunk);
    const blobs: [number, number, number, number, THREE.Material][] = [
      [0.78, 1.42, 0, 0, materials.blossom],
      [0.55, 1.95, 0.3, 0.12, materials.blossomLight],
      [0.5, 1.2, -0.42, 0.2, materials.blossomDark],
      [0.44, 1.62, 0.4, -0.3, materials.blossomLight],
      [0.32, 1.8, -0.15, -0.3, materials.blossom],
    ];
    for (const [radius, y, dx, dz, material] of blobs) {
      const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 0), material);
      blob.position.set(dx, y, dz);
      blob.castShadow = true;
      blob.receiveShadow = true;
      tree.add(blob);
    }
    tree.scale.setScalar(scale);
    tree.rotation.y = rng() * Math.PI;
    return tree;
  };

  const makeSapling = (scale: number): THREE.Group => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.6, 6), materials.trunk);
    trunk.position.y = 0.3;
    trunk.castShadow = true;
    const top = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), materials.leafLight);
    top.position.y = 0.86;
    top.castShadow = true;
    const side = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 0), materials.leaf);
    side.position.set(0.26, 0.68, 0.12);
    side.castShadow = true;
    tree.add(trunk, top, side);
    tree.scale.setScalar(scale);
    tree.rotation.y = rng() * Math.PI;
    return tree;
  };

  const addTree = (spot: Spot, kind: 'pine' | 'round' | 'blossom' | 'sapling', scale: number, variant: number): void => {
    treeSpots.push(spot);
    const tree =
      kind === 'pine'
        ? makePine(scale, variant)
        : kind === 'round'
          ? makeRoundTree(scale, variant)
          : kind === 'blossom'
            ? makeBlossomTree(scale)
            : makeSapling(scale);
    tree.position.set(spot.x, islandHeight(spot.x, spot.z) - 0.04, spot.z);
    group.add(tree);
    const radius = kind === 'pine' ? 0.72 : kind === 'sapling' ? 0.34 : 0.68;
    blockers.push({ x: spot.x, z: spot.z, r: radius * scale, label: 'tree' });
  };

  // Clustered groves around the outer ring of the island (like the reference art)
  const clusterCount = 11;
  for (let c = 0; c < clusterCount; c += 1) {
    const baseAngle = (c / clusterCount) * Math.PI * 2 + 0.35 + (rng() - 0.5) * 0.22;
    const size = 3 + Math.floor(rng() * 2);
    const kinds: Array<'pine' | 'round' | 'blossom' | 'sapling'> = c % 4 === 1 ? ['pine', 'blossom', 'pine', 'sapling'] : ['pine', 'pine', 'round', 'round', 'sapling'];
    for (let i = 0; i < size; i += 1) {
      const angle = baseAngle + (i - (size - 1) / 2) * 0.075 + (rng() - 0.5) * 0.05;
      const r = 9.0 + rng() * 3.0 + (i % 2) * 0.6;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      if (Math.hypot(x, z) > outlineRadius(Math.atan2(z, x)) - 1.15) continue;
      if (isReserved(x, z, 1.4)) continue;
      if (treeSpots.some((spot) => Math.hypot(spot.x - x, spot.z - z) < 1.55)) continue;
      const kind = kinds[i % kinds.length]!;
      const scale = kind === 'sapling' ? 0.8 + rng() * 0.5 : 0.8 + rng() * 0.55;
      addTree({ x, z }, kind, scale, c + i);
    }
  }
  // A few single trees closer to the middle for variety
  for (let i = 0; i < 44 && treeSpots.length < 58; i += 1) {
    const spot = randomSpot(rng, 5.4, 12.4, 1.35, treeSpots, 1.55);
    if (!spot) continue;
    const roll = rng();
    const kind = roll < 0.45 ? 'pine' : roll < 0.78 ? 'round' : roll < 0.93 ? 'blossom' : 'sapling';
    const scale = kind === 'sapling' ? 0.85 + rng() * 0.5 : 0.72 + rng() * 0.5;
    addTree(spot, kind, scale, i);
  }

  // Rocks in small clusters
  for (let i = 0; i < 18; i += 1) {
    const spot = randomSpot(rng, 2.6, 13.3, 0.55);
    if (!spot) continue;
    const count = 1 + Math.floor(rng() * 3);
    const rockMats = [materials.rockA, materials.rockB, materials.rockC, materials.rockWarm];
    for (let k = 0; k < count; k += 1) {
      const size = (0.22 + rng() * 0.32) * (k === 0 ? 1 : 0.62);
      const x = spot.x + (k === 0 ? 0 : (rng() - 0.5) * 0.85);
      const z = spot.z + (k === 0 ? 0 : (rng() - 0.5) * 0.85);
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), rockMats[Math.floor(rng() * rockMats.length)]!);
      rock.position.set(x, islandHeight(x, z) + size * 0.35, z);
      rock.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      rock.scale.y = 0.72 + rng() * 0.3;
      rock.castShadow = true;
      rock.receiveShadow = true;
      group.add(rock);
      if (k === 0) blockers.push({ x, z, r: size + 0.12, label: 'rock' });
    }
  }

  // Lush bushes
  for (let i = 0; i < 24; i += 1) {
    const spot = randomSpot(rng, 2.2, 12.8, 0.7);
    if (!spot) continue;
    const bush = new THREE.Group();
    const size = 0.3 + rng() * 0.24;
    const mats = [materials.leaf, materials.leafDark, materials.leafLight, materials.leafDeep];
    for (let b = 0; b < 4; b += 1) {
      const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(size * (b === 0 ? 1.1 : 0.8), 0), mats[(b + i) % mats.length]!);
      blob.position.set((b - 1.5) * size * 0.62, size * (b === 0 ? 0.62 : 0.46), (b % 2) * 0.16);
      blob.scale.y = 0.8;
      blob.castShadow = true;
      blob.receiveShadow = true;
      bush.add(blob);
    }
    bush.position.set(spot.x, islandHeight(spot.x, spot.z), spot.z);
    bush.rotation.y = rng() * Math.PI;
    group.add(bush);
    blockers.push({ x: spot.x, z: spot.z, r: 0.4, label: 'bush' });
  }

  // Merged grass tufts for a softer, richer lawn
  {
    const positions: number[] = [];
    const colors: number[] = [];
    const bladeColors = [new THREE.Color('#3e9f37'), new THREE.Color('#58c446'), new THREE.Color('#7dd855'), new THREE.Color('#a2e465')];
    const pushBlade = (x: number, z: number, angle: number, height: number, width: number, color: THREE.Color): void => {
      const y = islandHeight(x, z) + 0.01;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const bx = x + cos * width;
      const bz = z + sin * width;
      const tx = x + Math.cos(angle + 0.5) * 0.12;
      const tz = z + Math.sin(angle + 0.5) * 0.12;
      const tx2 = x - Math.cos(angle - 0.4) * 0.1;
      const tz2 = z - Math.sin(angle - 0.4) * 0.1;
      const midX = x - sin * 0.0;
      const midZ = z + cos * 0.0;
      const v0 = [bx, y, bz];
      const v1 = [x - cos * width, y, z - sin * width];
      const v2 = [midX + (tx - tx2) * 0.5, y + height, midZ + (tz - tz2) * 0.5];
      positions.push(...v0, ...v1, ...v2);
      for (let i = 0; i < 3; i += 1) colors.push(color.r, color.g, color.b);
    };
    for (let i = 0; i < 110; i += 1) {
      const angle = rng() * Math.PI * 2;
      const maxR = outlineRadius(angle) - 0.6;
      const r = 1.2 + Math.sqrt(rng()) * (maxR - 1.2);
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const tufts = 3 + Math.floor(rng() * 3);
      for (let b = 0; b < tufts; b += 1) {
        const ox = x + (rng() - 0.5) * 0.45;
        const oz = z + (rng() - 0.5) * 0.45;
        pushBlade(ox, oz, rng() * Math.PI, 0.16 + rng() * 0.16, 0.04 + rng() * 0.03, bladeColors[Math.floor(rng() * bladeColors.length)]!);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const grassMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, flatShading: true });
    const tufts = new THREE.Mesh(geo, grassMat);
    tufts.receiveShadow = true;
    group.add(tufts);
  }

  // Flower patches, revealed by student level
  const flowerColors = [C.pink, C.gold, '#ffffff', C.purple, C.orange, '#ff7ab8', '#7bd8ff'];
  const addFlowers = (target: THREE.Group, count: number): void => {
    for (let i = 0; i < count; i += 1) {
      const spot = randomSpot(rng, 1.8, 13.2, 0.45);
      if (!spot) continue;
      const cluster = 1 + Math.floor(rng() * 3);
      for (let c = 0; c < cluster; c += 1) {
        const x = spot.x + (c === 0 ? 0 : (rng() - 0.5) * 0.5);
        const z = spot.z + (c === 0 ? 0 : (rng() - 0.5) * 0.5);
        const stemHeight = 0.18 + rng() * 0.16;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, stemHeight, 5), materials.leafDark);
        stem.position.set(x, islandHeight(x, z) + stemHeight / 2, z);
        const blossom = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.1 + rng() * 0.045, 0),
          mat(flowerColors[Math.floor(rng() * flowerColors.length)]!),
        );
        blossom.position.set(x, islandHeight(x, z) + stemHeight + 0.05, z);
        blossom.castShadow = true;
        target.add(stem, blossom);
      }
    }
  };

  const flowersBase = new THREE.Group();
  addFlowers(flowersBase, 26);
  group.add(flowersBase);

  const flowersLevel2 = new THREE.Group();
  addFlowers(flowersLevel2, 20);
  // Mushrooms too
  for (let i = 0; i < 7; i += 1) {
    const spot = randomSpot(rng, 2.4, 12.4, 0.5);
    if (!spot) continue;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.16, 6), mat('#fff4e3'));
    stem.position.set(spot.x, islandHeight(spot.x, spot.z) + 0.08, spot.z);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.13, 8), mat(i % 2 === 0 ? C.red : C.orange));
    cap.position.set(spot.x, islandHeight(spot.x, spot.z) + 0.21, spot.z);
    flowersLevel2.add(stem, cap);
  }
  group.add(flowersLevel2);

  const flowersLevel3 = new THREE.Group();
  addFlowers(flowersLevel3, 22);
  group.add(flowersLevel3);

  // Stone path: main path and a ring around the fountain
  const pathGroup = new THREE.Group();
  const addStone = (x: number, z: number, radius: number, material: THREE.Material): void => {
    const stone = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.94, 0.09, 8), material);
    stone.position.set(x, islandHeight(x, z) + 0.035, z);
    stone.rotation.y = rng() * Math.PI;
    stone.receiveShadow = true;
    pathGroup.add(stone);
  };
  const pathSamples: Spot[] = [];
  for (let i = 0; i < PATH_POINTS.length - 1; i += 1) {
    const a = PATH_POINTS[i]!;
    const b = PATH_POINTS[i + 1]!;
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(1, Math.round(length / 0.58));
    for (let s = 0; s < steps; s += 1) {
      const t = s / steps;
      pathSamples.push({ x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t });
    }
  }
  const lastPath = PATH_POINTS[PATH_POINTS.length - 1]!;
  pathSamples.push({ x: lastPath[0], z: lastPath[1] });
  pathSamples.forEach((sample, index) => {
    const offset = index % 2 === 0 ? 0.27 : -0.27;
    addStone(
      sample.x + offset + (rng() - 0.5) * 0.1,
      sample.z,
      0.32 + rng() * 0.14,
      index % 2 === 0 ? materials.pathA : materials.pathB,
    );
  });
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2 + 0.26;
    const x = Math.cos(angle) * 2.45;
    const z = 1.4 + Math.sin(angle) * 2.45;
    addStone(x, z, 0.28 + rng() * 0.1, i % 2 === 0 ? materials.pathA : materials.pathB);
  }
  group.add(pathGroup);

  // Lantern posts along the path (level 3)
  const lanterns = new THREE.Group();
  const lanternGlow = glowMat('#ffdf8a', 1.35);
  for (const z of [3.4, 5.8, 8.2]) {
    for (const x of [-1.18, 1.18]) {
      const y = islandHeight(x, z);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 1.15, 6), materials.post);
      post.position.set(x, y + 0.57, z);
      post.castShadow = true;
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), lanternGlow);
      lamp.position.set(x, y + 1.24, z);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.14, 6), materials.post);
      cap.position.set(x, y + 1.42, z);
      lanterns.add(post, lamp, cap);
    }
  }
  group.add(lanterns);

  // Banner poles near the path (level 5)
  const banners = new THREE.Group();
  const bannerColors = [C.roofBlue, C.roofRed, C.roofTeal, C.gold];
  const bannerSpots: [number, number][] = [
    [-2.1, 6.6],
    [2.1, 6.6],
    [-2.4, 0.2],
    [2.4, 0.2],
  ];
  bannerSpots.forEach(([x, z], index) => {
    const y = islandHeight(x, z);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.2, 6), materials.trunk);
    pole.position.set(x, y + 1.1, z);
    pole.castShadow = true;
    const arm = box(0.72, 0.07, 0.07, C.woodDark, x + 0.3, y + 2.12, z);
    const cloth = box(0.46, 0.9, 0.05, bannerColors[index % bannerColors.length]!, x + 0.45, y + 1.65, z);
    banners.add(pole, arm, cloth);
  });
  group.add(banners);

  // Floating glowing lanterns around the rim, one per level after 6 (level 7+)
  const skyLanterns = new THREE.Group();
  const floating: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
  const skyLanternMat = glowMat('#ffe38a', 1.5);
  for (let i = 0; i < 9; i += 1) {
    const angle = (i / 9) * Math.PI * 2 + 0.3;
    const radius = 17.0 + (i % 3) * 0.8;
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), skyLanternMat);
    const baseY = 3.2 + (i % 4) * 1.05;
    mesh.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
    skyLanterns.add(mesh);
    floating.push({ mesh, baseY, phase: i * 1.1 });
  }
  group.add(skyLanterns);

  const setLevel = (level: number): void => {
    flowersLevel2.visible = level >= 2;
    lanterns.visible = level >= 3;
    flowersLevel3.visible = level >= 3;
    banners.visible = level >= 5;
    skyLanterns.visible = level >= 7;
  };
  setLevel(1);

  return {
    group,
    blockers,
    setLevel,
    update(_dt: number, time: number) {
      if (!skyLanterns.visible) return;
      for (const lantern of floating) {
        lantern.mesh.position.y = lantern.baseY + Math.sin(time * 0.9 + lantern.phase) * 0.3;
        lantern.mesh.rotation.y = time * 0.4 + lantern.phase;
      }
    },
  };
}
