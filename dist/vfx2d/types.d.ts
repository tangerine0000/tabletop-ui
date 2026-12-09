export type ParticleShape = "circle" | "star" | "confetti" | "coin" | "shard" | "smoke" | "ember";
export interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    gravity: number;
    drag: number;
    size: number;
    rot: number;
    vRot: number;
    alpha: number;
    age: number;
    life: number;
    color: string;
    shape: ParticleShape;
    additive?: boolean;
}
export interface Shockwave {
    x: number;
    y: number;
    r0: number;
    r1: number;
    width: number;
    color: string;
    age: number;
    life: number;
}
export interface LightningBolt {
    points: Array<[number, number]>;
    color: string;
    age: number;
    life: number;
    width: number;
}
export interface EnergyBeam {
    x0: number;
    y0: number;
    cx: number;
    cy: number;
    x1: number;
    y1: number;
    color: string;
    age: number;
    life: number;
    soft?: boolean;
}
export interface LightPillar {
    x: number;
    y: number;
    w: number;
    h: number;
    color: string;
    age: number;
    life: number;
}
export interface BurstOptions {
    colors: string[];
    shape: ParticleShape;
    speedMin?: number;
    speedMax?: number;
    sizeMin?: number;
    sizeMax?: number;
    gravity?: number;
    lifeMin?: number;
    lifeMax?: number;
    additive?: boolean;
}
export interface Vfx2DState {
    particles: Particle[];
    rings: Shockwave[];
    bolts: LightningBolt[];
    beams: EnergyBeam[];
    pillars: LightPillar[];
}
export interface Vfx2DSpawnContext {
    w: number;
    h: number;
    scale: number;
    state: Vfx2DState;
    toPx: (pct: [number, number]) => [number, number];
    spawnBurst: (x: number, y: number, count: number, opts: BurstOptions) => void;
    schedule: (delayMs: number, fn: () => void) => void;
}
//# sourceMappingURL=types.d.ts.map