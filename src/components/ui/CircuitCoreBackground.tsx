import { useEffect, useRef } from 'react';

/**
 * "Circuit Core" hero animation.
 * A processor die sits behind the headline; PCB-style traces fan out from its pins
 * (straight, 45-degree bend, straight, pad) and data packets travel along them.
 * The die sends a pulse ring outward every few seconds, pads flash when a packet lands,
 * and the board tilts a few pixels with the pointer.
 *
 * Colours follow the Danlogics design system: teal = systems/data, indigo = identity.
 * No action blue (that is reserved for clickable things) and no lime (reserved for proof).
 *
 * Reduced motion: one static frame, no loop. Pauses when off-screen or the tab is hidden.
 */

type Pt = { x: number; y: number };
type Trace = { pts: Pt[]; cum: number[]; len: number; pad: Pt; padGlow: number; layer: 0 | 1 };
type Packet = { t: Trace; d: number; speed: number; dir: 1 | -1; hue: 'teal' | 'indigo' };

// Palettes per theme. Light mode draws with darker inks and normal blending (additive glow vanishes on white).
const PALETTES = {
  dark: { teal: '77, 179, 230', hot: '170, 225, 255', indigo: '124, 122, 230', bg: '5, 11, 24', blend: 'lighter' as GlobalCompositeOperation, ink: 1 },
  light: { teal: '15, 99, 149', hot: '15, 99, 149', indigo: '55, 54, 132', bg: '247, 249, 252', blend: 'source-over' as GlobalCompositeOperation, ink: 1.35 },
};
let TEAL = PALETTES.dark.teal, TEAL_HOT = PALETTES.dark.hot, INDIGO = PALETTES.dark.indigo, CANVAS_BG = PALETTES.dark.bg;
let BLEND: GlobalCompositeOperation = 'lighter', INK = 1;
function applyPalette() {
  const p = document.documentElement.classList.contains('dark') ? PALETTES.dark : PALETTES.light;
  TEAL = p.teal; TEAL_HOT = p.hot; INDIGO = p.indigo; CANVAS_BG = p.bg; BLEND = p.blend; INK = p.ink;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeTrace(pts: Pt[], layer: 0 | 1): Trace {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  return { pts, cum, len: cum[cum.length - 1], pad: pts[pts.length - 1], padGlow: 0, layer };
}

function pointAt(t: Trace, d: number): Pt {
  const dd = Math.max(0, Math.min(t.len, d));
  let i = 1;
  while (i < t.cum.length - 1 && t.cum[i] < dd) i++;
  const a = t.pts[i - 1], b = t.pts[i];
  const seg = t.cum[i] - t.cum[i - 1] || 1;
  const k = (dd - t.cum[i - 1]) / seg;
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
}

export function CircuitCoreBackground({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0, H = 0, dpr = 1, G = 24;
    let chip = { x: 0, y: 0, w: 0, h: 0 };
    let traces: Trace[] = [];
    let packets: Packet[] = [];
    let layers: HTMLCanvasElement[] = [];
    let raf = 0, last = 0, running = false, visible = true;
    let pulse = 0; // seconds since last die pulse
    const bootStart = performance.now(); // power-on: the board lights up outward from the die
    const BOOT_MS = 2200;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const build = () => {
      applyPalette();
      const rect = canvas.getBoundingClientRect();
      W = Math.max(1, rect.width); H = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      G = W < 640 ? 20 : 24;

      const rnd = mulberry32(20261208);
      const cols = Math.ceil(W / G) + 2, rows = Math.ceil(H / G) + 2;
      const used = new Uint8Array(cols * rows);
      const cell = (x: number, y: number) => {
        const c = Math.round(x / G), r = Math.round(y / G);
        return c < 0 || r < 0 || c >= cols || r >= rows ? -1 : r * cols + c;
      };

      // The die: centred behind the headline, snapped to the grid.
      const cw = Math.round(Math.min(W * (W < 640 ? 0.62 : 0.42), 600) / G) * G;
      const ch = Math.round(Math.min(cw * 0.46, H * 0.3) / G) * G;
      const cx = Math.round((W / 2 - cw / 2) / G) * G;
      const cy = Math.round((H * 0.47 - ch / 2) / G) * G;
      chip = { x: cx, y: cy, w: cw, h: ch };
      for (let x = cx; x <= cx + cw; x += G)
        for (let y = cy; y <= cy + ch; y += G) { const i = cell(x, y); if (i >= 0) used[i] = 1; }

      traces = [];
      const ccx = cx + cw / 2, ccy = cy + ch / 2;
      const route = (sx: number, sy: number, ox: number, oy: number) => {
        // ox/oy: outward unit direction; fan sideways away from the die centre
        const side = ox === 0 ? Math.sign(sx - ccx) || 1 : Math.sign(sy - ccy) || 1;
        const dx2 = ox === 0 ? side : ox, dy2 = oy === 0 ? side : oy;
        const legs: [number, number, number][] = [
          [ox, oy, 1 + Math.floor(rnd() * 3)],
          [dx2, dy2, 1 + Math.floor(rnd() * 4)],
          [ox, oy, 3 + Math.floor(rnd() * 14)],
        ];
        if (rnd() < 0.45) legs.push([dx2, dy2, 1 + Math.floor(rnd() * 3)], [ox, oy, 2 + Math.floor(rnd() * 10)]);
        const pts: Pt[] = [{ x: sx, y: sy }];
        let x = sx, y = sy;
        outer: for (const [dx, dy, n] of legs) {
          let moved = false;
          for (let s = 0; s < n; s++) {
            const nx = x + dx * G, ny = y + dy * G;
            if (nx < -G || ny < -G || nx > W + G || ny > H + G) { if (moved) pts.push({ x, y }); break outer; }
            const i = cell(nx, ny);
            if (i < 0 || used[i]) { if (moved) pts.push({ x, y }); break outer; }
            used[i] = 1; x = nx; y = ny; moved = true;
          }
          if (moved) pts.push({ x, y });
        }
        if (pts.length >= 2 && Math.hypot(x - sx, y - sy) > G * 2.5) traces.push(makeTrace(pts, 0));
      };
      const step = G;
      for (let x = cx + step; x < cx + cw; x += step) { if (rnd() < 0.8) route(x, cy, 0, -1); if (rnd() < 0.8) route(x, cy + ch, 0, 1); }
      for (let y = cy + step; y < cy + ch; y += step) { if (rnd() < 0.9) route(cx, y, -1, 0); if (rnd() < 0.9) route(cx + cw, y, 1, 0); }

      // Far layer: long horizontal buses with short jogs, in indigo.
      const buses = Math.round(H / (G * 3.2));
      for (let b = 0; b < buses; b++) {
        let y = Math.round((rnd() * H) / G) * G, x = -G;
        const pts: Pt[] = [{ x, y }];
        while (x < W + G) {
          x += G * (4 + Math.floor(rnd() * 10));
          pts.push({ x, y });
          if (rnd() < 0.5) { const j = (rnd() < 0.5 ? -1 : 1) * G; x += G; y += j; pts.push({ x, y }); }
        }
        traces.push(makeTrace(pts, 1));
      }

      // Pre-render the static board for each layer.
      layers = [0, 1].map((layer) => {
        const off = document.createElement('canvas');
        off.width = canvas.width; off.height = canvas.height;
        const o = off.getContext('2d')!;
        o.scale(dpr, dpr);
        o.lineCap = 'round'; o.lineJoin = 'round';
        if (layer === 1) {
          // dot grid
          o.fillStyle = `rgba(${TEAL}, ${0.07 * INK})`;
          for (let x = 0; x <= W; x += G) for (let y = 0; y <= H; y += G) o.fillRect(x - 0.5, y - 0.5, 1, 1);
        }
        for (const t of traces) {
          if (t.layer !== layer) continue;
          o.strokeStyle = layer === 0 ? `rgba(${TEAL}, ${0.26 * INK})` : `rgba(${INDIGO}, ${0.14 * INK})`;
          o.lineWidth = layer === 0 ? 1.25 : 1;
          o.beginPath(); o.moveTo(t.pts[0].x, t.pts[0].y);
          for (const p of t.pts.slice(1)) o.lineTo(p.x, p.y);
          o.stroke();
          if (layer === 0) {
            o.strokeStyle = `rgba(${TEAL}, ${0.45 * INK})`; o.lineWidth = 1.25;
            o.beginPath(); o.arc(t.pad.x, t.pad.y, 3, 0, Math.PI * 2); o.stroke();
          }
        }
        if (layer === 0) {
          // the die: package outline, inner die, pin stubs
          const { x, y, w, h } = chip;
          o.strokeStyle = `rgba(${TEAL}, 0.22)`; o.lineWidth = 1.25;
          o.beginPath(); o.roundRect(x, y, w, h, 10); o.stroke();
          o.strokeStyle = `rgba(${INDIGO}, 0.22)`;
          o.beginPath(); o.roundRect(x + G, y + G * 0.75, w - G * 2, h - G * 1.5, 6); o.stroke();
          o.fillStyle = `rgba(${TEAL}, 0.35)`;
          for (let px = x + G; px < x + w; px += G) { o.fillRect(px - 1, y - 4, 2, 4); o.fillRect(px - 1, y + h, 2, 4); }
          for (let py = y + G; py < y + h; py += G) { o.fillRect(x - 4, py - 1, 4, 2); o.fillRect(x + w, py - 1, 4, 2); }
          // corner fiducial
          o.beginPath(); o.arc(x + 12, y + 12, 2.5, 0, Math.PI * 2); o.fill();
        }
        return off;
      });

      // Packets
      const near = traces.filter((t) => t.layer === 0), far = traces.filter((t) => t.layer === 1);
      const count = Math.round(Math.min(60, (W * H) / 20000));
      packets = [];
      const spawn = (): Packet | null => {
        const isFar = Math.random() < 0.2 && far.length;
        const pool = isFar ? far : near;
        if (!pool.length) return null;
        const t = pool[Math.floor(Math.random() * pool.length)];
        const dir: 1 | -1 = isFar ? (Math.random() < 0.5 ? 1 : -1) : Math.random() < 0.72 ? 1 : -1;
        return { t, dir, d: dir === 1 ? 0 : t.len, speed: (isFar ? 30 : 50) + Math.random() * 60, hue: isFar ? 'indigo' : 'teal' };
      };
      for (let i = 0; i < count; i++) { const p = spawn(); if (p) { p.d = Math.random() * p.t.len; packets.push(p); } }
      (packets as unknown as { spawn: typeof spawn }).spawn = spawn;
    };

    const draw = (dt: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);
      const off = [{ x: pointer.x * 10, y: pointer.y * 8 }, { x: pointer.x * 4, y: pointer.y * 3 }];

      const boot = reduce ? 1 : Math.min(1, (performance.now() - bootStart) / BOOT_MS);
      const eb = 1 - Math.pow(1 - boot, 3);
      const bcx = chip.x + chip.w / 2, bcy = chip.y + chip.h / 2;
      const reach = eb * Math.hypot(Math.max(bcx, W - bcx), Math.max(bcy, H - bcy)) * 1.05;

      ctx.save(); ctx.globalAlpha = Math.min(1, boot * 1.4); ctx.setTransform(1, 0, 0, 1, off[1].x * dpr, off[1].y * dpr); ctx.drawImage(layers[1], 0, 0); ctx.restore();
      ctx.save();
      if (boot < 1) { ctx.beginPath(); ctx.arc(bcx + off[0].x, bcy + off[0].y, Math.max(1, reach), 0, Math.PI * 2); ctx.clip(); }
      ctx.setTransform(1, 0, 0, 1, off[0].x * dpr, off[0].y * dpr); ctx.drawImage(layers[0], 0, 0); ctx.restore();
      if (boot < 1) {
        // the power-on wavefront
        ctx.strokeStyle = `rgba(${TEAL}, ${0.35 * (1 - boot)})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bcx + off[0].x, bcy + off[0].y, Math.max(1, reach), 0, Math.PI * 2); ctx.stroke();
      }

      ctx.globalCompositeOperation = BLEND;
      // die pulse ring
      pulse += dt;
      if (pulse > 5) pulse = 0;
      const k = pulse / 5;
      const { x, y, w, h } = chip;
      const grow = k * Math.min(W, H) * 0.22;
      ctx.strokeStyle = `rgba(${TEAL}, ${0.3 * (1 - k) * (1 - k)})`; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(x - grow + off[0].x, y - grow * 0.55 + off[0].y, w + grow * 2, h + grow * 1.1, 10 + grow * 0.3); ctx.stroke();
      // die breathing glow
      const breathe = 0.5 + 0.5 * Math.sin(performance.now() / 1400);
      ctx.strokeStyle = `rgba(${TEAL}, ${0.1 + 0.12 * breathe})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(x + off[0].x, y + off[0].y, w, h, 10); ctx.stroke();

      // packets with trails
      const spawn = (packets as unknown as { spawn: () => Packet | null }).spawn;
      for (let i = 0; i < packets.length && boot > 0.55; i++) {
        const p = packets[i];
        p.d += p.speed * dt * p.dir;
        const o = p.t.layer === 0 ? off[0] : off[1];
        if (p.d > p.t.len || p.d < 0) {
          if (p.dir === 1 && p.t.layer === 0) p.t.padGlow = 1;
          const n = spawn();
          if (n) packets[i] = n;
          continue;
        }
        const rgb = p.hue === 'teal' ? TEAL : INDIGO;
        const trail = p.t.layer === 0 ? 70 : 50;
        for (let s = 0; s < 10; s++) {
          const q = pointAt(p.t, p.d - p.dir * (trail * s) / 10);
          ctx.fillStyle = `rgba(${rgb}, ${0.45 * (1 - s / 10)})`;
          ctx.beginPath(); ctx.arc(q.x + o.x, q.y + o.y, 1.6 * (1 - s / 14), 0, Math.PI * 2); ctx.fill();
        }
        const head = pointAt(p.t, p.d);
        const g = ctx.createRadialGradient(head.x + o.x, head.y + o.y, 0, head.x + o.x, head.y + o.y, 10);
        g.addColorStop(0, `rgba(${p.hue === 'teal' ? TEAL_HOT : INDIGO}, 0.9)`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(head.x + o.x, head.y + o.y, 10, 0, Math.PI * 2); ctx.fill();
      }
      // pad flashes
      for (const t of traces) {
        if (t.padGlow <= 0.01) continue;
        const px = t.pad.x + off[0].x, py = t.pad.y + off[0].y;
        const r = 4 + (1 - t.padGlow) * 10;
        ctx.strokeStyle = `rgba(${TEAL_HOT}, ${0.6 * t.padGlow})`; ctx.lineWidth = 1.25;
        ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = `rgba(${TEAL}, ${0.7 * t.padGlow})`;
        ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
        t.padGlow -= dt * 1.1;
      }
      // slow scan line (dark mode only: on a light ground it reads as a grey stripe)
      if (BLEND === 'lighter') {
      const sy = ((performance.now() / 15000) % 1) * (H + 200) - 100;
      const sg = ctx.createLinearGradient(0, sy - 80, 0, sy + 2);
      sg.addColorStop(0, `rgba(${TEAL}, 0)`); sg.addColorStop(1, `rgba(${TEAL}, 0.05)`);
      ctx.fillStyle = sg; ctx.fillRect(0, sy - 80, W, 82);
      }
      ctx.globalCompositeOperation = 'source-over';

      // keep the headline area calm
      const v = ctx.createRadialGradient(W / 2, H * 0.47, 0, W / 2, H * 0.47, Math.max(W, H) * 0.42);
      v.addColorStop(0, `rgba(${CANVAS_BG}, 0.55)`); v.addColorStop(1, `rgba(${CANVAS_BG}, 0)`);
      ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (running || reduce || !visible || document.hidden) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    build();
    draw(0);
    start();

    const ro = new ResizeObserver(() => { build(); draw(0); });
    ro.observe(canvas);
    const mo = new MutationObserver(() => { build(); draw(0); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduce) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      stop(); ro.disconnect(); io.disconnect(); mo.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
}
