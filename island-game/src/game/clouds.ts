import * as THREE from 'three';
import { mulberry32 } from '@/core/random';

export interface CloudsPiece {
  group: THREE.Group;
  update(dt: number, time: number): void;
}

interface Swimmer {
  cloud: THREE.Group;
  angle: number;
  radius: number;
  baseY: number;
  phase: number;
  bob: number;
  drift: number;
}

const VIEW_AZIMUTH = 0.52;

/** Soft low-poly clouds that frame the island and fill the sky behind it. */
export function createClouds(): CloudsPiece {
  const group = new THREE.Group();
  const rng = mulberry32(42);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 1,
    metalness: 0,
    emissive: '#f2faff',
    emissiveIntensity: 0.5,
    flatShading: false,
  });
  const cloudShadeMat = new THREE.MeshStandardMaterial({
    color: '#e6f3fd',
    roughness: 1,
    metalness: 0,
    emissive: '#cfe9fc',
    emissiveIntensity: 0.42,
    flatShading: false,
  });
  const puffGeo = new THREE.IcosahedronGeometry(1, 2);

  const makeCloud = (scale: number): THREE.Group => {
    const cloud = new THREE.Group();
    const count = 6 + Math.floor(rng() * 4);
    for (let i = 0; i < count; i += 1) {
      const puff = new THREE.Mesh(puffGeo, i % 3 === 0 ? cloudShadeMat : cloudMat);
      const middle = 1 - Math.abs(i - (count - 1) / 2) / Math.max(1, (count - 1) / 2);
      const s = (0.5 + rng() * 0.35 + middle * 0.25) * scale;
      puff.scale.set(s * 1.55, s * 0.62, s * 1.0);
      puff.position.set(
        (i - (count - 1) / 2) * 0.95 * scale + (rng() - 0.5) * 0.35 * scale,
        (rng() - 0.5) * 0.16 * scale + middle * 0.14 * scale,
        (rng() - 0.5) * 0.45 * scale,
      );
      puff.rotation.y = rng() * Math.PI;
      cloud.add(puff);
    }
    const base = new THREE.Mesh(puffGeo, cloudShadeMat);
    base.scale.set((count - 1) * 0.52 * scale + scale * 0.55, scale * 0.2, scale * 0.52);
    base.position.y = -0.26 * scale;
    cloud.add(base);
    return cloud;
  };

  const swimmers: Swimmer[] = [];
  const addCloud = (angle: number, radius: number, y: number, scale: number, drift: number): void => {
    const cloud = makeCloud(scale);
    cloud.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    cloud.rotation.y = rng() * Math.PI * 2;
    group.add(cloud);
    swimmers.push({
      cloud,
      angle,
      radius,
      baseY: y,
      phase: rng() * Math.PI * 2,
      bob: 0.22 + rng() * 0.3,
      drift,
    });
  };

  // Clouds behind the island (from the default view), just above the sea for depth.
  // They are about 30% smaller than before so the sky stays open around the HUD.
  const back = VIEW_AZIMUTH + Math.PI;
  const backOffsets = [-2.2, -1.78, -1.36, -0.94, -0.5, -0.05, 0.4, 0.85, 1.28, 1.7, 2.12];
  for (const offset of backOffsets) {
    const angle = back + offset + (rng() - 0.5) * 0.08;
    addCloud(angle, 25 + rng() * 11, 4.8 + rng() * 4.4, 1.45 + rng() * 0.95, 0.004 + rng() * 0.004);
  }
  // Horizon clouds on all sides (visible from every camera angle): fewer, smaller and farther
  // from the island so they do not crowd the screen edges or cover the HUD area.
  const horizonCount = 10;
  for (let i = 0; i < horizonCount; i += 1) {
    const angle = (i / horizonCount) * Math.PI * 2 + rng() * 0.22;
    addCloud(angle, 78 + rng() * 42, 8.0 + rng() * 4.5, 2.9 + rng() * 1.5, 0.002 + rng() * 0.002);
  }

  return {
    group,
    update(dt: number, time: number) {
      for (const s of swimmers) {
        s.angle += dt * s.drift;
        s.cloud.position.set(
          Math.cos(s.angle) * s.radius,
          s.baseY + Math.sin(time * 0.35 + s.phase) * s.bob,
          Math.sin(s.angle) * s.radius,
        );
      }
    },
  };
}
