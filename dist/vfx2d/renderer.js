import { drawStar, swapRemove } from "./primitives";
/**
 * Advances and renders one 2D VFX frame. Returns true if any entity remains active.
 */
export function renderVfx2DFrame(ctx, state, dt, cw, ch) {
    ctx.clearRect(0, 0, cw, ch);
    const { rings, pillars, beams, bolts, particles } = state;
    for (let i = rings.length - 1; i >= 0; i -= 1) {
        const r = rings[i];
        r.age += dt;
        if (r.age >= r.life) {
            swapRemove(rings, i);
            continue;
        }
        const t = r.age / r.life;
        const ease = 1 - Math.pow(1 - t, 3);
        const rad = r.r0 + (r.r1 - r.r0) * ease;
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.85;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = Math.max(1, r.width * (1 - t * 0.6));
        ctx.beginPath();
        ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }
    for (let i = pillars.length - 1; i >= 0; i -= 1) {
        const p = pillars[i];
        p.age += dt;
        if (p.age >= p.life) {
            swapRemove(pillars, i);
            continue;
        }
        const t = p.age / p.life;
        const grad = ctx.createLinearGradient(p.x, p.y, p.x, p.y - p.h);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = (1 - t) * 0.55;
        ctx.fillStyle = grad;
        ctx.fillRect(p.x - p.w * 0.5, p.y - p.h, p.w, p.h);
        ctx.restore();
    }
    for (let i = beams.length - 1; i >= 0; i -= 1) {
        const b = beams[i];
        b.age += dt;
        if (b.age >= b.life) {
            swapRemove(beams, i);
            continue;
        }
        const t = b.age / b.life;
        const alpha = Math.sin(t * Math.PI);
        ctx.save();
        ctx.globalCompositeOperation = b.soft ? "source-over" : "lighter";
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(b.x0, b.y0);
        ctx.quadraticCurveTo(b.cx, b.cy, b.x1, b.y1);
        ctx.globalAlpha = alpha * (b.soft ? 0.22 : 0.35);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.soft ? 8.5 : 12;
        ctx.stroke();
        ctx.globalAlpha = b.soft ? alpha * 0.68 : alpha;
        ctx.lineWidth = b.soft ? 3 : 4;
        ctx.stroke();
        const u = 1 - t;
        const hx = u * u * b.x0 + 2 * u * t * b.cx + t * t * b.x1;
        const hy = u * u * b.y0 + 2 * u * t * b.cy + t * t * b.y1;
        ctx.globalAlpha = b.soft ? alpha * 0.85 : alpha;
        ctx.fillStyle = b.soft ? "#fffbeb" : "#ffffff";
        ctx.beginPath();
        ctx.arc(hx, hy, b.soft ? 3.5 : 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    for (let i = bolts.length - 1; i >= 0; i -= 1) {
        const b = bolts[i];
        b.age += dt;
        if (b.age >= b.life) {
            swapRemove(bolts, i);
            continue;
        }
        const t = b.age / b.life;
        const alpha = 1 - t;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        b.points.forEach(([px, py], idx) => {
            if (idx === 0)
                ctx.moveTo(px, py);
            else
                ctx.lineTo(px, py);
        });
        ctx.globalAlpha = alpha * 0.35;
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.width * 4.5;
        ctx.stroke();
        ctx.globalAlpha = alpha;
        ctx.lineWidth = b.width * 2.2;
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = b.width;
        ctx.stroke();
        ctx.restore();
    }
    const defaultDrag = Math.pow(0.96, dt * 60);
    for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) {
            swapRemove(particles, i);
            continue;
        }
        const t = p.age / p.life;
        const drag = p.drag === 0.96 ? defaultDrag : Math.pow(p.drag, dt * 60);
        p.vx *= drag;
        p.vy = p.vy * drag + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;
        const alpha = p.alpha * (1 - Math.pow(t, 1.8));
        if (p.shape === "circle" || p.shape === "smoke" || p.shape === "ember") {
            ctx.globalCompositeOperation = p.additive ? "lighter" : "source-over";
            ctx.globalAlpha = p.shape === "smoke" ? (1 - t) * 0.38 : alpha;
            ctx.fillStyle = p.color;
            const radius = p.shape === "smoke" ? p.size * (1 + t * 1.6) : p.size * (1 - t * 0.3);
            ctx.beginPath();
            ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
            ctx.fill();
            continue;
        }
        ctx.save();
        if (p.additive)
            ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        if (p.shape === "star") {
            drawStar(ctx, p.x, p.y, p.size, p.rot);
        }
        else if (p.shape === "confetti") {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
        }
        else if (p.shape === "coin") {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.7, p.size * 0.48, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 1;
            ctx.stroke();
        }
        else if (p.shape === "shard") {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.beginPath();
            ctx.moveTo(-p.size, -p.size * 0.3);
            ctx.lineTo(p.size * 0.8, -p.size * 0.6);
            ctx.lineTo(p.size * 0.4, p.size * 0.8);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    return (rings.length > 0 ||
        pillars.length > 0 ||
        beams.length > 0 ||
        bolts.length > 0 ||
        particles.length > 0);
}
//# sourceMappingURL=renderer.js.map