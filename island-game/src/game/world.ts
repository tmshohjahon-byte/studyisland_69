import * as THREE from 'three';
import type { BuildingDef, BuildingId, DecorDef, DecorId, Spot } from '@/core/types';
import { BUILDING_BY_ID, PLACEABLE_DEFS } from './buildingDefs';
import { IslandCamera } from './camera';
import { createClouds } from './clouds';
import { createDecorations } from './decorations';
import { createIsland } from './island';
import { islandHeight, outlineRadius } from './islandShape';
import { FIXED_PLACEMENTS, type FixedId } from './layout';
import { createFixedModel } from './models';
import { createDecorModel } from './models/decor';
import { ParticleSystem } from './particles';
import type { Blocker } from './placement';
import { PlacementPreview } from './placementView';
import { BuildingView } from './plots';
import { AVATAR_HOME, createQuestActors, type QuestPickTarget } from './questActors';
import type { QuestObjectiveType } from './quests/Quest';
import { ISLAND_GUIDE } from './quests/questTargets';
import { createWildlife } from './wildlife';
import { createZones } from './zones';

const AVATAR_SPEED = 6.5;

export interface WorldCallbacks {
  onBuildingClick(id: BuildingId): void;
  onBuildingHover(id: BuildingId | null): void;
  onGroundMove(x: number, z: number): void;
  onGroundClick(x: number, z: number): void;
  onPlacementCancel(): void;
  onQuestTarget(type: QuestObjectiveType, targetId: string, crystalIndex?: number): void;
  onQuestHover(label: string | null): void;
  onAvatarArrive(x: number, z: number): void;
}

function createSkyDome(): THREE.Mesh {
  const radius = 360;
  const geometry = new THREE.SphereGeometry(radius, 40, 28);
  const top = new THREE.Color('#0c7adb');
  const mid = new THREE.Color('#47bdf3');
  const horizon = new THREE.Color('#b8efff');
  const below = new THREE.Color('#8fd6ee');
  const colors: number[] = [];
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i) / radius;
    const color = new THREE.Color();
    if (y >= 0) {
      const t = Math.min(1, y * 2.4);
      if (t < 0.3) color.copy(horizon).lerp(mid, t / 0.3);
      else color.copy(mid).lerp(top, (t - 0.3) / 0.7);
    } else {
      // The sea fades into the same horizon colour, so keep the low sky at that colour too
      color.copy(horizon);
      if (y < -0.2) color.lerp(below, Math.min(1, (-y - 0.2) * 2.2));
    }
    colors.push(color.r, color.g, color.b);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const material = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = -10;
  return mesh;
}

/** Owns the Three.js scene: lights, sky, island, clouds, zones, wildlife, buildings and placement. */
export class World {
  readonly scene = new THREE.Scene();
  readonly islandCamera: IslandCamera;
  /** One view for every placeable building. */
  readonly views: BuildingView[];

  private readonly renderer: THREE.WebGLRenderer;
  private readonly canvas: HTMLCanvasElement;
  private readonly particles = new ParticleSystem();
  private readonly callbacks: WorldCallbacks;
  private readonly island: ReturnType<typeof createIsland>;
  private readonly questActors: ReturnType<typeof createQuestActors>;
  private readonly avatarPos: { x: number; z: number } = { x: AVATAR_HOME.x, z: AVATAR_HOME.z };
  private avatarTarget: { x: number; z: number } | null = null;
  private readonly clouds: ReturnType<typeof createClouds>;
  private readonly decorations: ReturnType<typeof createDecorations>;
  private readonly zones: ReturnType<typeof createZones>;
  private readonly wildlife: ReturnType<typeof createWildlife>;
  private readonly placement = new PlacementPreview();
  private readonly fixedModels: THREE.Group[] = [];
  private readonly decorGroup = new THREE.Group();
  private readonly decorViews: { id: DecorId; group: THREE.Group }[] = [];
  private readonly viewsById = new Map<BuildingId, BuildingView>();
  private readonly pickRoots: THREE.Object3D[] = [];
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private castleModel: THREE.Group | null = null;
  private castleLevel = 0;
  private castleAnim: { time: number; duration: number } | null = null;
  private hoveredId: BuildingId | null = null;
  private placementDef: BuildingDef | DecorDef | null = null;
  private downPoint: { x: number; y: number } | null = null;
  private decorLevel = 0;

  constructor(canvas: HTMLCanvasElement, callbacks: WorldCallbacks) {
    this.canvas = canvas;
    this.callbacks = callbacks;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    // The fog and the sea share the sky horizon colour so the horizon line has no seam
    this.scene.fog = new THREE.Fog('#b8efff', 105, 320);
    this.islandCamera = new IslandCamera(canvas);

    // Lights: warm sun with soft shadows, cool fill and a bright sky light
    this.scene.add(new THREE.HemisphereLight('#e4f6ff', '#5e9a5a', 0.9));
    const sun = new THREE.DirectionalLight('#fff0cc', 3.05);
    sun.position.set(18, 32, 15);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 4;
    sun.shadow.camera.far = 100;
    sun.shadow.camera.left = -21;
    sun.shadow.camera.right = 21;
    sun.shadow.camera.top = 21;
    sun.shadow.camera.bottom = -21;
    sun.shadow.bias = -0.00035;
    sun.shadow.normalBias = 0.02;
    sun.shadow.radius = 2.5;
    this.scene.add(sun);
    const fill = new THREE.DirectionalLight('#a5d6ff', 0.55);
    fill.position.set(-18, 12, -14);
    this.scene.add(fill);

    this.scene.add(createSkyDome());

    // Island, clouds, decorations, zones and ambient life
    this.island = createIsland();
    this.scene.add(this.island.group);

    this.clouds = createClouds();
    this.scene.add(this.clouds.group);

    this.decorations = createDecorations();
    this.scene.add(this.decorations.group);

    this.questActors = createQuestActors();
    this.scene.add(this.questActors.group);
    this.placeAvatar(false, 0);

    this.zones = createZones();
    this.scene.add(this.zones.group);

    this.wildlife = createWildlife();
    this.scene.add(this.wildlife.group);

    // Fixed structures (the castle is interactive and can be upgraded)
    for (const id of Object.keys(FIXED_PLACEMENTS) as FixedId[]) {
      const placement = FIXED_PLACEMENTS[id];
      const model = createFixedModel(id, 1);
      model.position.set(placement.x, islandHeight(placement.x, placement.z), placement.z);
      model.rotation.y = placement.rotY;
      this.scene.add(model);
      this.fixedModels.push(model);
      if (id === 'castle') {
        model.userData.buildingId = 'castle';
        this.castleModel = model;
        this.castleLevel = 1;
        this.pickRoots.push(model);
      }
    }

    // Building views
    this.views = PLACEABLE_DEFS.map(
      (def) => new BuildingView(def, (pos, kind) => this.particles.burst(pos, kind)),
    );
    for (const view of this.views) {
      this.scene.add(view.root);
      this.viewsById.set(view.def.id, view);
      this.pickRoots.push(view.root);
    }

    this.scene.add(this.decorGroup);
    this.scene.add(this.placement.group);
    this.scene.add(this.particles.group);

    // Pointer events
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerleave', this.onPointerLeave);
    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('contextmenu', this.onContextMenu);

    this.resize();
  }

  resize(): void {
    const width = this.canvas.clientWidth || window.innerWidth;
    const height = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(width, height, false);
    this.islandCamera.resize(width, height);
  }

  get isPlacing(): boolean {
    return this.placementDef !== null;
  }

  getBlockers(): readonly Blocker[] {
    return this.decorations.blockers;
  }

  setBuilding(id: BuildingId, level: number, position: Spot, animated: boolean): void {
    const view = this.viewsById.get(id);
    if (!view) {
      console.warn(`No building view found for "${id}".`);
      return;
    }
    view.setBuilding(level, position, animated);
  }

  setMarkerEnabled(id: BuildingId, enabled: boolean): void {
    this.viewsById.get(id)?.setMarkerEnabled(enabled);
  }

  /** Shows the castle at a level (1..3) with a short grow animation when upgraded. */
  setCastleLevel(level: number, animated: boolean): void {
    const next = Math.min(3, Math.max(1, Math.round(level)));
    const previous = this.castleLevel;
    if (next === previous && this.castleModel) return;
    this.castleLevel = next;
    const placement = FIXED_PLACEMENTS.castle;
    const model = createFixedModel('castle', next);
    model.position.set(placement.x, islandHeight(placement.x, placement.z), placement.z);
    model.rotation.y = placement.rotY;
    model.userData.buildingId = 'castle';
    if (this.castleModel) {
      this.scene.remove(this.castleModel);
      this.disposeGroup(this.castleModel);
      const rootIndex = this.pickRoots.indexOf(this.castleModel);
      if (rootIndex >= 0) this.pickRoots[rootIndex] = model;
      const fixedIndex = this.fixedModels.indexOf(this.castleModel);
      if (fixedIndex >= 0) this.fixedModels[fixedIndex] = model;
    } else {
      this.fixedModels.push(model);
      this.pickRoots.push(model);
    }
    this.scene.add(model);
    this.castleModel = model;
    this.castleAnim = null;
    if (animated) {
      model.scale.setScalar(0.01);
      this.castleAnim = { time: 0, duration: 0.8 };
      this.particles.burst(new THREE.Vector3(placement.x, 4.2, placement.z - 0.4), 'sparkle');
      if (next >= 3) this.particles.burst(new THREE.Vector3(placement.x, 5.6, placement.z - 0.4), 'confetti');
    }
  }

  /** Updates decorations and island zones for a student level. Returns names of new zones. */
  setStudentLevel(level: number, instant = false): string[] {
    if (level !== this.decorLevel || instant) {
      this.decorLevel = level;
      this.decorations.setLevel(level);
    }
    return instant ? [] : this.zones.setLevel(level, false);
  }

  /** Shows the zones of a level without an animation (used at startup). */
  restoreZones(level: number): void {
    this.decorLevel = level;
    this.decorations.setLevel(level);
    this.zones.setLevel(level, true);
  }

  /** Places a decorated model on the island (decoration item). */
  addDecor(id: DecorId, spot: Spot, animated: boolean): void {
    const model = createDecorModel(id);
    const y = islandHeight(spot.x, spot.z);
    model.position.set(spot.x, y, spot.z);
    model.rotation.y = spot.rotY;
    this.decorGroup.add(model);
    this.decorViews.push({ id, group: model });
    if (animated) this.particles.burst(new THREE.Vector3(spot.x, y + 0.8, spot.z), 'sparkle');
  }

  /** Removes all placed decorations (used when progress is reset). */
  clearDecor(): void {
    for (const view of this.decorViews) {
      this.decorGroup.remove(view.group);
      this.disposeGroup(view.group);
    }
    this.decorViews.length = 0;
  }

  /** Number of decoration models on the island (used by checks). */
  decorCount(): number {
    return this.decorViews.length;
  }

  /** Reduced motion turns off the idle camera sway. */
  setReducedMotion(on: boolean): void {
    this.islandCamera.setIdleSway(!on);
  }

  startPlacement(def: BuildingDef | DecorDef): void {
    this.placementDef = def;
    this.placement.begin(def);
    this.setHoveredBuilding(null);
    this.islandCamera.setPlacementMode(true);
    this.canvas.style.cursor = 'crosshair';
  }

  updatePlacement(spot: { x: number; z: number; rotY: number } | null, valid: boolean): void {
    if (!this.placementDef) return;
    this.placement.update(spot, valid);
    this.canvas.style.cursor = valid ? 'pointer' : 'not-allowed';
  }

  endPlacement(): void {
    this.placementDef = null;
    this.placement.end();
    this.islandCamera.setPlacementMode(false);
    this.canvas.style.cursor = this.hoveredId ? 'pointer' : 'grab';
  }

  /** Screen point of a world position on the island (y is height above the ground). */
  projectPoint(x: number, z: number, y = 0): { x: number; y: number } | null {
    const point = new THREE.Vector3(x, islandHeight(x, z) + y, z).project(this.islandCamera.camera);
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    if (point.z > 1) return null;
    return {
      x: rect.left + ((point.x + 1) / 2) * rect.width,
      y: rect.top + ((1 - point.y) / 2) * rect.height,
    };
  }

  /** Screen point of the current model or marker of a building. */
  projectBuilding(id: BuildingId): { x: number; y: number } | null {
    if (id === 'castle') {
      const p = FIXED_PLACEMENTS.castle;
      return this.projectPoint(p.x, p.z, 2.2);
    }
    const view = this.viewsById.get(id);
    if (!view) return null;
    return this.projectPoint(view.worldPos.x, view.worldPos.z, 1.3);
  }

  /** Shows quest markers only for the requested world targets. */
  setQuestMarkers(targetIds: readonly string[]): void {
    this.questActors.setMarkers(targetIds);
  }

  /** Hides the first `count` knowledge crystals (restores saved collect progress). */
  setCollectedCrystals(count: number): void {
    this.questActors.setCollectedCrystals(count);
  }

  /** Hides one collected crystal at its world position. */
  collectCrystal(index: number): void {
    this.questActors.collectCrystal(index);
  }

  collectedCrystals(): number {
    return this.questActors.collectedCount();
  }

  isCrystalCollected(index: number): boolean {
    return this.questActors.isCrystalCollected(index);
  }

  /** Screen point of a clickable quest target or visit location (used by checks). */
  projectQuestTarget(name: string): { x: number; y: number } | null {
    const spot = this.questActors.projectTarget(name);
    if (!spot) return null;
    return this.projectPoint(spot.x, spot.z, spot.y);
  }

  /** Moves the explorer avatar to a ground point on the island. */
  moveAvatarTo(x: number, z: number): boolean {
    if (!Number.isFinite(x) || !Number.isFinite(z)) return false;
    const angle = Math.atan2(z, x);
    const maxRadius = Math.max(1.5, outlineRadius(angle) - 0.7);
    const radius = Math.hypot(x, z);
    const scale = radius > maxRadius ? maxRadius / radius : 1;
    this.avatarTarget = { x: x * scale, z: z * scale };
    return true;
  }

  /** Explorer avatar position and whether it is walking (used by checks). */
  avatarSpot(): { x: number; z: number; moving: boolean } {
    return { x: this.avatarPos.x, z: this.avatarPos.z, moving: this.avatarTarget !== null };
  }

  /** Returns the explorer avatar to its starting point (used by reset). */
  resetAvatar(): void {
    this.avatarTarget = null;
    this.avatarPos.x = AVATAR_HOME.x;
    this.avatarPos.z = AVATAR_HOME.z;
    this.questActors.avatar.rotation.y = 0;
    this.placeAvatar(false, 0);
  }

  /** Screen point of a building's suggested site. */
  projectSite(id: BuildingId): { x: number; y: number } | null {
    const def = BUILDING_BY_ID[id];
    return this.projectPoint(def.plot.x, def.plot.z, 0.4);
  }

  /** Current world position of a placeable building. */
  buildingSpot(id: BuildingId): Spot | null {
    const view = this.viewsById.get(id);
    if (!view) return null;
    return { x: view.worldPos.x, z: view.worldPos.z, rotY: view.root.rotation.y };
  }

  celebrate(position: THREE.Vector3, kind: 'confetti' | 'sparkle'): void {
    this.particles.burst(position, kind);
  }

  update(dt: number, time: number): void {
    this.islandCamera.update(dt);
    this.island.update(dt, time);
    this.clouds.update(dt, time);
    this.decorations.update(dt, time);
    this.updateAvatar(dt, time);
    this.questActors.update(time);
    this.zones.update(dt, time);
    this.wildlife.update(dt, time);
    this.particles.update(dt);
    for (const model of this.fixedModels) {
      const tick = model.userData.tick as ((t: number, dt: number) => void) | undefined;
      tick?.(time, dt);
    }
    if (this.castleModel && this.castleAnim) {
      this.castleAnim.time += dt;
      const t = Math.min(1, this.castleAnim.time / this.castleAnim.duration);
      const c1 = 1.70158;
      const c3 = c1 + 1;
      const eased = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      this.castleModel.scale.setScalar(Math.max(0.01, eased));
      if (t >= 1) {
        this.castleModel.scale.setScalar(1);
        this.castleAnim = null;
      }
    }
    for (const view of this.views) view.update(dt, time);
    for (const decor of this.decorViews) {
      const tick = decor.group.userData.tick as ((t: number, dt: number) => void) | undefined;
      tick?.(time, dt);
    }
    this.placement.tick(time);
    this.renderer.render(this.scene, this.islandCamera.camera);
  }

  private setPointer(clientX: number, clientY: number): boolean {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;
    this.pointer.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.islandCamera.camera);
    return true;
  }

  private pickBuildingHit(clientX: number, clientY: number): { id: BuildingId; distance: number } | null {
    if (!this.setPointer(clientX, clientY)) return null;
    const hits = this.raycaster.intersectObjects(this.pickRoots, true);
    for (const hit of hits) {
      let node: THREE.Object3D | null = hit.object;
      while (node) {
        const id = node.userData.buildingId as BuildingId | undefined;
        if (id) return { id, distance: hit.distance };
        node = node.parent;
      }
    }
    return null;
  }

  private pickGround(clientX: number, clientY: number): { x: number; z: number } | null {
    if (!this.setPointer(clientX, clientY)) return null;
    const hits = this.raycaster.intersectObject(this.island.pickGround, false);
    const first = hits[0];
    if (!first) return null;
    return { x: first.point.x, z: first.point.z };
  }

  private setHoveredBuilding(id: BuildingId | null): void {
    if (id === this.hoveredId) return;
    if (this.hoveredId) this.viewsById.get(this.hoveredId)?.setHover(false);
    this.hoveredId = id;
    if (id) this.viewsById.get(id)?.setHover(true);
    if (!this.placementDef) this.canvas.style.cursor = id ? 'pointer' : 'grab';
    this.callbacks.onBuildingHover(id);
  }

  private pickQuestTarget(
    clientX: number,
    clientY: number,
  ): { target: QuestPickTarget; label: string; distance: number } | null {
    if (!this.setPointer(clientX, clientY)) return null;
    const hits = this.raycaster.intersectObjects(this.questActors.pickRoots, true);
    for (const hit of hits) {
      let node: THREE.Object3D | null = hit.object;
      let hidden = false;
      while (node) {
        if (!node.visible) {
          hidden = true;
          break;
        }
        node = node.parent;
      }
      if (hidden) continue;
      let current: THREE.Object3D | null = hit.object;
      while (current) {
        const target = current.userData.questTarget as QuestPickTarget | undefined;
        if (target) {
          const label =
            target.type === 'collect'
              ? 'Knowledge Crystal · click to collect'
              : `${ISLAND_GUIDE.name} · ${ISLAND_GUIDE.hint}`;
          return { target, label, distance: hit.distance };
        }
        current = current.parent;
      }
    }
    return null;
  }

  private readonly onPointerMove = (event: PointerEvent): void => {
    this.islandCamera.noteActivity();
    if (this.placementDef) {
      const ground = this.pickGround(event.clientX, event.clientY);
      if (ground) this.callbacks.onGroundMove(ground.x, ground.z);
      return;
    }
    if (this.islandCamera.isDragging || event.pointerType === 'touch') return;
    const buildingHit = this.pickBuildingHit(event.clientX, event.clientY);
    const quest = this.pickQuestTarget(event.clientX, event.clientY);
    if (quest && (!buildingHit || quest.distance <= buildingHit.distance)) {
      this.callbacks.onQuestHover(null);
      this.setHoveredBuilding(null);
      this.canvas.style.cursor = 'pointer';
      this.callbacks.onQuestHover(quest.label);
      return;
    }
    if (buildingHit) {
      this.callbacks.onQuestHover(null);
      this.setHoveredBuilding(buildingHit.id);
      return;
    }
    this.setHoveredBuilding(null);
    this.callbacks.onQuestHover(null);
  };

  private readonly onPointerLeave = (): void => {
    this.setHoveredBuilding(null);
    this.callbacks.onQuestHover(null);
  };

  private readonly onPointerDown = (event: PointerEvent): void => {
    this.downPoint = { x: event.clientX, y: event.clientY };
    if (!this.placementDef && event.pointerType !== 'touch') this.setHoveredBuilding(null);
  };

  private readonly onPointerUp = (event: PointerEvent): void => {
    const down = this.downPoint;
    this.downPoint = null;
    if (!down) return;
    if (Math.hypot(event.clientX - down.x, event.clientY - down.y) > 6) return;
    if (this.placementDef) {
      const ground = this.pickGround(event.clientX, event.clientY);
      if (ground) this.callbacks.onGroundClick(ground.x, ground.z);
      return;
    }
    const buildingHit = this.pickBuildingHit(event.clientX, event.clientY);
    const quest = this.pickQuestTarget(event.clientX, event.clientY);
    if (quest && (!buildingHit || quest.distance <= buildingHit.distance)) {
      this.callbacks.onQuestTarget(quest.target.type, quest.target.targetId, quest.target.crystalIndex);
      return;
    }
    if (buildingHit) {
      this.callbacks.onBuildingClick(buildingHit.id);
      if (event.pointerType !== 'touch') this.setHoveredBuilding(buildingHit.id);
      return;
    }
    const ground = this.pickGround(event.clientX, event.clientY);
    if (ground) this.callbacks.onGroundClick(ground.x, ground.z);
  };

  private placeAvatar(walking: boolean, time: number): void {
    const bob = walking ? Math.abs(Math.sin(time * 11)) * 0.06 : 0;
    this.questActors.avatar.position.set(this.avatarPos.x, islandHeight(this.avatarPos.x, this.avatarPos.z) + bob, this.avatarPos.z);
  }

  private updateAvatar(dt: number, time: number): void {
    const target = this.avatarTarget;
    if (!target) return;
    const dx = target.x - this.avatarPos.x;
    const dz = target.z - this.avatarPos.z;
    const dist = Math.hypot(dx, dz);
    const step = AVATAR_SPEED * dt;
    if (dist <= step || dist < 0.02) {
      this.avatarPos.x = target.x;
      this.avatarPos.z = target.z;
      this.avatarTarget = null;
      this.placeAvatar(false, time);
      this.callbacks.onAvatarArrive(this.avatarPos.x, this.avatarPos.z);
      return;
    }
    this.avatarPos.x += (dx / dist) * step;
    this.avatarPos.z += (dz / dist) * step;
    this.questActors.avatar.rotation.y = Math.atan2(dx, dz);
    this.placeAvatar(true, time);
  }

  private readonly onContextMenu = (event: Event): void => {
    event.preventDefault();
    if (this.placementDef) this.callbacks.onPlacementCancel();
  };

  private disposeGroup(group: THREE.Group): void {
    group.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const material of materials) material.dispose();
    });
  }
}
