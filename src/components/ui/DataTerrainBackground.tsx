import { useEffect, useRef } from 'react';

/**
 * "Data terrain" hero animation.
 * A wireframe landscape of flowing data waves seen in perspective. On load the lines rise
 * from a flat horizon (power-on), a few teal data points glide along the ridges, and the
 * horizon tilts slightly with the pointer.
 *
 * Colours follow the Danlogics design system: teal = data, indigo = identity accents.
 * Light mode draws darker inks with normal blending. Reduced motion: one static frame.
 * Pauses when off-screen or the tab is hidden.
 */

const PALETTES = {
  dark: { teal: '77, 179, 230', hot: '170, 225, 255', indigo: '124, 122, 230', bg: '5, 11, 24', blend: 'lighter' as GlobalCompositeOperation, ink: 1 },
  light: { teal: '15, 99, 149', hot: '15, 99, 149', indigo: '55, 54, 132', bg: '247, 249, 252', blend: 'source-over' as GlobalCompositeOperation, ink: 1.25 },
};

export function DataTerrainBackground({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0, H = 0, dpr = 1, rows = 30, cols = 72;
    let pal = PALETTES.dark;
    let raf = 0, running = false, visible = true;
    const start0 = performance.now();
    const BOOT_MS = 2400;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    // gliders: data points travelling along a ridge
    const gliders = Array.from({ length: 7 }, (_, i) => ({ row: 0.45 + (i % 4) * 0.12, u: Math.random(), v: 0.018 + Math.random() * 0.02, hue: i % 3 === 2 ? 'indigo' : 'teal' }));

    const readTheme = () => { pal = document.documentElement.classList.contains('dark') ? PALETTES.dark : PALETTES.light; };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      rows = W < 640 ? 22 : 30;
      cols = W < 640 ? 44 : 72;
    };

    // height of the terrain at (u across, z depth) and time t
    const heightAt = (u: number, z: number, r: number, t: number) =>
      Math.sin(u * 9 + t * 0.42 + r * 0.35) * Math.cos(u * 4 - t * 0.28) * (10 + z * 40)
      + Math.sin(u * 23 - t * 0.6 + r * 0.2) * (1.5 + z * 4);

    const draw = (now: number) => {
      const t = reduce ? 4 : (now - start0) / 1000;
      const boot = reduce ? 1 : Math.min(1, (now - start0) / BOOT_MS);
      const eb = 1 - Math.pow(1 - boot, 3);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const horizon = H * 0.34 + pointer.y * 10;
      const skew = pointer.x * 30;
      const project = (u: number, z: number, r: number) => {
        const py = horizon + Math.pow(z, 1.6) * H * 0.8;
        const x = W / 2 + (u - 0.5) * W * (0.4 + z * 2.2) + skew * z;
        const y = py - heightAt(u, z, r, t) * eb;
        return [x, y] as const;
      };

      ctx.lineJoin = 'round';
      for (let r = 0; r < rows; r++) {
        const z = r / rows;
        // rows appear from the horizon outward during the power-on
        const reveal = Math.max(0, Math.min(1, boot * (rows + 4) * 1.15 - r));
        if (reveal <= 0) continue;
        const accent = r % 5 === 0;
        ctx.strokeStyle = `rgba(${accent ? pal.indigo : pal.teal}, ${(0.09 + z * 0.5) * pal.ink * reveal})`;
        ctx.lineWidth = 0.6 + z;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const [x, y] = project(c / cols, z, r);
          if (c) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }

      // a few vertical "meridians" for structure
      if (boot > 0.4) {
        const a = Math.min(1, (boot - 0.4) / 0.6);
        for (let k = 1; k < 8; k++) {
          const u = k / 8;
          ctx.strokeStyle = `rgba(${pal.teal}, ${0.1 * pal.ink * a})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          for (let r = 0; r < rows; r++) {
            const [x, y] = project(u, r / rows, r);
            if (r) ctx.lineTo(x, y); else ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
      }

      // data points gliding along the ridges
      if (boot > 0.6) {
        ctx.globalCompositeOperation = pal.blend;
        const a = Math.min(1, (boot - 0.6) / 0.4);
        for (const g of gliders) {
          if (!reduce) g.u = (g.u + g.v * 0.016) % 1;
          const r = Math.round(g.row * rows);
          const [x, y] = project(g.u, r / rows, r);
          const rgb = g.hue === 'teal' ? pal.hot : pal.indigo;
          const rad = 6 + (r / rows) * 8;
          const grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
          grad.addColorStop(0, `rgba(${rgb}, ${0.9 * a})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
      }

      // keep the headline area calm
      const v = ctx.createRadialGradient(W / 2, H * 0.47, 0, W / 2, H * 0.47, Math.max(W, H) * 0.36);
      v.addColorStop(0, `rgba(${pal.bg}, 0.55)`);
      v.addColorStop(1, `rgba(${pal.bg}, 0)`);
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, W, H);
    };

    const loop = (now: number) => { draw(now); raf = requestAnimationFrame(loop); };
    const start = () => { if (running || reduce || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    readTheme(); size(); draw(performance.now()); start();

    const ro = new ResizeObserver(() => { size(); draw(performance.now()); });
    ro.observe(canvas);
    const mo = new MutationObserver(() => { readTheme(); draw(performance.now()); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop(); });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduce) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      stop(); ro.disconnect(); mo.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
}
