import * as THREE from 'three';
import type { DecorId } from '@/core/types';
import { C, ball, box, cone, cyl, glowMat, mat } from './helpers';

export interface DecorModel {
  group: THREE.Group;
}

/** Builds one placeable decoration model. The group carries a tick when it animates. */
export function createDecorModel(id: DecorId): THREE.Group {
  const g = new THREE.Group();

  if (id === 'tree') {
    const trunk = cyl(0.14, 0.22, 1.0, C.trunk, 0, 0.5, 0, 7);
    const blobs: [number, number, number, number, string][] = [
      [0.82, 1.42, 0, 0, '#4fc043'],
      [0.58, 1.96, 0.3, 0.15, '#83dd58'],
      [0.52, 1.12, -0.38, 0.2, '#2f9a3a'],
      [0.46, 1.6, 0.4, -0.3, '#83dd58'],
      [0.38, 1.85, -0.2, -0.32, '#a9eb6a'],
      [0.32, 1.3, 0.12, 0.48, '#4fc043'],
    ];
    g.add(trunk);
    for (const [radius, y, dx, dz, color] of blobs) g.add(ball(radius, color, dx, y, dz, 0));
    g.userData.tick = (time: number) => {
      g.rotation.z = Math.sin(time * 1.1) * 0.02;
    };
    return g;
  }

  if (id === 'lamp') {
    g.add(cyl(0.1, 0.14, 0.16, C.stone, 0, 0.08, 0, 7));
    g.add(cyl(0.05, 0.07, 1.35, C.woodDark, 0, 0.75, 0, 6));
    g.add(box(0.34, 0.07, 0.34, C.woodDark, 0, 1.42, 0));
    const glass = glowMat('#ffe38a', 1.1);
    const lamp = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), glass);
    lamp.position.y = 1.6;
    g.add(lamp);
    g.add(cone(0.24, 0.18, C.woodDark, 0, 1.82, 0, 6));
    g.add(ball(0.05, C.gold, 0, 1.94, 0, 0));
    g.userData.tick = (time: number) => {
      (lamp.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.0 + Math.sin(time * 2.2) * 0.18;
    };
    return g;
  }

  if (id === 'bench') {
    g.add(box(1.1, 0.1, 0.42, C.woodLight, 0, 0.42, 0));
    g.add(box(1.1, 0.32, 0.08, C.wood, 0, 0.72, -0.2));
    g.add(box(1.1, 0.09, 0.09, C.woodDark, 0, 0.9, -0.2));
    for (const x of [-0.46, 0.46]) {
      g.add(box(0.1, 0.4, 0.38, C.woodDark, x, 0.2, 0.02));
      g.add(box(0.08, 0.42, 0.08, C.woodDark, x, 0.66, -0.2));
    }
    return g;
  }

  // flowerbed
  g.add(cyl(0.86, 0.92, 0.14, C.stoneLight, 0, 0.07, 0, 12));
  const soil = new THREE.Mesh(new THREE.CircleGeometry(0.74, 12), mat('#7a5236'));
  soil.rotation.x = -Math.PI / 2;
  soil.position.y = 0.15;
  soil.receiveShadow = true;
  g.add(soil);
  const colors = [C.pink, C.gold, C.purple, C.orange, '#ffffff'];
  const blossoms: THREE.Mesh[] = [];
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 9) * Math.PI * 2 + 0.3;
    const r = i === 0 ? 0 : 0.28 + (i % 3) * 0.16;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const h = 0.28 + (i % 3) * 0.07;
    g.add(cyl(0.022, 0.028, h, C.leafDark, x, 0.15 + h / 2, z, 5));
    const blossom = ball(0.1 + (i % 2) * 0.03, colors[i % colors.length]!, x, 0.16 + h + 0.04, z, 0);
    g.add(blossom);
    blossoms.push(blossom);
  }
  g.userData.tick = (time: number) => {
    blossoms.forEach((blossom, i) => {
      blossom.rotation.y = time * 0.4 + i;
    });
  };
  return g;
}
