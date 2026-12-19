// Hero animation: two orbiting black holes warping a spacetime grid.
{
    const c = document.getElementById('spacetime');
    const ctx = c.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1;

    const size = () => {
        dpr = window.devicePixelRatio || 1;
        w = c.clientWidth;
        h = c.clientHeight;
        c.width = w * dpr;
        c.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * (w > 800 ? 0.68 : 0.5);
        const cy = h * 0.42;
        const r = Math.min(w, h) * 0.16;
        const a = t * 0.0004;
        const holes = [
            { x: cx + r * Math.cos(a), y: cy + r * 0.45 * Math.sin(a), m: 1 },
            { x: cx - r * Math.cos(a), y: cy - r * 0.45 * Math.sin(a), m: 0.8 }
        ];
        const step = Math.max(26, w / 40);
        const warp = (x, y) => {
            let dx = 0, dy = 0;
            for (const b of holes) {
                const ex = b.x - x, ey = b.y - y;
                const d2 = ex * ex + ey * ey + 900;
                const k = (b.m * 5200) / d2;
                dx += ex * Math.min(k, 0.85);
                dy += ey * Math.min(k, 0.85);
            }
            return [x + dx, y + dy];
        };
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(95, 212, 224, 0.22)';
        for (let y = -step; y < h + step; y += step) {
            ctx.beginPath();
            for (let x = -step; x <= w + step; x += 8) {
                const [px, py] = warp(x, y);
                x < 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.stroke();
        }
        for (let x = -step; x < w + step; x += step) {
            ctx.beginPath();
            for (let y = -step; y <= h + step; y += 8) {
                const [px, py] = warp(x, y);
                y < 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.stroke();
        }
        for (const b of holes) {
            const g = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, 34 * b.m);
            g.addColorStop(0, 'rgba(0, 0, 0, 1)');
            g.addColorStop(0.55, 'rgba(0, 0, 0, 1)');
            g.addColorStop(0.7, 'rgba(255, 122, 69, 0.9)');
            g.addColorStop(1, 'rgba(255, 122, 69, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(b.x, b.y, 34 * b.m, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    const loop = (t) => {
        draw(t);
        requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => {
        size();
        if (still) draw(1200);
    });
    ro.observe(c);
    size();
    if (still) draw(1200); else requestAnimationFrame(loop);
}
