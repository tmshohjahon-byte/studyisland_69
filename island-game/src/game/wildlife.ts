import * as THREE from 'three';
import { mat } from './models/helpers';

export interface WildlifePiece {
  group: THREE.Group;
  update(dt: number, time: number): void;
}

interface Bird {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  angle: number;
  radius: number;
  height: number;
  speed: number;
  phase: number;
}

interface Butterfly {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  center: THREE.Vector3;
  radius: number;
  phase: number;
  speed: number;
}

/** Ambient island life: birds that circle the island and butterflies near the gardens. */
export function createWildlife(): WildlifePiece {
  const group = new THREE.Group();
  const birds: Bird[] = [];
  const butterflies: Butterfly[] = [];

  const wingGeo = new THREE.BoxGeometry(0.75, 0.05, 0.34);
  wingGeo.translate(0.36, 0, 0);
  const birdBodyMat = mat('#ffffff', { roughness: 0.6 });
  const beakMat = mat('#ffb02e', { roughness: 0.5 });

  for (let i = 0; i < 7; i += 1) {
    const bird = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.62, 5), birdBodyMat);
    body.rotation.x = Math.PI / 2;
    body.castShadow = false;
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 4), beakMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.z = 0.36;
    const leftWing = new THREE.Mesh(wingGeo, birdBodyMat);
    leftWing.position.set(0.02, 0.02, 0.02);
    const rightWing = new THREE.Mesh(wingGeo, birdBodyMat);
    rightWing.position.set(-0.02, 0.02, 0.02);
    rightWing.rotation.y = Math.PI;
    bird.add(body, beak, leftWing, rightWing);
    bird.scale.setScalar(0.72);
    group.add(bird);
    birds.push({
      group: bird,
      leftWing,
      rightWing,
      angle: (i / 7) * Math.PI * 2,
      radius: 16.5 + (i % 3) * 1.8,
      height: 8.6 + (i % 4) * 0.9,
      speed: 0.16 + (i % 2) * 0.05,
      phase: i * 1.3,
    });
  }

  const butterflySpots: [number, number][] = [
    [-4.0, 4.6],
    [-9.9, -7.2],
    [4.8, 9.0],
    [-7.4, 6.2],
    [4.6, -0.6],
    [-10.2, -0.6],
  ];
  const wingPlane = new THREE.BoxGeometry(0.2, 0.02, 0.26);
  wingPlane.translate(0.1, 0, 0);
  const butterflyColors = ['#ffd23f', '#ff93b6', '#8bd3ff', '#c7a1ff', '#ffb04a', '#7bf0b0'];
  butterflySpots.forEach(([x, z], index) => {
    const bf = new THREE.Group();
    const wingMat = mat(butterflyColors[index % butterflyColors.length]!, {
      emissive: butterflyColors[index % butterflyColors.length]!,
      emissiveIntensity: 0.25,
      side: THREE.DoubleSide,
    });
    const leftWing = new THREE.Mesh(wingPlane, wingMat);
    const rightWing = new THREE.Mesh(wingPlane, wingMat);
    rightWing.rotation.y = Math.PI;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.22, 5), mat('#3b3148'));
    body.rotation.x = Math.PI / 2;
    bf.add(leftWing, rightWing, body);
    group.add(bf);
    butterflies.push({
      group: bf,
      leftWing,
      rightWing,
      center: new THREE.Vector3(x, 1.45 + (index % 2) * 0.35, z),
      radius: 0.9 + (index % 3) * 0.35,
      phase: index * 1.9,
      speed: 0.75 + (index % 3) * 0.22,
    });
  });

  return {
    group,
    update(_dt: number, time: number) {
      for (const bird of birds) {
        const a = bird.angle + time * bird.speed;
        bird.group.position.set(
          Math.cos(a) * bird.radius,
          bird.height + Math.sin(time * 0.9 + bird.phase) * 0.5,
          Math.sin(a) * bird.radius,
        );
        // Fly along the circle (tangent direction)
        bird.group.rotation.y = -a;
        const flap = Math.sin(time * 7 + bird.phase) * 0.55;
        bird.leftWing.rotation.z = flap;
        bird.rightWing.rotation.z = flap;
      }
      for (const butterfly of butterflies) {
        const a = butterfly.phase + time * butterfly.speed;
        butterfly.group.position.set(
          butterfly.center.x + Math.cos(a) * butterfly.radius,
          butterfly.center.y + Math.sin(time * 1.9 + butterfly.phase) * 0.22,
          butterfly.center.z + Math.sin(a * 1.3) * butterfly.radius * 0.8,
        );
        butterfly.group.rotation.y = -a + Math.PI / 2;
        const flap = 0.35 + Math.sin(time * 16 + butterfly.phase) * 0.55;
        butterfly.leftWing.rotation.z = flap;
        butterfly.rightWing.rotation.z = -flap;
      }
    },
  };
}
