import type { BurstOptions, Particle, Vfx2DState } from "./types";

export const MAX_PARTICLES = 320;

export const CONFETTI_COLORS = [
  "#f59e0b",
  "#ef4444",
  "#10b981",
  "#3b82f6",
  "#a855f7",
  "#fde047",
];

export function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function buildJaggedBolt(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  segments = 7,
  jitter = 18
): Array<[number, number]> {
  const pts: Array<[number, number]> = [[x0, y0]];
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  for (let i = 1; i < segments; i += 1) {
    const t = i / segments;
    const offset = rand(-jitter, jitter) * (1 - Math.abs(t - 0.5) * 0.6);
    pts.push([x0 + dx * t + nx * offset, y0 + dy * t + ny * offset]);
  }
  pts.push([x1, y1]);
  return pts;
}

export function drawStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const ang = (i * Math.PI) / 5 - Math.PI / 2;
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function swapRemove<T>(arr: T[], i: number): void {
  const last = arr.length - 1;
  if (i !== last) arr[i] = arr[last];
  arr.pop();
}

export function createEmptyVfx2DState(): Vfx2DState {
  return {
    particles: [],
    rings: [],
    bolts: [],
    beams: [],
    pillars: [],
  };
}

export function createSpawnBurst(
  state: Vfx2DState,
  scale: number
): (x: number, y: number, count: number, opts: BurstOptions) => void {
  return (x, y, count, opts) => {
    const n = Math.max(1, Math.round(count * scale));
    const out: Particle[] = [];
    for (let i = 0; i < n; i += 1) {
      const ang = rand(0, Math.PI * 2);
      const spd = rand(opts.speedMin ?? 45, opts.speedMax ?? 160);
      out.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: opts.gravity ?? 220,
        drag: 0.96,
        size: rand(opts.sizeMin ?? 3, opts.sizeMax ?? 7),
        rot: rand(0, Math.PI * 2),
        vRot: rand(-8, 8),
        alpha: 1,
        age: 0,
        life: rand(opts.lifeMin ?? 0.45, opts.lifeMax ?? 0.85),
        color: opts.colors[i % opts.colors.length] ?? "#fbbf24",
        shape: opts.shape,
        additive: opts.additive,
      });
    }
    state.particles.push(...out);
    if (state.particles.length > MAX_PARTICLES) {
      state.particles.splice(0, state.particles.length - MAX_PARTICLES);
    }
  };
}
