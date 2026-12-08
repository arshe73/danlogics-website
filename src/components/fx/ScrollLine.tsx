import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * A process timeline whose teal line draws itself as the reader scrolls through it.
 * Children are the steps; each step should include a <TimelineDot /> at its left edge.
 */
export function ScrollLine({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  return (
    <div ref={ref} className={`relative pl-10 md:pl-14 ${className}`}>
      <div aria-hidden="true" className="absolute left-[7px] md:left-[11px] top-0 bottom-0 w-px bg-border" />
      <motion.div aria-hidden="true" style={{ scaleY }} className="absolute left-[7px] md:left-[11px] top-0 bottom-0 w-px bg-data origin-top" />
      {children}
    </div>
  );
}

export function TimelineDot() {
  return (
    <span aria-hidden="true" className="absolute -left-10 md:-left-14 top-11 ml-[3px] md:ml-[7px] w-[9px] h-[9px] rounded-full bg-background border-2 border-data" />
  );
}
