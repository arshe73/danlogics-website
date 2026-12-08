import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Site-wide interaction layer, mounted once per page by <Root>.
 * - Smooth (inertial) scrolling on desktop pointers, with anchor links offset for the fixed nav.
 * - Spotlight: cards (.glass-premium, .glass-morphism, .spotlight) get a soft teal light that follows the cursor.
 * - Magnetic: elements with [data-magnetic] lean a few pixels toward the cursor.
 * Everything is skipped when the visitor prefers reduced motion; spotlight/magnetic only run on fine pointers.
 */
export function Experience() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const cleanups: (() => void)[] = [];

    if (!reduce && fine) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -96 } });
      let raf = 0;
      const tick = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      document.documentElement.classList.add('lenis-on');
      cleanups.push(() => { cancelAnimationFrame(raf); lenis.destroy(); document.documentElement.classList.remove('lenis-on'); });
    }

    if (fine) {
      const SPOT = '.glass-premium, .glass-morphism, .spotlight';
      const onMove = (e: PointerEvent) => {
        const target = e.target as Element | null;
        const card = target?.closest?.(SPOT) as HTMLElement | null;
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        }
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      cleanups.push(() => window.removeEventListener('pointermove', onMove));
    }

    if (!reduce && fine) {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));
      els.forEach((el) => {
        el.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)';
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
          const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
          el.style.transform = `translate(${x}px, ${y}px)`;
        };
        const leave = () => { el.style.transform = ''; };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
      });
    }

    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
