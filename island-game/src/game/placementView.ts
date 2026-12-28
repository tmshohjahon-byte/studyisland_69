import * as THREE from 'three';
import type { BuildingDef, BuildingId, DecorDef, DecorId } from '@/core/types';
import { BUILDING_BY_ID } from './buildingDefs';
import { islandHeight } from './islandShape';
import { createBuildingModel } from './models';
import { createDecorModel } from './models/decor';

type PlacementDef = BuildingDef | DecorDef;

function createGhostModel(def: PlacementDef): THREE.Group {
  if ((def.id as BuildingId) in BUILDING_BY_ID) return createBuildingModel(def.id as BuildingId, 1);
  return createDecorModel(def.id as DecorId);
}

interface GhostMaterial {
  material: THREE.MeshStandardMaterial;
  color: THREE.Color;
}

/** Ghost building and footprint ring that follow the pointer while a building is being placed. */
export class PlacementPreview {
  readonly group = new THREE.Group();

  private readonly base = new THREE.Group();
  private readonly ring: THREE.Mesh;
  private readonly disc: THREE.Mesh;
  private readonly beam: THREE.Mesh;
  private ghost: THREE.Group | null = null;
  private materials: GhostMaterial[] = [];
  private def: PlacementDef | null = null;
  private valid = true;
  private visible = false;

  constructor() {
    this.ring = new THREE.Mesh(
      new THREE.RingGeometry(0.88, 1, 48),
      new THREE.MeshBasicMaterial({
        color: '#56e37a',
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    this.ring.rotation.x = -Math.PI / 2;
    this.ring.position.y = 0.13;

    this.disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.88, 48),
      new THREE.MeshBasicMaterial({
        color: '#56e37a',
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    this.disc.rotation.x = -Math.PI / 2;
    this.disc.position.y = 0.12;

    this.beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, depthWrite: false }),
    );
    this.beam.position.y = 1.3;
    this.beam.visible = false;

    this.base.add(this.disc, this.ring, this.beam);
    this.group.add(this.base);
    this.group.visible = false;
  }

  get isActive(): boolean {
    return this.def !== null;
  }

  /** Creates the ghost model for a building or decoration. */
  begin(def: PlacementDef): void {
    this.end();
    this.def = def;
    this.visible = true;
    this.group.visible = true;
    this.ring.scale.setScalar(def.radius);
    this.disc.scale.setScalar(def.radius);

    const ghost = createGhostModel(def);
    ghost.userData.tick = undefined;
    this.materials = [];
    ghost.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      const source = mesh.material as THREE.MeshStandardMaterial;
      const material = source.clone();
      material.transparent = true;
      material.opacity = 0.8;
      material.depthWrite = false;
      mesh.material = material;
      this.materials.push({ material, color: material.color.clone() });
    });
    this.ghost = ghost;
    this.group.add(ghost);
    this.setValid(true);
  }

  update(spot: { x: number; z: number; rotY: number } | null, valid: boolean): void {
    if (!this.def) return;
    this.setValid(valid);
    if (!spot) {
      this.visible = false;
      this.group.visible = false;
      return;
    }
    this.visible = true;
    this.group.visible = true;
    this.group.position.set(spot.x, islandHeight(spot.x, spot.z), spot.z);
    if (this.ghost) this.ghost.rotation.y = spot.rotY;
  }

  end(): void {
    this.def = null;
    this.visible = false;
    this.group.visible = false;
    if (this.ghost) {
      this.group.remove(this.ghost);
      this.ghost.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      });
      this.ghost = null;
    }
    this.materials = [];
  }

  /** Gentle pulse for the ring and ghost. */
  tick(time: number): void {
    if (!this.def || !this.visible) return;
    const pulse = 1 + Math.sin(time * 4.2) * 0.04;
    this.ring.scale.setScalar(this.def.radius * pulse);
    const matRing = this.ring.material as THREE.MeshBasicMaterial;
    matRing.opacity = 0.8 + Math.sin(time * 4.2) * 0.15;
    if (this.ghost) {
      this.ghost.position.y = 0.06 + Math.sin(time * 2.6) * 0.04;
    }
  }

  private setValid(valid: boolean): void {
    this.valid = valid;
    const tint = valid ? new THREE.Color('#3ddc6a') : new THREE.Color('#ff5546');
    (this.ring.material as THREE.MeshBasicMaterial).color.copy(tint);
    (this.disc.material as THREE.MeshBasicMaterial).color.copy(tint);
    for (const entry of this.materials) {
      entry.material.color.copy(entry.color).lerp(tint, valid ? 0.16 : 0.42);
      entry.material.emissive.copy(tint);
      entry.material.emissiveIntensity = valid ? 0.18 : 0.42;
      entry.material.opacity = valid ? 0.82 : 0.62;
    }
  }

  /** True when the current spot is valid (read by checks). */
  get isValid(): boolean {
    return this.valid;
  }
}
