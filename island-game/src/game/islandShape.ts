/**
 * Shape helpers for the island. These functions are shared by the terrain mesh, the beach,
 * the ocean shader, plots, buildings and decorations, so all of them agree on one surface.
 *
 * World layout:
 *   - Grass top rises from the rim (y = 0) to rolling hills in the middle.
 *   - Sand starts at the rim and slopes down through the sea surface (SEA_Y) into a
 *     shallow under-water shelf. Wet sand, foam and shallow water all meet at SEA_Y.
 *   - The ocean surface sits at SEA_Y, only 0.38 m below the grass rim.
 */

/** Nominal radius of the island. The real outline is given by outlineRadius(). */
export const ISLAND_RADIUS = 14.2;

/** Sea level. The beach slope passes through this height at the waterline. */
export const SEA_Y = -0.38;

/** How far the sand drops from the grass rim (y = 0) to the outer edge of the beach ring. */
export const BEACH_DROP = 0.68;

/** How deep the sandy sea bed goes under the water at the outer edge of the shelf. */
export const SHELF_DEPTH = 2.5;

/** Distance (in metres) that the under-water sand shelf reaches past the beach edge. */
export const SHELF_WIDTH = 5.5;

/** Rounded, organic outline radius for an angle. Never below 12.7, so all plots stay inside. */
export function outlineRadius(angle: number): number {
  return (
    ISLAND_RADIUS +
    0.75 * Math.sin(angle * 2 + 0.7) +
    0.5 * Math.sin(angle * 3 + 1.9) +
    0.28 * Math.sin(angle * 5 + 0.2) +
    0.16 * Math.sin(angle * 7 + 2.8)
  );
}

/** Width of the sandy beach ring at an angle. Varies from narrow coves to wide sand bars. */
export function beachWidth(angle: number): number {
  return (
    2.1 +
    0.75 * Math.sin(angle * 3 + 0.9) +
    0.35 * Math.sin(angle * 5 + 2.2) +
    0.2 * Math.sin(angle * 8 + 0.4) +
    0.15 * Math.sin(angle * 11 + 1.7)
  );
}

/** Radius where the sand meets the outer edge of the beach ring (below sea level). */
export function beachOuterRadius(angle: number): number {
  return outlineRadius(angle) + beachWidth(angle);
}

/** Height of the beach profile at t = 0 (grass rim) .. 1 (outer edge, under water). */
export function beachHeightAt(t: number): number {
  return -BEACH_DROP * t;
}

/** Fraction of the beach width where the sand crosses sea level. */
export const WATERLINE_T = -SEA_Y / BEACH_DROP;

/** Radius where the sand surface crosses the sea surface. The ocean shader uses the same value. */
export function waterlineRadius(angle: number): number {
  return outlineRadius(angle) + beachWidth(angle) * WATERLINE_T;
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function gauss(x: number, z: number, cx: number, cz: number, sx: number, sz: number): number {
  const dx = (x - cx) / sx;
  const dz = (z - cz) / sz;
  return Math.exp(-0.5 * (dx * dx + dz * dz));
}

/**
 * Height of the grass top at a point. The centre is a broad upland with a higher castle ridge
 * behind it and two softer side hills, then gentle slopes down to the rim at y = 0.
 * All buildings and decorations sit on this height.
 */
export function islandHeight(x: number, z: number): number {
  const r = Math.hypot(x, z);
  const angle = Math.atan2(z, x);
  const radius = outlineRadius(angle);
  const t = Math.min(1, r / radius);
  if (t >= 0.999) return 0;

  // Broad central upland
  const dome = 1.8 * Math.pow(1 - t * t, 1.3);
  // Higher ridge behind the castle (negative z)
  const castleRidge = 1.25 * gauss(x, z, 0, -4.4, 4.8, 3.7);
  // Higher hill on the west side and a low hill on the east side
  const westHill = 1.05 * gauss(x, z, -6.2, -1.8, 2.9, 3.3);
  const eastHill = 0.78 * gauss(x, z, 5.6, 3.2, 2.7, 2.5);
  // A shallow valley between the east hill and the centre (keeps the path easy to walk)
  const valley = -0.3 * gauss(x, z, 3.1, -0.9, 2.4, 2.6);
  // Soft rolling detail
  const rolling =
    0.16 * Math.sin(x * 0.42 + 0.8) * Math.cos(z * 0.47 - 0.3) +
    0.07 * Math.sin(x * 0.85 + z * 0.65);

  // Fade to exactly zero at the rim so the beach starts level with the grass edge
  const rimFade = 1 - smoothstep(0.8, 1, t);
  return (dome + castleRidge + westHill + eastHill + valley) * rimFade + rolling * (1 - t);
}

export function polar(radius: number, angle: number): { x: number; z: number } {
  return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius };
}
