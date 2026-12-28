import * as THREE from 'three';

const BASE_AZIMUTH = 0.52;
const BASE_POLAR = 0.92;
const MIN_POLAR = 0.42;
const MAX_POLAR = 1.2;
const MIN_RADIUS = 19;
const MAX_RADIUS = 62;
const DEFAULT_RADIUS = 45;
const IDLE_DELAY = 5;
const SWAY_AMOUNT = 0.28;
const SWAY_SPEED = 0.2;

/**
 * Orbit camera around the island: full 360-degree horizontal rotation, smooth drag with
 * inertia on mouse and touch, pinch zoom and wheel zoom, vertical limits, double-tap reset
 * and a gentle idle sway around the view the player chose.
 */
export class IslandCamera {
  readonly camera: THREE.PerspectiveCamera;
  private readonly target = new THREE.Vector3(0, 1.45, 0.1);
  /** Where the player wants the camera (before idle sway). */
  private user = { azimuth: BASE_AZIMUTH, polar: BASE_POLAR, radius: DEFAULT_RADIUS };
  /** Effective target (includes the idle sway). */
  private desired = { azimuth: BASE_AZIMUTH, polar: BASE_POLAR, radius: DEFAULT_RADIUS };
  private current = { azimuth: BASE_AZIMUTH, polar: BASE_POLAR, radius: DEFAULT_RADIUS };
  private readonly pointers = new Map<number, { x: number; y: number }>();
  private lastPointer = { x: 0, y: 0 };
  private lastMoveTime = 0;
  private spinAzimuth = 0;
  private spinPolar = 0;
  private pinchDistance = 0;
  private idleTime = 0;
  private idleSway = true;
  private placementMode = false;
  /** Extra viewing distance for tall narrow screens, so the island still fits in portrait. */
  private fitScale = 1;
  private dragging = false;
  private downOrigin: { x: number; y: number } | null = null;
  private lastTap: { time: number; x: number; y: number } | null = null;

  constructor(private readonly element: HTMLElement) {
    this.camera = new THREE.PerspectiveCamera(36.5, 16 / 9, 0.5, 800);
    this.element.addEventListener('pointerdown', this.onPointerDown);
    this.element.addEventListener('pointermove', this.onPointerMove);
    this.element.addEventListener('pointerup', this.onPointerUp);
    this.element.addEventListener('pointercancel', this.onPointerUp);
    this.element.addEventListener('wheel', this.onWheel, { passive: false });
    this.element.addEventListener('dblclick', this.onDoubleClick);
    this.apply();
  }

  get isDragging(): boolean {
    return this.dragging;
  }

  /** Current and target camera values. Used by checks to confirm rotation and zoom. */
  view(): {
    azimuth: number;
    polar: number;
    radius: number;
    targetAzimuth: number;
    targetRadius: number;
    idleTime: number;
    idleSway: boolean;
  } {
    return {
      azimuth: this.current.azimuth,
      polar: this.current.polar,
      radius: this.current.radius,
      targetAzimuth: this.desired.azimuth,
      targetRadius: this.desired.radius,
      idleTime: this.idleTime,
      idleSway: this.idleSway,
    };
  }

  reset(): void {
    this.user = { azimuth: BASE_AZIMUTH, polar: BASE_POLAR, radius: DEFAULT_RADIUS };
    this.desired = { azimuth: BASE_AZIMUTH, polar: BASE_POLAR, radius: DEFAULT_RADIUS };
    this.spinAzimuth = 0;
    this.spinPolar = 0;
    this.idleTime = 0;
  }

  /** Turns the gentle idle camera sway on or off (off with reduced motion). */
  setIdleSway(on: boolean): void {
    this.idleSway = on;
  }

  /** Keeps the camera still while the player places a building, so clicks land where they aim. */
  setPlacementMode(on: boolean): void {
    this.placementMode = on;
    this.idleTime = 0;
  }

  /** Any pointer movement over the scene restarts the idle timer. */
  noteActivity(): void {
    this.idleTime = 0;
  }

  update(dt: number): void {
    this.idleTime += dt;

    // Inertia after a drag: keep turning, then slow down smoothly.
    if (this.pointers.size === 0 && (Math.abs(this.spinAzimuth) > 0.001 || Math.abs(this.spinPolar) > 0.001)) {
      this.user.azimuth += this.spinAzimuth * dt;
      this.user.polar = this.clamp(this.user.polar + this.spinPolar * dt, MIN_POLAR, MAX_POLAR);
      const decay = Math.exp(-dt * 3.4);
      this.spinAzimuth *= decay;
      this.spinPolar *= decay;
    }

    const swaying = this.idleSway && !this.placementMode && this.idleTime > IDLE_DELAY && this.pointers.size === 0;
    const sway = swaying ? Math.sin((this.idleTime - IDLE_DELAY) * SWAY_SPEED) * SWAY_AMOUNT : 0;
    this.desired.azimuth = this.user.azimuth + sway;
    this.desired.polar = this.user.polar;
    this.desired.radius = this.user.radius;

    const blend = 1 - Math.exp(-dt * 6.5);
    this.current.azimuth += (this.desired.azimuth - this.current.azimuth) * blend;
    this.current.polar += (this.desired.polar - this.current.polar) * blend;
    this.current.radius += (this.desired.radius - this.current.radius) * blend;
    this.apply();
  }

  resize(width: number, height: number): void {
    if (height <= 0) return;
    const aspect = width / height;
    this.camera.aspect = aspect;
    // Portrait phones and tablets get a wider view so the island is not cropped at the sides
    this.fitScale = aspect >= 1 ? 1 : Math.min(1.8, 1.35 / aspect);
    this.camera.updateProjectionMatrix();
    this.apply();
  }

  dispose(): void {
    this.element.removeEventListener('pointerdown', this.onPointerDown);
    this.element.removeEventListener('pointermove', this.onPointerMove);
    this.element.removeEventListener('pointerup', this.onPointerUp);
    this.element.removeEventListener('pointercancel', this.onPointerUp);
    this.element.removeEventListener('wheel', this.onWheel);
    this.element.removeEventListener('dblclick', this.onDoubleClick);
  }

  private apply(): void {
    const { azimuth, polar, radius } = this.current;
    const distance = radius * this.fitScale;
    const sinPolar = Math.sin(polar);
    this.camera.position.set(
      this.target.x + distance * sinPolar * Math.sin(azimuth),
      this.target.y + distance * Math.cos(polar),
      this.target.z + distance * sinPolar * Math.cos(azimuth),
    );
    this.camera.lookAt(this.target);
  }

  private readonly onPointerDown = (event: PointerEvent): void => {
    // Mouse: only the main button rotates. Touch and pen always rotate.
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    try {
      this.element.setPointerCapture(event.pointerId);
    } catch (error) {
      console.warn('Pointer capture is not available.', error);
    }
    this.lastPointer = { x: event.clientX, y: event.clientY };
    this.lastMoveTime = performance.now();
    this.dragging = true;
    this.idleTime = 0;
    this.spinAzimuth = 0;
    this.spinPolar = 0;
    if (this.pointers.size === 1) {
      this.downOrigin = { x: event.clientX, y: event.clientY };
    } else {
      this.downOrigin = null;
    }
    if (this.pointers.size === 2) {
      this.pinchDistance = this.currentPinchDistance();
    }
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    if (!this.pointers.has(event.pointerId)) return;
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (this.pointers.size >= 2) {
      // Pinch with two fingers: spread apart to zoom in, move together to zoom out.
      const distance = this.currentPinchDistance();
      if (this.pinchDistance > 0) {
        this.user.radius = this.clamp(this.user.radius + (this.pinchDistance - distance) * 0.08, MIN_RADIUS, MAX_RADIUS);
      }
      this.pinchDistance = distance;
      this.idleTime = 0;
      return;
    }

    const dx = event.clientX - this.lastPointer.x;
    const dy = event.clientY - this.lastPointer.y;
    this.lastPointer = { x: event.clientX, y: event.clientY };
    const now = performance.now();
    const moveDt = Math.min(0.08, Math.max(0.008, (now - this.lastMoveTime) / 1000));
    this.lastMoveTime = now;

    // Full 360-degree horizontal orbit, with a gentle vertical tilt.
    const deltaAzimuth = -dx * 0.0052;
    const deltaPolar = -dy * 0.0038;
    this.user.azimuth += deltaAzimuth;
    this.user.polar = this.clamp(this.user.polar + deltaPolar, MIN_POLAR, MAX_POLAR);
    this.idleTime = 0;

    // Remember how fast the finger / mouse moved so the view glides after release.
    this.spinAzimuth = this.clamp(this.spinAzimuth * 0.55 + (deltaAzimuth / moveDt) * 0.45, -2.6, 2.6);
    this.spinPolar = this.clamp(this.spinPolar * 0.55 + (deltaPolar / moveDt) * 0.45, -1.2, 1.2);
  };

  private readonly onPointerUp = (event: PointerEvent): void => {
    if (!this.pointers.has(event.pointerId)) return;
    this.pointers.delete(event.pointerId);
    this.dragging = this.pointers.size > 0;
    const remaining = this.pointers.values().next().value;
    if (remaining) {
      this.lastPointer = { ...remaining };
      this.pinchDistance = 0;
      this.spinAzimuth = 0;
      this.spinPolar = 0;
    }
    this.idleTime = 0;

    // Two quick taps on the same place reset the view (also works on touch).
    if (this.pointers.size === 0 && this.downOrigin) {
      const moved = Math.hypot(event.clientX - this.downOrigin.x, event.clientY - this.downOrigin.y);
      this.downOrigin = null;
      if (moved < 6) {
        const now = performance.now();
        const last = this.lastTap;
        if (last && now - last.time < 420 && Math.hypot(event.clientX - last.x, event.clientY - last.y) < 14) {
          this.lastTap = null;
          this.reset();
        } else {
          this.lastTap = { time: now, x: event.clientX, y: event.clientY };
        }
      } else {
        this.lastTap = null;
      }
    }
  };

  private readonly onWheel = (event: WheelEvent): void => {
    event.preventDefault();
    this.idleTime = 0;
    this.user.radius = this.clamp(this.user.radius + event.deltaY * 0.022, MIN_RADIUS, MAX_RADIUS);
  };

  private readonly onDoubleClick = (event: MouseEvent): void => {
    event.preventDefault();
    this.reset();
  };

  private currentPinchDistance(): number {
    const points = [...this.pointers.values()];
    if (points.length < 2) return 0;
    const a = points[0]!;
    const b = points[1]!;
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
  }
}
