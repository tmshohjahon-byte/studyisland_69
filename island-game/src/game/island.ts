import * as THREE from 'three';
import { mulberry32 } from '@/core/random';
import {
  BEACH_DROP,
  SEA_Y,
  SHELF_DEPTH,
  SHELF_WIDTH,
  WATERLINE_T,
  beachHeightAt,
  beachOuterRadius,
  beachWidth,
  islandHeight,
  outlineRadius,
  waterlineRadius,
} from './islandShape';
import { RIVER_END_ANGLE, RIVER_POINTS, RIVER_START } from './layout';

const SEGMENTS = 128;

interface MeshData {
  positions: number[];
  colors: number[];
  uvs?: number[];
}

function pushVertex(data: MeshData, p: THREE.Vector3, color: THREE.Color, uv?: [number, number]): void {
  data.positions.push(p.x, p.y, p.z);
  data.colors.push(color.r, color.g, color.b);
  if (uv && data.uvs) data.uvs.push(uv[0], uv[1]);
}

function buildColoredMesh(data: MeshData, material: THREE.Material): THREE.Mesh {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(data.positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(data.colors, 3));
  if (data.uvs) geometry.setAttribute('uv', new THREE.Float32BufferAttribute(data.uvs, 2));
  geometry.computeVertexNormals();
  return new THREE.Mesh(geometry, material);
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function jsSmoothstep(edge0: number, edge1: number, value: number): number {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// ---------- Sand grain and ripple texture (generated once, no external files) ----------

function createSandTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is not available for the sand texture.');
  const rng = mulberry32(901);

  // Near-white warm base: the vertex colours give the real sand colour, the map adds grain.
  ctx.fillStyle = '#fbf2df';
  ctx.fillRect(0, 0, size, size);

  // Grains: many tiny dark and light specks
  for (let i = 0; i < 5200; i += 1) {
    const x = rng() * size;
    const y = rng() * size;
    const bright = rng() > 0.52;
    ctx.fillStyle = bright ? `rgba(255,255,255,${0.18 + rng() * 0.22})` : `rgba(120,86,48,${0.05 + rng() * 0.13})`;
    const s = 0.6 + rng() * 1.3;
    ctx.fillRect(x, y, s, s);
  }

  // Soft wind and water ripple lines
  for (let i = 0; i < 26; i += 1) {
    const baseY = (i / 26) * size + rng() * 6;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 4) {
      const y = baseY + Math.sin(x * 0.055 + i * 1.7) * 3.4 + Math.sin(x * 0.12 + i) * 1.2;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(110,80,45,0.10)' : 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1 + rng() * 1.2;
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

// ---------- Grass top: natural hills, soft rolling colour patches ----------

const GRASS_DEEP = new THREE.Color('#3a9a3b');
const GRASS_MID = new THREE.Color('#5bc247');
const GRASS_LIGHT = new THREE.Color('#84d956');
const GRASS_SUN = new THREE.Color('#b2e56a');

/** Blends 4 greens with slow value noise so the lawn has big natural patches. */
function grassColor(x: number, z: number): THREE.Color {
  const t = Math.min(1, Math.hypot(x, z) / 14.2);
  const n1 = 0.5 + 0.5 * Math.sin(x * 0.33 + Math.cos(z * 0.27) * 1.35) * Math.cos(z * 0.29 + Math.sin(x * 0.23) * 1.15);
  const n2 = 0.5 + 0.5 * Math.sin(x * 0.78 + z * 0.55 + 1.7);
  const n3 = 0.5 + 0.5 * Math.cos(x * 0.17 - z * 0.21 + 0.6);
  const mix = clamp01(n1 * 0.5 + n2 * 0.24 + n3 * 0.18 + (1 - t) * 0.08);
  const color = new THREE.Color();
  if (mix < 0.35) color.copy(GRASS_DEEP).lerp(GRASS_MID, mix / 0.35);
  else if (mix < 0.7) color.copy(GRASS_MID).lerp(GRASS_LIGHT, (mix - 0.35) / 0.35);
  else color.copy(GRASS_LIGHT).lerp(GRASS_SUN, (mix - 0.7) / 0.3);
  return color;
}

function buildGrassTop(): THREE.Mesh {
  const data: MeshData = { positions: [], colors: [] };
  const RINGS = 22;
  const SEGS = 128;
  const vertex = (ring: number, seg: number): THREE.Vector3 => {
    const angle = (seg / SEGS) * Math.PI * 2;
    const r = (ring / RINGS) * outlineRadius(angle);
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    return new THREE.Vector3(x, islandHeight(x, z), z);
  };
  const colorOf = (p: THREE.Vector3): THREE.Color => {
    const c = grassColor(p.x, p.z);
    // Higher ground is a little lighter and sunnier; hollows are a little deeper green
    const h = p.y;
    if (h > 1.2) c.lerp(GRASS_SUN, Math.min(0.26, (h - 1.2) * 0.11));
    else if (h < 0.35) c.lerp(GRASS_MID, (0.35 - h) * 0.4);
    // Slight warm shading near the sandy rim
    c.lerp(new THREE.Color('#a8d266'), Math.max(0, 1 - h * 2) * 0.15);
    return c;
  };
  const center = new THREE.Vector3(0, islandHeight(0, 0), 0);
  const centerColor = grassColor(0, 0);

  for (let seg = 0; seg < SEGS; seg += 1) {
    const a = vertex(1, seg);
    const b = vertex(1, (seg + 1) % SEGS);
    const ca = colorOf(a);
    pushVertex(data, center, centerColor);
    pushVertex(data, b, ca.clone().lerp(centerColor, 0.25));
    pushVertex(data, a, ca);
  }
  for (let ring = 1; ring < RINGS; ring += 1) {
    for (let seg = 0; seg < SEGS; seg += 1) {
      const next = (seg + 1) % SEGS;
      const a = vertex(ring, seg);
      const b = vertex(ring, next);
      const c = vertex(ring + 1, seg);
      const d = vertex(ring + 1, next);
      const ca = colorOf(a);
      const cb = colorOf(b);
      const cc = colorOf(c);
      const cd = colorOf(d);
      pushVertex(data, a, ca);
      pushVertex(data, b, cb);
      pushVertex(data, c, cc);
      pushVertex(data, b, cb);
      pushVertex(data, d, cd);
      pushVertex(data, c, cc);
    }
  }
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    metalness: 0,
    flatShading: true,
  });
  const mesh = buildColoredMesh(data, material);
  mesh.receiveShadow = true;
  return mesh;
}

// ---------- Beach: slopes from the grass rim down through the waterline ----------

const SAND_TOP = new THREE.Color('#f2d190');
const SAND_MID = new THREE.Color('#e6bc72');
const SAND_LOW = new THREE.Color('#d5a25c');
const WET_SAND = new THREE.Color('#9c7648');
const UNDER_SAND = new THREE.Color('#c2a172');

function buildBeach(sandMap: THREE.CanvasTexture): THREE.Mesh {
  const rng = mulberry32(23);
  const data: MeshData = { positions: [], colors: [], uvs: [] };
  const STEPS = 7;
  const SEGS = SEGMENTS;

  const vertex = (step: number, seg: number): THREE.Vector3 => {
    const angle = (seg / SEGS) * Math.PI * 2;
    const t = step / STEPS;
    const edge = outlineRadius(angle);
    const width = beachWidth(angle);
    // Organic ripple in the coast line and small sand ridges
    const r = edge - 0.03 + t * (width + 0.03) + Math.sin(angle * 9 + t * 2.4) * 0.06 * t;
    const ridge = Math.sin(angle * 15 + t * 26) * 0.012 * Math.sin(t * Math.PI);
    const y = beachHeightAt(t) + ridge;
    return new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r);
  };
  const colorAt = (step: number, seg: number): THREE.Color => {
    const angle = (seg / SEGS) * Math.PI * 2;
    const t = step / STEPS;
    const y = beachHeightAt(t);
    const c = new THREE.Color();
    if (t < 0.3) c.copy(SAND_TOP).lerp(SAND_MID, t / 0.3);
    else c.copy(SAND_MID).lerp(SAND_LOW, (t - 0.3) / 0.7);
    // Damp sand where the water reaches it, and sand under shallow water
    const wet = 1 - jsSmoothstep(SEA_Y + 0.02, SEA_Y + 0.24, y);
    if (y < SEA_Y) {
      c.copy(UNDER_SAND).lerp(WET_SAND, 0.35);
    } else {
      c.lerp(WET_SAND, wet * 0.86);
    }
    const ripple = 0.035 * Math.sin(angle * 12 + t * 16);
    const hsl = { h: 0, s: 0, l: 0 };
    c.getHSL(hsl);
    return c.setHSL(hsl.h, hsl.s, clamp01(hsl.l + ripple + (rng() - 0.5) * 0.025));
  };

  for (let step = 0; step < STEPS; step += 1) {
    for (let seg = 0; seg < SEGS; seg += 1) {
      const next = (seg + 1) % SEGS;
      const a = vertex(step, seg);
      const b = vertex(step, next);
      const c = vertex(step + 1, seg);
      const d = vertex(step + 1, next);
      const ca = colorAt(step, seg);
      const cb = colorAt(step, next);
      const cc = colorAt(step + 1, seg);
      const cd = colorAt(step + 1, next);
      const uA = (seg / SEGS) * 34;
      const uB = (next / SEGS) * 34;
      const v0 = (step / STEPS) * 2.4;
      const v1 = ((step + 1) / STEPS) * 2.4;
      pushVertex(data, a, ca, [uA, v0]);
      pushVertex(data, b, cb, [uB, v0]);
      pushVertex(data, c, cc, [uA, v1]);
      pushVertex(data, b, cb, [uB, v0]);
      pushVertex(data, d, cd, [uB, v1]);
      pushVertex(data, c, cc, [uA, v1]);
    }
  }
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: sandMap,
    bumpMap: sandMap,
    bumpScale: 0.6,
    roughness: 0.97,
    metalness: 0,
    flatShading: true,
  });
  const mesh = buildColoredMesh(data, material);
  mesh.receiveShadow = true;
  return mesh;
}

/** Thin glossy layer over the damp sand strip that the sea washes. */
function buildWetSheen(): THREE.Mesh {
  const data: MeshData = { positions: [], colors: [] };
  const SEGS = SEGMENTS;
  const STEPS = 3;
  const tStart = (-(SEA_Y + 0.2)) / -BEACH_DROP; // start of the damp band
  const tEnd = (-(SEA_Y - 0.02)) / -BEACH_DROP; // just past the waterline
  const point = (step: number, seg: number): THREE.Vector3 => {
    const angle = (seg / SEGS) * Math.PI * 2;
    const t = tStart + (step / STEPS) * (tEnd - tStart);
    const r = outlineRadius(angle) - 0.03 + t * (beachWidth(angle) + 0.03);
    return new THREE.Vector3(Math.cos(angle) * r, beachHeightAt(t) + 0.022, Math.sin(angle) * r);
  };
  const color = new THREE.Color('#ffffff');
  for (let step = 0; step < STEPS; step += 1) {
    for (let seg = 0; seg < SEGS; seg += 1) {
      const next = (seg + 1) % SEGS;
      const a = point(step, seg);
      const b = point(step, next);
      const c = point(step + 1, seg);
      const d = point(step + 1, next);
      pushVertex(data, a, color);
      pushVertex(data, b, color);
      pushVertex(data, c, color);
      pushVertex(data, b, color);
      pushVertex(data, d, color);
      pushVertex(data, c, color);
    }
  }
  const material = new THREE.MeshStandardMaterial({
    color: '#8a6c4c',
    vertexColors: true,
    roughness: 0.24,
    metalness: 0.05,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    flatShading: true,
  });
  const mesh = buildColoredMesh(data, material);
  mesh.receiveShadow = true;
  mesh.renderOrder = 1;
  return mesh;
}

/** Sandy sea bed under the shallow water: shows through the clear water near the shore. */
function buildShelf(sandMap: THREE.CanvasTexture): THREE.Mesh {
  const data: MeshData = { positions: [], colors: [], uvs: [] };
  const SEGS = SEGMENTS;
  const RINGS = 7;
  const shallowSand = new THREE.Color('#d8bd8c');
  const midSand = new THREE.Color('#8fb9a0');
  const deepSand = new THREE.Color('#4d8f95');

  const vertex = (ring: number, seg: number): THREE.Vector3 => {
    const angle = (seg / SEGS) * Math.PI * 2;
    const t = ring / RINGS;
    const r = beachOuterRadius(angle) + t * SHELF_WIDTH + Math.sin(angle * 11 + t * 3) * 0.12 * t;
    const y = beachHeightAt(1) - SHELF_DEPTH * Math.pow(t, 1.15);
    return new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r);
  };
  const colorAt = (ring: number): THREE.Color => {
    const t = ring / RINGS;
    const c = new THREE.Color();
    if (t < 0.35) c.copy(shallowSand).lerp(midSand, t / 0.35);
    else c.copy(midSand).lerp(deepSand, (t - 0.35) / 0.65);
    return c;
  };

  for (let ring = 0; ring < RINGS; ring += 1) {
    for (let seg = 0; seg < SEGS; seg += 1) {
      const next = (seg + 1) % SEGS;
      const a = vertex(ring, seg);
      const b = vertex(ring, next);
      const c = vertex(ring + 1, seg);
      const d = vertex(ring + 1, next);
      const ca = colorAt(ring);
      const cb = colorAt(ring + 1);
      const uA = (seg / SEGS) * 40;
      const uB = (next / SEGS) * 40;
      const v0 = (ring / RINGS) * 4;
      const v1 = ((ring + 1) / RINGS) * 4;
      pushVertex(data, a, ca, [uA, v0]);
      pushVertex(data, b, ca, [uB, v0]);
      pushVertex(data, c, cb, [uA, v1]);
      pushVertex(data, b, ca, [uB, v0]);
      pushVertex(data, d, cb, [uB, v1]);
      pushVertex(data, c, cb, [uA, v1]);
    }
  }
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: sandMap,
    roughness: 0.96,
    metalness: 0,
    flatShading: true,
  });
  const mesh = buildColoredMesh(data, material);
  mesh.receiveShadow = true;
  return mesh;
}

// ---------- Ocean: animated shader water with waves, reflections and shoreline foam ----------

const OCEAN_VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uSeaY;

varying vec3 vWorldPos;
varying float vWaveH;

float outlineR(float a) {
  return 14.2 + 0.75 * sin(a * 2.0 + 0.7) + 0.5 * sin(a * 3.0 + 1.9) + 0.28 * sin(a * 5.0 + 0.2) + 0.16 * sin(a * 7.0 + 2.8);
}
float beachW(float a) {
  return 2.1 + 0.75 * sin(a * 3.0 + 0.9) + 0.35 * sin(a * 5.0 + 2.2) + 0.2 * sin(a * 8.0 + 0.4) + 0.15 * sin(a * 11.0 + 1.7);
}
float waterlineR(float a) {
  return outlineR(a) + beachW(a) * ${WATERLINE_T.toFixed(6)};
}

// Low swells: also used in the fragment shader for the normal, so normal and shape agree.
float lowWaves(vec2 p, float t, out vec2 grad) {
  float h = 0.0;
  grad = vec2(0.0);
  vec2 k;
  float a, ph;

  k = vec2(0.24, 0.10); a = 0.18; ph = dot(k, p) - t * 1.05;
  h += a * sin(ph); grad += a * k * cos(ph);

  k = vec2(-0.13, 0.27); a = 0.11; ph = dot(k, p) - t * 1.35 + 1.3;
  h += a * sin(ph); grad += a * k * cos(ph);

  k = vec2(0.33, -0.26); a = 0.07; ph = dot(k, p) - t * 1.8 + 2.4;
  h += a * sin(ph); grad += a * k * cos(ph);

  return h;
}

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float ang = atan(wp.z, wp.x);
  float shoreDist = length(wp.xz) - waterlineR(ang);
  // Waves slow down and shrink in shallow water near the beach
  float swell = mix(0.14, 1.0, smoothstep(0.0, 16.0, shoreDist));
  vec2 grad;
  float h = lowWaves(wp.xz, uTime, grad) * swell;
  wp.y = uSeaY + h;
  vWorldPos = wp.xyz;
  vWaveH = h;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const OCEAN_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform float uSeaY;
uniform vec3 uSunDir;
uniform vec3 uShallowColor;
uniform vec3 uMidColor;
uniform vec3 uDeepColor;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyZenith;
uniform vec3 uSunColor;
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;

varying vec3 vWorldPos;
varying float vWaveH;

float outlineR(float a) {
  return 14.2 + 0.75 * sin(a * 2.0 + 0.7) + 0.5 * sin(a * 3.0 + 1.9) + 0.28 * sin(a * 5.0 + 0.2) + 0.16 * sin(a * 7.0 + 2.8);
}
float beachW(float a) {
  return 2.1 + 0.75 * sin(a * 3.0 + 0.9) + 0.35 * sin(a * 5.0 + 2.2) + 0.2 * sin(a * 8.0 + 0.4) + 0.15 * sin(a * 11.0 + 1.7);
}
float waterlineR(float a) {
  return outlineR(a) + beachW(a) * ${WATERLINE_T.toFixed(6)};
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

float lowWaves(vec2 p, float t, out vec2 grad) {
  float h = 0.0;
  grad = vec2(0.0);
  vec2 k;
  float a, ph;

  k = vec2(0.24, 0.10); a = 0.18; ph = dot(k, p) - t * 1.05;
  h += a * sin(ph); grad += a * k * cos(ph);

  k = vec2(-0.13, 0.27); a = 0.11; ph = dot(k, p) - t * 1.35 + 1.3;
  h += a * sin(ph); grad += a * k * cos(ph);

  k = vec2(0.33, -0.26); a = 0.07; ph = dot(k, p) - t * 1.8 + 2.4;
  h += a * sin(ph); grad += a * k * cos(ph);

  return h;
}

// Small wind waves: change the normal only, so the surface has fine moving detail.
vec2 detailWaves(vec2 p, float t) {
  vec2 g = vec2(0.0);
  vec2 k;
  float a, ph;

  k = vec2(0.85, 0.55); a = 0.026; ph = dot(k, p) - t * 2.6 + 0.4;
  g += a * k * cos(ph);

  k = vec2(-0.72, 1.05); a = 0.017; ph = dot(k, p) - t * 3.1 + 1.8;
  g += a * k * cos(ph);

  k = vec2(1.55, -1.15); a = 0.009; ph = dot(k, p) - t * 3.9 + 3.1;
  g += a * k * cos(ph);

  return g;
}

void main() {
  vec2 p = vWorldPos.xz;
  float ang = atan(p.y, p.x);
  float r = length(p);
  float shoreDist = r - waterlineR(ang);
  float distCam = distance(cameraPosition, vWorldPos);

  // ----- Surface normal -----
  float swell = mix(0.14, 1.0, smoothstep(0.0, 16.0, shoreDist));
  vec2 gLow;
  lowWaves(p, uTime, gLow);
  gLow *= swell;

  float detailFade = 1.0 - smoothstep(35.0, 130.0, distCam);
  vec2 g = gLow * 2.2 + detailWaves(p, uTime) * (2.7 * detailFade);

  // Soft organic choppiness from noise (finite differences)
  vec2 np = p * 0.55 + vec2(uTime * 0.16, -uTime * 0.09);
  float e = 0.18;
  float n0 = fbm(np);
  float nx = fbm(np + vec2(e, 0.0));
  float nz = fbm(np + vec2(0.0, e));
  g += vec2(nx - n0, nz - n0) / e * 0.15 * (0.35 + 0.65 * detailFade);

  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);
  fresnel = clamp(fresnel, 0.0, 1.0);

  // ----- Water body colour by depth -----
  float depthIn = smoothstep(-0.3, 14.0, shoreDist);
  vec3 water = mix(uShallowColor, uMidColor, smoothstep(0.0, 7.0, shoreDist));
  water = mix(water, uDeepColor, smoothstep(7.0, 34.0, shoreDist));

  // Slow colour patches and brighter crests (subsurface light)
  float colourPatch = fbm(p * 0.055 + vec2(uTime * 0.01, -uTime * 0.006));
  water = mix(water, mix(uMidColor, uShallowColor, 0.22), smoothstep(0.42, 0.72, colourPatch) * 0.32);
  water += uShallowColor * 0.12 * smoothstep(-0.03, 0.24, vWaveH) * (0.5 + 0.5 * depthIn);
  // Light sand under very shallow water makes it a little paler
  water = mix(water, uShallowColor * 0.92 + vec3(0.10, 0.10, 0.04), (1.0 - smoothstep(0.0, 2.2, shoreDist)) * 0.28);

  // ----- Sky reflection, clouds and sun light -----
  vec3 R = reflect(-V, N);
  float ry = clamp(R.y, 0.0, 1.0);
  vec3 sky = mix(uSkyHorizon, uSkyZenith, pow(ry, 0.6));
  vec2 cloudUV = R.xz / max(R.y + 0.4, 0.22) * 0.42 + vec2(uTime * 0.006, 0.0);
  float cloud = fbm(cloudUV * 1.1);
  sky = mix(sky, vec3(1.0, 1.0, 1.0), smoothstep(0.5, 0.82, cloud) * 0.12 * (1.0 - smoothstep(0.3, 0.78, ry)));

  vec3 H = normalize(uSunDir + V);
  float nh = max(dot(N, H), 0.0);
  float sunSpec = pow(nh, 320.0) * 3.6 + pow(nh, 42.0) * 0.28;
  // Small glittering highlights near the camera
  float glitterNoise = vnoise(p * 3.1 + vec2(uTime * 0.6, -uTime * 0.4));
  float glitter = pow(nh, 90.0) * smoothstep(0.62, 0.9, glitterNoise) * 1.8 * (1.0 - smoothstep(55.0, 150.0, distCam));

  vec3 col = mix(water, sky, fresnel);
  col += uSunColor * (sunSpec + glitter);

  // ----- Foam near the shore and on wave crests -----
  float n1 = fbm(p * 0.72 + vec2(uTime * 0.14, -uTime * 0.08));
  float n2 = fbm(p * 2.35 + vec2(-uTime * 0.26, uTime * 0.11));

  // Swash band that washes over the wet sand
  float swash = sin(uTime * 0.95 + n1 * 5.0) * 0.3;
  float bandWidth = 1.35 + swash;
  float shoreBand = 1.0 - smoothstep(0.0, bandWidth, shoreDist);
  float lace = smoothstep(0.37, 0.63, n1 * 0.55 + n2 * 0.45 + shoreBand * 0.26);
  float foam = shoreBand * lace * 0.95;

  // A soft second line of foam that rolls in behind the shoreline
  float linePhase = sin(shoreDist * 1.65 - uTime * 1.2 + n1 * 3.2);
  float lineMask = smoothstep(0.8, 0.98, linePhase) * smoothstep(0.35, 1.0, shoreDist) * (1.0 - smoothstep(2.4, 4.0, shoreDist));
  foam = max(foam, lineMask * smoothstep(0.4, 0.66, n2) * 0.78);

  // Small white caps on the highest crests, far from the beach
  float crestMask = smoothstep(0.2, 0.36, vWaveH + (n2 - 0.45) * 0.1) * smoothstep(5.0, 14.0, shoreDist);
  foam = max(foam, crestMask * smoothstep(0.44, 0.7, n1) * 0.55);
  foam = clamp(foam, 0.0, 0.95);

  vec3 foamColor = vec3(0.94, 0.99, 1.0);
  col = mix(col, foamColor, foam);

  // ----- Transparency: clear near the beach, deep blue further out -----
  float alpha = mix(0.38, 0.95, smoothstep(0.0, 6.0, shoreDist));
  alpha = mix(alpha, 0.985, smoothstep(10.0, 34.0, shoreDist));
  alpha = max(alpha, foam);

  // ----- Horizon haze: far water blends into the sky colour -----
  float fogT = smoothstep(uFogNear, uFogFar, distCam);
  col = mix(col, uFogColor, fogT);
  alpha = mix(alpha, 1.0, fogT);

  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`;

function buildOcean(): {
  mesh: THREE.Mesh;
  update(time: number): void;
} {
  const SEGS = 180;
  const radii: number[] = [];
  for (let r = 1.5; r < 24; r += 1.5) radii.push(r);
  for (let r = 24; r < 80; r += 3.5) radii.push(r);
  for (let r = 80; r < 200; r += 8) radii.push(r);
  for (let r = 200; r <= 360; r += 20) radii.push(r);

  const positions: number[] = [];
  const indices: number[] = [];
  const ringCount = radii.length;
  for (let ring = 0; ring < ringCount; ring += 1) {
    const r = radii[ring]!;
    for (let seg = 0; seg < SEGS; seg += 1) {
      const angle = (seg / SEGS) * Math.PI * 2;
      positions.push(Math.cos(angle) * r, 0, Math.sin(angle) * r);
    }
  }
  for (let ring = 0; ring < ringCount - 1; ring += 1) {
    for (let seg = 0; seg < SEGS; seg += 1) {
      const next = (seg + 1) % SEGS;
      const a = ring * SEGS + seg;
      const b = ring * SEGS + next;
      const c = (ring + 1) * SEGS + seg;
      const d = (ring + 1) * SEGS + next;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, SEA_Y, 0), 370);

  const uniforms = {
    uTime: { value: 0 },
    uSeaY: { value: SEA_Y },
    uSunDir: { value: new THREE.Vector3(18, 32, 15).normalize() },
    uShallowColor: { value: new THREE.Color('#39d8d2') },
    uMidColor: { value: new THREE.Color('#0e88c6') },
    uDeepColor: { value: new THREE.Color('#0a4a8e') },
    uSkyHorizon: { value: new THREE.Color('#b8efff') },
    uSkyZenith: { value: new THREE.Color('#3aa9f0') },
    uSunColor: { value: new THREE.Color('#fff2cf').multiplyScalar(1.35) },
    uFogColor: { value: new THREE.Color('#b8efff') },
    uFogNear: { value: 105 },
    uFogFar: { value: 320 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: OCEAN_VERTEX_SHADER,
    fragmentShader: OCEAN_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;

  return {
    mesh,
    update(time: number) {
      uniforms.uTime.value = time;
    },
  };
}

// ---------- Rocks at the waterline, rock headlands and hill outcrops ----------

function buildRocks(): THREE.Group {
  const group = new THREE.Group();
  const rng = mulberry32(53);
  const materials = [
    new THREE.MeshStandardMaterial({ color: '#c2bcae', roughness: 0.95, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: '#a8a79d', roughness: 0.95, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: '#8e9590', roughness: 0.95, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: '#b49a78', roughness: 0.95, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: '#77695f', roughness: 0.95, flatShading: true }),
  ];

  // Small boulders half in the water along the shoreline
  for (let i = 0; i < 34; i += 1) {
    const angle = (i / 34) * Math.PI * 2 + rng() * 0.2;
    const r = waterlineRadius(angle) + rng() * 1.5 - 0.35;
    const size = 0.32 + rng() * 0.55;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), materials[Math.floor(rng() * 4)]!);
    rock.position.set(Math.cos(angle) * r, SEA_Y + size * 0.12, Math.sin(angle) * r);
    rock.rotation.set(rng() * 2, rng() * 2, rng() * 2);
    rock.scale.set(1.2 + rng() * 0.35, 0.72 + rng() * 0.4, 1.1);
    rock.castShadow = true;
    group.add(rock);
  }

  // Layered rock headlands: two places where the beach gives way to a small cliff.
  const headlandAngles = [-0.62, 2.86];
  for (const center of headlandAngles) {
    for (let i = 0; i < 11; i += 1) {
      const t = i / 10;
      const angle = center + (t - 0.5) * 0.42;
      const innerToOuter = (i % 3) / 2; // three rows: on the sand, at the waterline, in the water
      const r = outlineRadius(angle) + beachWidth(angle) * (0.45 + innerToOuter * 0.34) + rng() * 0.25;
      const baseY = beachHeightAt(0.45 + innerToOuter * 0.3);
      const h = 0.65 + rng() * 0.75 - innerToOuter * 0.25;
      const width = 0.65 + rng() * 0.55;
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(width, 0),
        materials[(i % 3) + (innerToOuter > 0.6 ? 2 : 0)]!,
      );
      rock.position.set(Math.cos(angle) * r, baseY + h * 0.32, Math.sin(angle) * r);
      rock.scale.set(1.25, h / width, 1.05);
      rock.rotation.set((rng() - 0.5) * 0.3, rng() * Math.PI, (rng() - 0.5) * 0.3);
      rock.castShadow = true;
      rock.receiveShadow = true;
      group.add(rock);
    }
  }

  // Layered rock outcrop on the west hill slope (rock-to-grass transition on land)
  const slabMats = [materials[1]!, materials[3]!, materials[2]!, materials[4]!];
  const slabs: [number, number, number, number, number][] = [
    [-5.6, -3.1, 1.25, 0.42, -0.6],
    [-5.15, -3.45, 1.0, 0.36, 0.4],
    [-4.75, -3.75, 0.72, 0.34, -0.2],
    [-5.9, -4.4, 0.85, 0.3, 0.9],
    [-6.25, -2.5, 0.66, 0.3, 0.1],
    [-4.55, -2.65, 0.52, 0.24, 1.4],
  ];
  slabs.forEach(([x, z, radius, height, rot], index) => {
    const slab = new THREE.Mesh(new THREE.DodecahedronGeometry(radius, 0), slabMats[index % slabMats.length]!);
    slab.position.set(x, islandHeight(x, z) + height * 0.32, z);
    slab.scale.set(1.25, height / radius, 1.0);
    slab.rotation.set(0.12 * Math.sin(index), rot, 0.1 * Math.cos(index * 2));
    slab.castShadow = true;
    slab.receiveShadow = true;
    group.add(slab);
  });

  return group;
}

// ---------- River, pond and waterfall ----------

function buildRiver(): {
  group: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  foam: THREE.Mesh[];
  material: THREE.MeshStandardMaterial;
  pondMaterial: THREE.MeshStandardMaterial;
  pondY: number;
} {
  const group = new THREE.Group();
  const points = RIVER_POINTS.map(([x, z]) => new THREE.Vector3(x, islandHeight(x, z) + 0.12, z));
  // The river runs over the beach and pours into the sea at the waterline.
  const endAngle = RIVER_END_ANGLE;
  const landR = outlineRadius(endAngle);
  const width = beachWidth(endAngle);
  const outerT = Math.min(1, (-(SEA_Y + 0.12)) / BEACH_DROP);
  points.push(
    new THREE.Vector3(Math.cos(endAngle) * (landR + width * 0.28), beachHeightAt(0.28) + 0.08, Math.sin(endAngle) * (landR + width * 0.28)),
    new THREE.Vector3(Math.cos(endAngle) * (landR + width * 0.5), beachHeightAt(0.5) + 0.06, Math.sin(endAngle) * (landR + width * 0.5)),
    new THREE.Vector3(Math.cos(endAngle) * (landR + width * outerT + 0.05), SEA_Y + 0.02, Math.sin(endAngle) * (landR + width * outerT + 0.05)),
  );
  const curve = new THREE.CatmullRomCurve3(points);
  const SAMPLES = 30;
  const left: THREE.Vector3[] = [];
  const right: THREE.Vector3[] = [];
  for (let i = 0; i <= SAMPLES; i += 1) {
    const t = i / SAMPLES;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const halfWidth = 0.72 - t * 0.26;
    left.push(p.clone().addScaledVector(side, halfWidth));
    right.push(p.clone().addScaledVector(side, -halfWidth));
  }
  const data: MeshData = { positions: [], colors: [] };
  const waterEdge = new THREE.Color('#7fe6ff');
  const waterMid = new THREE.Color('#3fc6f7');
  for (let i = 0; i < SAMPLES; i += 1) {
    const a = left[i]!;
    const b = right[i]!;
    const c = left[i + 1]!;
    const d = right[i + 1]!;
    pushVertex(data, a, waterEdge);
    pushVertex(data, b, waterEdge);
    pushVertex(data, c, waterMid);
    pushVertex(data, b, waterEdge);
    pushVertex(data, d, waterEdge);
    pushVertex(data, c, waterMid);
  }
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    color: '#ffffff',
    emissive: '#1b7fd0',
    emissiveIntensity: 0.4,
    roughness: 0.15,
    metalness: 0.08,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide,
  });
  const ribbon = buildColoredMesh(data, material);
  ribbon.receiveShadow = true;
  group.add(ribbon);

  // Source pond with a sandy bank and a stone rim
  const pondMaterial = material.clone();
  pondMaterial.vertexColors = false;
  pondMaterial.color.set('#45cffb');
  const pondY = islandHeight(RIVER_START[0], RIVER_START[1]) + 0.15;
  const bank = new THREE.Mesh(
    new THREE.CircleGeometry(1.78, 22),
    new THREE.MeshStandardMaterial({ color: '#e9d3a0', roughness: 0.95, flatShading: true }),
  );
  bank.rotation.x = -Math.PI / 2;
  bank.position.set(RIVER_START[0], pondY - 0.035, RIVER_START[1]);
  bank.receiveShadow = true;
  group.add(bank);
  const pond = new THREE.Mesh(new THREE.CircleGeometry(1.46, 22), pondMaterial);
  pond.rotation.x = -Math.PI / 2;
  pond.position.set(RIVER_START[0], pondY, RIVER_START[1]);
  pond.receiveShadow = true;
  group.add(pond);

  // White foam marks that flow downstream
  const foamMaterial = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85 });
  const foam: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i += 1) {
    const mark = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), foamMaterial);
    mark.scale.set(1.4, 0.3, 0.8);
    group.add(mark);
    foam.push(mark);
  }
  return { group, curve, foam, material, pondMaterial, pondY };
}

function createWaterfallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is not available for the waterfall texture.');
  const gradient = ctx.createLinearGradient(0, 0, 0, 128);
  gradient.addColorStop(0, '#b9f2ff');
  gradient.addColorStop(0.45, '#5fd0ff');
  gradient.addColorStop(1, '#e6fbff');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 128);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 10; i += 1) {
    const x = (i * 29) % 60;
    const w = 2 + (i % 3);
    const h = 30 + ((i * 37) % 60);
    ctx.fillRect(x, (i * 23) % 128, w, h);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1.6);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createWaterfall(edge: THREE.Vector3, angle: number): {
  group: THREE.Group;
  mist: { mesh: THREE.Mesh; base: THREE.Vector3; phase: number }[];
  texture: THREE.CanvasTexture;
} {
  const group = new THREE.Group();
  const height = Math.max(0.9, edge.y - SEA_Y + 0.55);
  const width = 1.3;
  const geometry = new THREE.PlaneGeometry(width, height, 2, 10);
  geometry.translate(0, -height / 2, 0);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i);
    const t = Math.max(0, Math.min(1, -y / height));
    position.setZ(i, Math.pow(t, 1.25) * (0.55 + t * 0.35));
    position.setX(i, position.getX(i) * (0.82 + t * 0.34));
  }
  geometry.computeVertexNormals();
  const texture = createWaterfallTexture();
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity: 0.95,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const sheet = new THREE.Mesh(geometry, material);
  // Local +Z points away from the centre, so the water falls outward over the beach.
  sheet.rotation.y = Math.atan2(Math.cos(angle), Math.sin(angle));
  sheet.position.set(edge.x, edge.y + 0.18, edge.z);
  group.add(sheet);

  // Mist where the waterfall touches the sea
  const mistMaterial = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85, toneMapped: false });
  const mist: { mesh: THREE.Mesh; base: THREE.Vector3; phase: number }[] = [];
  const outX = Math.cos(angle);
  const outZ = Math.sin(angle);
  const waterR = waterlineRadius(angle);
  for (let i = 0; i < 7; i += 1) {
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34 + (i % 3) * 0.15, 1), mistMaterial);
    const radial = waterR + 0.35 + (i % 3) * 0.34;
    const base = new THREE.Vector3(
      outX * radial + Math.sin(i * 2.3) * 0.5,
      SEA_Y + 0.22 + (i % 2) * 0.2,
      outZ * radial + Math.cos(i * 1.7) * 0.5,
    );
    mesh.position.copy(base);
    group.add(mesh);
    mist.push({ mesh, base, phase: i * 1.3 });
  }
  return { group, mist, texture };
}

// ---------- Floating rocks and a small sailboat ----------

function createFloatingRocks(): { group: THREE.Group; rocks: { group: THREE.Group; baseY: number; phase: number }[] } {
  const group = new THREE.Group();
  const rocks: { group: THREE.Group; baseY: number; phase: number }[] = [];
  const spots: [number, number, number, number][] = [
    [-24.5, 5.6, 7.5, 1.15],
    [23.5, 4.8, -10.5, 0.95],
    [10.5, 6.2, 21.5, 0.75],
    [-12.5, 5.2, -22.0, 0.85],
  ];
  const rockMat = new THREE.MeshStandardMaterial({ color: '#9a7a58', roughness: 0.95, flatShading: true });
  const rockDark = new THREE.MeshStandardMaterial({ color: '#7f6350', roughness: 0.95, flatShading: true });
  const grassMat = new THREE.MeshStandardMaterial({ color: '#6ad24c', roughness: 0.95, flatShading: true });
  for (const [x, y, z, scale] of spots) {
    const rock = new THREE.Group();
    const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), rockMat);
    body.scale.set(scale, scale * 1.35, scale);
    body.position.y = -0.55 * scale;
    body.castShadow = true;
    const under = new THREE.Mesh(new THREE.ConeGeometry(0.62 * scale, 1.1 * scale, 7), rockDark);
    under.rotation.x = Math.PI;
    under.position.y = -1.5 * scale;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.78 * scale, 0.66 * scale, 0.22 * scale, 9), grassMat);
    top.position.y = 0.74 * scale;
    top.receiveShadow = true;
    rock.add(body, under, top);
    // A tiny pine on the largest floating rock
    if (scale > 0.8) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.4, 6), new THREE.MeshStandardMaterial({ color: '#8a5a33', roughness: 0.9, flatShading: true }));
      trunk.position.set(0.1, 1.0 * scale, 0);
      const coneA = new THREE.Mesh(new THREE.ConeGeometry(0.38 * scale, 0.7 * scale, 7), new THREE.MeshStandardMaterial({ color: '#3fa33c', roughness: 0.9, flatShading: true }));
      coneA.position.set(0.1, 1.5 * scale, 0);
      const coneB = new THREE.Mesh(new THREE.ConeGeometry(0.27 * scale, 0.55 * scale, 7), new THREE.MeshStandardMaterial({ color: '#69d14e', roughness: 0.9, flatShading: true }));
      coneB.position.set(0.1, 1.95 * scale, 0);
      coneA.castShadow = true;
      rock.add(trunk, coneA, coneB);
    }
    rock.position.set(x, y, z);
    group.add(rock);
    rocks.push({ group: rock, baseY: y, phase: x * 0.3 });
  }
  return { group, rocks };
}

function createSailboat(): { group: THREE.Group; baseY: number } {
  const group = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.34, 2.0, 6, 1, false, 0, Math.PI),
    new THREE.MeshStandardMaterial({ color: '#c9483c', roughness: 0.7, flatShading: true }),
  );
  hull.rotation.z = Math.PI / 2;
  hull.rotation.y = Math.PI / 2;
  hull.scale.set(1, 1, 0.62);
  hull.position.y = 0.2;
  hull.castShadow = true;
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.1, 0.62),
    new THREE.MeshStandardMaterial({ color: '#f4e3c0', roughness: 0.8, flatShading: true }),
  );
  deck.position.y = 0.28;
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.055, 1.75, 6),
    new THREE.MeshStandardMaterial({ color: '#8a5a33', roughness: 0.8, flatShading: true }),
  );
  mast.position.set(0.1, 1.15, 0);
  const sailShape = new THREE.Shape();
  sailShape.moveTo(0, 0);
  sailShape.lineTo(0, 1.45);
  sailShape.lineTo(0.95, 0.08);
  sailShape.closePath();
  const sail = new THREE.Mesh(
    new THREE.ShapeGeometry(sailShape),
    new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85, side: THREE.DoubleSide, flatShading: true }),
  );
  sail.position.set(0.16, 0.45, 0.02);
  const smallSail = new THREE.Mesh(
    new THREE.ShapeGeometry(sailShape),
    new THREE.MeshStandardMaterial({ color: '#ffd23f', roughness: 0.85, side: THREE.DoubleSide, flatShading: true }),
  );
  smallSail.scale.set(0.55, 0.7, 0.55);
  smallSail.position.set(0.04, 0.5, -0.02);
  smallSail.rotation.y = Math.PI;
  group.add(hull, deck, mast, sail, smallSail);
  group.scale.setScalar(1.15);
  // Deeper water, a little out from the pier
  group.position.set(8.6, SEA_Y + 0.02, 20.4);
  group.rotation.y = 0.55;
  return { group, baseY: SEA_Y + 0.02 };
}

function createPier(): THREE.Group {
  const group = new THREE.Group();
  const rng = mulberry32(71);
  const wood = new THREE.MeshStandardMaterial({ color: '#b5793f', roughness: 0.85, flatShading: true });
  const woodDark = new THREE.MeshStandardMaterial({ color: '#8a5a31', roughness: 0.9, flatShading: true });
  const deckY = (x: number, z: number): number => {
    const angle = Math.atan2(z, x);
    const r = Math.hypot(x, z);
    const edge = outlineRadius(angle);
    let ground: number;
    if (r <= edge) ground = islandHeight(x, z);
    else ground = beachHeightAt(Math.min(1, (r - edge) / beachWidth(angle)));
    // The pier deck stays just above the water once it reaches the sea
    return Math.max(ground, SEA_Y + 0.34) + 0.08;
  };
  for (let i = 0; i < 12; i += 1) {
    const z = 13.2 + i * 0.62;
    const y = deckY(0, z);
    const plank = new THREE.Mesh(new THREE.BoxGeometry(1.75 + (rng() - 0.5) * 0.12, 0.11, 0.5), i % 3 === 0 ? woodDark : wood);
    plank.position.set((rng() - 0.5) * 0.08, y - i * 0.008, z);
    plank.rotation.y = (rng() - 0.5) * 0.05;
    plank.castShadow = true;
    plank.receiveShadow = true;
    group.add(plank);
  }
  for (const z of [14.2, 16.6, 19.0]) {
    const topY = deckY(0, z);
    for (const x of [-0.86, 0.86]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 2.9, 6), woodDark);
      post.position.set(x, topY - 1.35, z);
      post.castShadow = true;
      group.add(post);
    }
  }
  return group;
}

// ---------- Assemble the island ----------

export interface IslandPiece {
  group: THREE.Group;
  /** Grass top mesh. Used to find the ground point under the pointer. */
  pickGround: THREE.Mesh;
  waterfallPoint: THREE.Vector3;
  update(dt: number, time: number): void;
}

export function createIsland(): IslandPiece {
  const group = new THREE.Group();

  const sandMap = createSandTexture();
  const grassTop = buildGrassTop();
  group.add(grassTop);
  group.add(buildBeach(sandMap));
  group.add(buildWetSheen());
  group.add(buildShelf(sandMap));
  group.add(buildRocks());

  const ocean = buildOcean();
  group.add(ocean.mesh);

  const river = buildRiver();
  group.add(river.group);

  // The waterfall starts where the river reaches the rim and drops into the sea.
  const landR = outlineRadius(RIVER_END_ANGLE);
  const edge = new THREE.Vector3(
    Math.cos(RIVER_END_ANGLE) * (landR - 0.15),
    islandHeight(Math.cos(RIVER_END_ANGLE) * (landR - 0.15), Math.sin(RIVER_END_ANGLE) * (landR - 0.15)) + 0.1,
    Math.sin(RIVER_END_ANGLE) * (landR - 0.15),
  );
  const waterfall = createWaterfall(edge, RIVER_END_ANGLE);
  group.add(waterfall.group);

  const floating = createFloatingRocks();
  group.add(floating.group);

  const sailboat = createSailboat();
  group.add(sailboat.group);
  group.add(createPier());

  // A few rocks at the pond edge
  const pondRockMat = new THREE.MeshStandardMaterial({ color: '#a9a196', roughness: 0.95, flatShading: true });
  for (const [dx, dz, size] of [[-1.65, 0.6, 0.3], [1.55, -0.65, 0.24], [1.0, 1.35, 0.19], [-1.0, -1.3, 0.17]] as [number, number, number][]) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), pondRockMat);
    rock.position.set(RIVER_START[0] + dx, islandHeight(RIVER_START[0] + dx, RIVER_START[1] + dz) + size * 0.4, RIVER_START[1] + dz);
    rock.castShadow = true;
    group.add(rock);
  }

  // Pond ripples and lily pads
  const pondRipples: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i += 1) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.8, 0.92, 26),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(RIVER_START[0], river.pondY + 0.02, RIVER_START[1]);
    group.add(ring);
    pondRipples.push(ring);
  }
  const lilyMat = new THREE.MeshStandardMaterial({ color: '#3fb65a', roughness: 0.7, flatShading: true });
  const lilyFlowerMat = new THREE.MeshStandardMaterial({ color: '#ff9ec4', roughness: 0.6, flatShading: true });
  for (const [dx, dz, r] of [[0.86, 0.34, 0.26], [-0.72, 0.72, 0.2]] as [number, number, number][]) {
    const lily = new THREE.Mesh(new THREE.CircleGeometry(r, 8), lilyMat);
    lily.rotation.x = -Math.PI / 2;
    lily.position.set(RIVER_START[0] + dx, river.pondY + 0.025, RIVER_START[1] + dz);
    group.add(lily);
    const flower = new THREE.Mesh(new THREE.IcosahedronGeometry(r * 0.32, 0), lilyFlowerMat);
    flower.position.set(RIVER_START[0] + dx + r * 0.3, river.pondY + 0.07, RIVER_START[1] + dz + r * 0.2);
    group.add(flower);
  }

  const waterfallPoint = new THREE.Vector3(edge.x, edge.y - 1, edge.z);

  return {
    group,
    pickGround: grassTop,
    waterfallPoint,
    update(dt: number, time: number) {
      waterfall.texture.offset.y -= dt * 1.15;
      ocean.update(time);

      for (let i = 0; i < river.foam.length; i += 1) {
        const mark = river.foam[i]!;
        const t = (time * 0.07 + i / river.foam.length) % 1;
        const point = river.curve.getPointAt(t);
        mark.position.set(
          point.x + Math.sin(i * 2.1 + time * 0.6) * 0.2,
          point.y + 0.06,
          point.z + Math.cos(i * 1.7 + time * 0.5) * 0.2,
        );
      }

      for (const puff of waterfall.mist) {
        const s = 1 + Math.sin(time * 1.6 + puff.phase) * 0.16;
        puff.mesh.scale.set(s * 1.2, s * 0.8, s);
        puff.mesh.position.set(
          puff.base.x + Math.sin(time * 0.9 + puff.phase) * 0.18,
          puff.base.y + Math.sin(time * 1.3 + puff.phase) * 0.2,
          puff.base.z + Math.cos(time * 0.8 + puff.phase) * 0.18,
        );
      }

      for (const rock of floating.rocks) {
        rock.group.position.y = rock.baseY + Math.sin(time * 0.7 + rock.phase) * 0.35;
        rock.group.rotation.y = time * 0.08 + rock.phase;
      }

      sailboat.group.position.y = sailboat.baseY + Math.sin(time * 1.1) * 0.11;
      sailboat.group.rotation.z = Math.sin(time * 0.9) * 0.06;
      sailboat.group.rotation.x = Math.cos(time * 0.8) * 0.045;

      // Subtle water shimmer and soft ripples on the pond
      const shimmer = 0.36 + Math.sin(time * 1.3) * 0.1;
      river.material.emissiveIntensity = shimmer;
      river.pondMaterial.emissiveIntensity = shimmer + 0.05;
      for (let i = 0; i < pondRipples.length; i += 1) {
        const t = (time * 0.28 + i / pondRipples.length) % 1;
        const ring = pondRipples[i]!;
        ring.scale.setScalar(0.3 + t * 1.25);
        (ring.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - t);
      }
    },
  };
}
