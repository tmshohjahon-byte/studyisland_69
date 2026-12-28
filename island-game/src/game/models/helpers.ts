import * as THREE from 'three';

/** Color palette shared by all island models. */
export const C = {
  cream: '#fff3df',
  plaster: '#f6e7cf',
  white: '#ffffff',
  stone: '#cfc7b8',
  stoneDark: '#a79d8c',
  stoneLight: '#ece4d6',
  wood: '#a9682f',
  woodDark: '#7c4a22',
  woodLight: '#c98a4b',
  roofRed: '#ef5a45',
  roofRedDark: '#c93f2f',
  roofBlue: '#4b8df5',
  roofBlueDark: '#3568c7',
  roofTeal: '#2ec4b6',
  roofTealDark: '#1d9c90',
  roofGold: '#ffc93c',
  gold: '#ffd23f',
  goldDark: '#e0a91b',
  window: '#ffe27a',
  water: '#3fc9ff',
  leaf: '#58c23c',
  leafDark: '#3f9e3a',
  leafLight: '#83de5b',
  trunk: '#8a5a33',
  soil: '#8a5a3a',
  metal: '#9fb0c4',
  silver: '#dfe7f0',
  red: '#e64c3c',
  pink: '#ff93b6',
  purple: '#a57cf0',
  orange: '#ff9d3b',
  dark: '#2d2b3a',
} as const;

export type Tick = (time: number, dt: number) => void;

/** Material settings for warm glowing windows and lanterns. */
export const WINDOW_GLOW: THREE.MeshStandardMaterialParameters = {
  emissive: '#ffd97a',
  emissiveIntensity: 0.9,
  roughness: 0.4,
};

export function mat(
  color: THREE.ColorRepresentation,
  options: THREE.MeshStandardMaterialParameters = {},
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.78,
    metalness: 0.03,
    flatShading: true,
    ...options,
  });
}

export function glowMat(color: THREE.ColorRepresentation, intensity = 1.1): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: intensity,
    roughness: 0.4,
    flatShading: true,
  });
}

function finish<T extends THREE.Mesh>(mesh: T): T {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function box(
  w: number,
  h: number,
  d: number,
  color: THREE.ColorRepresentation,
  x = 0,
  y = 0,
  z = 0,
  options?: THREE.MeshStandardMaterialParameters,
): THREE.Mesh {
  const mesh = finish(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, options)));
  mesh.position.set(x, y, z);
  return mesh;
}

export function cyl(
  rTop: number,
  rBottom: number,
  h: number,
  color: THREE.ColorRepresentation,
  x = 0,
  y = 0,
  z = 0,
  segments = 10,
  options?: THREE.MeshStandardMaterialParameters,
): THREE.Mesh {
  const mesh = finish(new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, segments), mat(color, options)));
  mesh.position.set(x, y, z);
  return mesh;
}

export function cone(
  radius: number,
  h: number,
  color: THREE.ColorRepresentation,
  x = 0,
  y = 0,
  z = 0,
  segments = 10,
  options?: THREE.MeshStandardMaterialParameters,
): THREE.Mesh {
  const mesh = finish(new THREE.Mesh(new THREE.ConeGeometry(radius, h, segments), mat(color, options)));
  mesh.position.set(x, y, z);
  return mesh;
}

export function ball(
  radius: number,
  color: THREE.ColorRepresentation,
  x = 0,
  y = 0,
  z = 0,
  detail = 0,
  options?: THREE.MeshStandardMaterialParameters,
): THREE.Mesh {
  const mesh = finish(new THREE.Mesh(new THREE.IcosahedronGeometry(radius, detail), mat(color, options)));
  mesh.position.set(x, y, z);
  return mesh;
}

export function rock(
  radius: number,
  color: THREE.ColorRepresentation,
  x = 0,
  y = 0,
  z = 0,
): THREE.Mesh {
  const mesh = finish(new THREE.Mesh(new THREE.DodecahedronGeometry(radius, 0), mat(color)));
  mesh.position.set(x, y, z);
  mesh.rotation.set(radius * 1.7, radius * 2.3, radius * 0.9);
  return mesh;
}

export function crystal(
  radius: number,
  color: THREE.ColorRepresentation,
  x = 0,
  y = 0,
  z = 0,
): THREE.Mesh {
  const mesh = finish(
    new THREE.Mesh(
      new THREE.OctahedronGeometry(radius, 0),
      mat(color, { emissive: color, emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.1 }),
    ),
  );
  mesh.position.set(x, y, z);
  mesh.scale.set(0.8, 1.4, 0.8);
  return mesh;
}

/** Triangular prism roof with the ridge along Z and the gable facing front and back. */
export function gable(
  width: number,
  depth: number,
  height: number,
  color: THREE.ColorRepresentation,
  x = 0,
  y = 0,
  z = 0,
  options?: THREE.MeshStandardMaterialParameters,
): THREE.Mesh {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(0, height);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geometry.translate(0, 0, -depth / 2);
  const mesh = finish(new THREE.Mesh(geometry, mat(color, options)));
  mesh.position.set(x, y, z);
  return mesh;
}

/** A pole with a cloth that waves. */
export function flag(
  color: THREE.ColorRepresentation,
  poleHeight = 0.9,
): { group: THREE.Group; wave: (time: number) => void } {
  const group = new THREE.Group();
  const pole = cyl(0.03, 0.035, poleHeight, '#f4f1e8', 0, poleHeight / 2, 0, 6);
  pole.castShadow = false;
  const cloth = box(0.44, 0.26, 0.04, color, 0.23, poleHeight - 0.15, 0);
  group.add(pole, cloth);
  return {
    group,
    wave: (time: number) => {
      cloth.rotation.y = Math.sin(time * 3.4) * 0.4;
      cloth.position.x = 0.23 + Math.sin(time * 2.2) * 0.025;
    },
  };
}
