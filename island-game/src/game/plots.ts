import * as THREE from 'three';
import type { BuildingDef, Spot } from '@/core/types';
import { islandHeight } from './islandShape';
import { createBuildingModel } from './models';
import { C, box } from './models/helpers';

export type PlotEffect = 'dust' | 'sparkle' | 'confetti';

interface BuildAnim {
  mode: 'build' | 'upgrade';
  time: number;
  duration: number;
}

/**
 * One building of the island: marker on its suggested site, placed model with its
 * position, hover ring and build/upgrade animation. Each placeable building owns one view.
 */
export class BuildingView {
  readonly def: BuildingDef;
  readonly root = new THREE.Group();
  readonly hitMesh: THREE.Mesh;
  readonly worldPos = new THREE.Vector3();

  private readonly marker = new THREE.Group();
  private readonly icon = new THREE.Group();
  private readonly ring: THREE.Mesh;
  private building: THREE.Group | null = null;
  private level = 0;
  private hovered = false;
  private markerEnabled = true;
  private anim: BuildAnim | null = null;
  private readonly onEffect: (pos: THREE.Vector3, kind: PlotEffect) => void;

  constructor(def: BuildingDef, onEffect: (pos: THREE.Vector3, kind: PlotEffect) => void) {
    this.def = def;
    this.onEffect = onEffect;
    this.root.userData.buildingId = def.id;

    this.applySpot(def.plot);

    // Click and hover target around the building
    const hitRadius = def.radius + 0.3;
    this.hitMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(hitRadius, hitRadius, 4.2, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
    );
    this.hitMesh.position.y = 1.9;
    this.root.add(this.hitMesh);

    // Empty site marker: gold ring and a floating hammer
    this.ring = new THREE.Mesh(
      new THREE.RingGeometry(def.radius - 0.24, def.radius - 0.02, 36),
      new THREE.MeshBasicMaterial({
        color: '#ffe27a',
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    this.ring.rotation.x = -Math.PI / 2;
    this.ring.position.y = 0.14;
    this.marker.add(this.ring);

    this.icon.add(box(0.11, 0.62, 0.11, C.woodLight, 0, 0, 0));
    this.icon.add(box(0.44, 0.22, 0.22, C.gold, 0, 0.3, 0));
    this.icon.position.y = 1.7;
    this.marker.add(this.icon);

    this.root.add(this.marker);
    this.refreshMarker();
  }

  get buildingLevel(): number {
    return this.level;
  }

  get hasMarker(): boolean {
    return this.markerEnabled;
  }

  setHover(on: boolean): void {
    if (this.hovered === on) return;
    this.hovered = on;
    this.refreshMarker();
  }

  /** Shows or hides the suggested-site marker (hidden when the site is covered). */
  setMarkerEnabled(on: boolean): void {
    if (this.markerEnabled === on) return;
    this.markerEnabled = on;
    this.refreshMarker();
  }

  /**
   * Shows a building at this level (0 removes it) at the given spot.
   * When `animated` is true, a new building grows in and an upgrade pops.
   */
  setBuilding(level: number, position: Spot, animated: boolean): void {
    const next = Math.max(0, Math.min(3, Math.round(level)));
    const previous = this.level;
    const moved = this.applySpot(position);

    if (next === previous && this.building !== null && next > 0 && !moved) {
      this.refreshMarker();
      return;
    }

    if (next === 0) {
      this.removeModel();
      this.level = 0;
      this.anim = null;
      this.refreshMarker();
      return;
    }

    if (this.building === null || next !== previous) {
      this.removeModel();
      const model = createBuildingModel(this.def.id, next);
      this.building = model;
      this.root.add(model);
      this.level = next;
      this.anim = null;

      if (animated) {
        if (previous === 0) {
          model.scale.setScalar(0.01);
          this.anim = { mode: 'build', time: 0, duration: 0.85 };
          this.onEffect(this.worldPos.clone().add(new THREE.Vector3(0, 0.35, 0)), 'dust');
        } else {
          this.anim = { mode: 'upgrade', time: 0, duration: 0.7 };
          this.onEffect(this.worldPos.clone().add(new THREE.Vector3(0, 1.4, 0)), 'sparkle');
          if (next >= 3) {
            this.onEffect(this.worldPos.clone().add(new THREE.Vector3(0, 2.3, 0)), 'confetti');
          }
        }
      }
    }
    this.refreshMarker();
  }

  update(dt: number, time: number): void {
    const tick = this.building?.userData.tick as ((t: number, dt: number) => void) | undefined;
    tick?.(time, dt);

    if (this.building && this.anim) {
      this.anim.time += dt;
      const t = Math.min(1, this.anim.time / this.anim.duration);
      if (this.anim.mode === 'build') {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        const eased = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
        this.building.scale.setScalar(Math.max(0.01, eased));
        this.building.rotation.y = (1 - t) * -0.55;
      } else {
        const s = 1 + Math.sin(t * Math.PI) * 0.2;
        this.building.scale.setScalar(s);
        this.building.rotation.y = Math.sin(t * Math.PI * 2) * 0.1;
      }
      if (t >= 1) {
        const mode = this.anim.mode;
        this.building.scale.setScalar(1);
        this.building.rotation.y = 0;
        this.anim = null;
        if (mode === 'build') {
          this.onEffect(this.worldPos.clone().add(new THREE.Vector3(0, 1.2, 0)), 'sparkle');
        }
      }
    }

    if (this.marker.visible && this.level === 0) {
      this.icon.position.y = 1.7 + Math.sin(time * 2.2) * 0.13;
      this.icon.rotation.y = time * 1.3;
      const s = 1 + Math.sin(time * 2.6) * 0.045;
      this.marker.scale.setScalar(s);
      this.ring.rotation.z = time * 0.25;
    }
  }

  private applySpot(spot: Spot): boolean {
    const y = islandHeight(spot.x, spot.z);
    const moved = this.worldPos.distanceToSquared(new THREE.Vector3(spot.x, y, spot.z)) > 0.0001;
    this.worldPos.set(spot.x, y, spot.z);
    this.root.position.copy(this.worldPos);
    this.root.rotation.y = spot.rotY;
    return moved;
  }

  private removeModel(): void {
    if (!this.building) return;
    this.root.remove(this.building);
    this.disposeGroup(this.building);
    this.building = null;
  }

  private refreshMarker(): void {
    const empty = this.level === 0;
    const showMarker = (empty && this.markerEnabled) || this.hovered;
    this.marker.visible = showMarker;
    this.icon.visible = empty && this.markerEnabled;
    const material = this.ring.material as THREE.MeshBasicMaterial;
    material.color.set(this.hovered ? '#ffffff' : '#ffe27a');
    material.opacity = this.hovered ? 1 : 0.8;
    this.ring.scale.setScalar(this.hovered ? 1.08 : 1);
  }

  private disposeGroup(group: THREE.Group): void {
    group.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const material of materials) {
        const map = (material as THREE.MeshStandardMaterial).map;
        if (map) map.dispose();
        material.dispose();
      }
    });
  }
}
