import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from '@/lib/router';
import { NeuralFlowBackground } from '../ui/NeuralFlowBackground';
import { IMAGES } from '@/data/images';

const words = ['Scalable', 'Intelligent', 'Enterprise', 'Automated'];
const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 3000);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex items-center justify-center overflow-hidden transition-colors duration-500 noise-bg min-h-[80svh] sm:min-h-screen"
      style={{ backgroundColor: '#050B18' }}
    >
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img
          src={IMAGES.heroBackground}
          alt=""
          fetchPriority="high"
          className="w-full h-full object-cover object-center motion-reduce:!animate-none"
          style={{ animation: 'heroZoom 12s ease-in-out infinite alternate', minHeight: '100%', minWidth: '100%' }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(5, 11, 24, 0.72)' }} />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 65%, transparent 20%, rgba(5, 11, 24,0.92) 85%)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(circle at 50% 40%, rgba(77, 179, 230, 0.1) 0%, transparent 60%)' }}
        />
        <div
          className="absolute inset-0 sm:hidden"
          style={{ background: 'radial-gradient(ellipse at center, transparent 35%, rgba(5, 11, 24,0.95) 100%)' }}
        />
      </div>

      {!reduceMotion && <NeuralFlowBackground opacity={0.18} />}
      <div
        aria-hidden="true"
        className="absolute top-[5%] left-[5%] w-[35%] h-[35%] rounded-full pointer-events-none hidden md:block"
        style={{ background: 'rgba(77, 179, 230,0.06)', filter: 'blur(140px)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[5%] right-[5%] w-[35%] h-[35%] rounded-full pointer-events-none hidden md:block"
        style={{ background: 'rgba(77, 179, 230,0.04)', filter: 'blur(140px)' }}
      />
      <div
        aria-hidden="true"
        className="absolute top-[20%] left-[10%] w-[60%] h-[30%] rounded-full pointer-events-none sm:hidden"
        style={{ background: 'rgba(77, 179, 230,0.08)', filter: 'blur(100px)' }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div
          className="max-w-6xl mx-auto text-center flex flex-col items-center justify-center"
          style={{ paddingTop: 'clamp(96px, 18vh, 160px)', paddingBottom: 'clamp(80px, 14vh, 140px)' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full mb-5 sm:mb-8 md:mb-10"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' }}
          >
            <div className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </div>
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.35em] uppercase" style={{ color: 'rgba(255,255,255,0.8)' }}>
              The Architecture of Intelligence
            </span>
          </motion.div>

          {/* Screen readers get one stable heading; the rotating word is visual only */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="text-[clamp(2.6rem,10vw,7rem)] font-black tracking-tight leading-[1.05] mb-5 sm:mb-6 uppercase flex flex-col items-center gap-0"
          >
            <span className="sr-only">Engineering scalable, intelligent, enterprise-grade, automated systems</span>
            <span aria-hidden="true" style={{ color: '#ffffff', textShadow: '0 2px 32px rgba(0,0,0,0.6)' }}>
              Engineering
            </span>
            <span aria-hidden="true" className="relative overflow-hidden block" style={{ height: '1.1em', minWidth: '6ch' }}>
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[index]}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-110%', opacity: 0 }}
                  transition={{ duration: 1.2, ease }}
                  className="text-data text-glow-blue block"
                >
                  {words[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            className="text-xs sm:text-sm md:text-base font-bold tracking-[0.18em] sm:tracking-[0.28em] uppercase mb-8 sm:mb-10 md:mb-12 max-w-[90%] sm:max-w-none mx-auto leading-relaxed"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            AI Engineering, Hardware Innovation &amp; Scalable Software Development
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs mx-auto sm:max-w-none"
          >
            <Link
              to="/initialize"
              className="group relative w-full sm:w-auto px-7 py-3.5 bg-primary text-data-foreground font-bold rounded-xl transition-all duration-300 hover:shadow-[0_0_28px_rgba(37,99,255,0.55)] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <span className="text-xs uppercase tracking-widest">Let's Build Something</span>
              <ArrowRight aria-hidden="true" className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <a
              href="#capabilities"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', color: '#ffffff' }}
            >
              <span className="text-xs uppercase tracking-widest">Explore Services</span>
              <ChevronRight aria-hidden="true" className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
