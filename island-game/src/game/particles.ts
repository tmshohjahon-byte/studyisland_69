import * as THREE from 'three';

export type BurstKind = 'dust' | 'sparkle' | 'confetti';

interface Particle {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
  spin: number;
  active: boolean;
}

interface BurstConfig {
  count: number;
  colors: string[];
  speed: number;
  up: number;
  gravity: number;
  life: number;
  scale: number;
}

const CONFIG: Record<BurstKind, BurstConfig> = {
  dust: { count: 14, colors: ['#f3e7cf', '#e2d0ac', '#fff6e2'], speed: 1.9, up: 1.5, gravity: -2.2, life: 0.75, scale: 1.1 },
  sparkle: { count: 24, colors: ['#ffd23f', '#fff2a8', '#ffb62e', '#ffffff'], speed: 3.2, up: 2.9, gravity: -4.5, life: 0.95, scale: 0.85 },
  confetti: { count: 44, colors: ['#ef5a45', '#4b8df5', '#2ec4b6', '#ffd23f', '#ff93b6', '#ffffff'], speed: 4.4, up: 4.2, gravity: -5, life: 1.5, scale: 1 },
};

/** Small pooled particles for build dust, sparkles and level-up confetti. */
export class ParticleSystem {
  readonly group = new THREE.Group();
  private readonly particles: Particle[] = [];
  private cursor = 0;
  private readonly maxParticles = 170;
  private readonly puffGeo = new THREE.IcosahedronGeometry(0.11, 0);
  private readonly shardGeo = new THREE.BoxGeometry(0.17, 0.17, 0.04);

  constructor() {
    for (let i = 0; i < this.maxParticles; i += 1) {
      const mesh = new THREE.Mesh(
        this.puffGeo,
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }),
      );
      mesh.visible = false;
      this.group.add(mesh);
      this.particles.push({
        mesh,
        velocity: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
        gravity: 0,
        spin: 0,
        active: false,
      });
    }
  }

  burst(position: THREE.Vector3, kind: BurstKind): void {
    const config = CONFIG[kind];
    for (let n = 0; n < config.count; n += 1) {
      const p = this.nextFree();
      const mesh = p.mesh;
      mesh.geometry = kind === 'confetti' ? this.shardGeo : this.puffGeo;
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.color.set(config.colors[n % config.colors.length]!);
      material.opacity = 1;
      mesh.visible = true;
      mesh.position.copy(position);
      const angle = Math.random() * Math.PI * 2;
      const speed = config.speed * (0.45 + Math.random() * 0.75);
      p.velocity.set(Math.cos(angle) * speed, config.up * (0.5 + Math.random() * 0.8), Math.sin(angle) * speed);
      p.maxLife = config.life * (0.7 + Math.random() * 0.5);
      p.life = p.maxLife;
      p.gravity = config.gravity;
      p.spin = (Math.random() - 0.5) * 10;
      mesh.scale.setScalar(config.scale * (0.7 + Math.random() * 0.7));
      mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      p.active = true;
    }
  }

  update(dt: number): void {
    for (const p of this.particles) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      p.velocity.y += p.gravity * dt;
      p.mesh.position.addScaledVector(p.velocity, dt);
      p.mesh.rotation.x += p.spin * dt;
      p.mesh.rotation.y += p.spin * dt;
      const t = p.life / p.maxLife;
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = Math.min(1, t * 1.6);
    }
  }

  private nextFree(): Particle {
    for (let i = 0; i < this.maxParticles; i += 1) {
      const index = (this.cursor + i) % this.maxParticles;
      const candidate = this.particles[index]!;
      if (!candidate.active) {
        this.cursor = (index + 1) % this.maxParticles;
        return candidate;
      }
    }
    const oldest = this.particles[this.cursor]!;
    this.cursor = (this.cursor + 1) % this.maxParticles;
    return oldest;
  }
}
