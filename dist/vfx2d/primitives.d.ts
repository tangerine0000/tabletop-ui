import type { BurstOptions, Vfx2DState } from "./types";
export declare const MAX_PARTICLES = 320;
export declare const CONFETTI_COLORS: string[];
export declare function rand(min: number, max: number): number;
export declare function buildJaggedBolt(x0: number, y0: number, x1: number, y1: number, segments?: number, jitter?: number): Array<[number, number]>;
export declare function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number): void;
export declare function swapRemove<T>(arr: T[], i: number): void;
export declare function createEmptyVfx2DState(): Vfx2DState;
export declare function createSpawnBurst(state: Vfx2DState, scale: number): (x: number, y: number, count: number, opts: BurstOptions) => void;
//# sourceMappingURL=primitives.d.ts.map