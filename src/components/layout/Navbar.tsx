import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Link, useRouterState } from '@/lib/router';
import { cn } from '@/lib/utils';
import { IMAGES } from '@/data/images';

const navItems = [
  { name: 'capabilities', href: '/#capabilities' },
  { name: 'case studies', href: '/#work' },
  { name: 'our team', href: '/#who-we-are' },
  { name: 'insights', href: '/#blog' },
];

export function Navbar() {
  const { location } = useRouterState();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock page scroll, move focus in, close on Escape, return focus on close
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      menuButtonRef.current?.focus();
    };
  }, [isMobileMenuOpen]);

  // Over the dark home hero the bar can be transparent; elsewhere it stays solid so white text is always readable
  // In light mode the hero is light, so the dark bar stays solid there too
  // Watch the html class directly: the hero is light in light mode, so the bar must stay solid there
  const [isLight, setIsLight] = useState(false);
  useEffect(() => {
    const read = () => setIsLight(!document.documentElement.classList.contains('dark'));
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);
  const solid = isScrolled || location.pathname !== '/' || isLight;
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  const isCurrent = (href: string) => {
    const [path] = href.split('#');
    return path !== '/' && location.pathname === path;
  };

  return (
    <header>
      <nav
        aria-label="Main"
        className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-700', isScrolled ? 'py-2 md:py-4' : 'py-3 md:py-6')}
      >
        <div className="container mx-auto px-3 sm:px-4 md:px-6">
          <div
            className="relative flex items-center justify-between transition-all duration-700 px-3 sm:px-5 md:px-10 py-2.5 sm:py-3 md:py-4 rounded-xl md:rounded-2xl overflow-hidden"
            style={
              solid
                ? {
                    background: 'rgba(5, 11, 24, 0.85)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 4px 32px rgba(0,0,0,0.4)',
                  }
                : { background: 'transparent' }
            }
          >
            <Link to="/" className="relative z-10 flex-shrink-0 block" aria-label="Danlogics — home">
              <img
                src={IMAGES.logoWhite}
                alt=""
                width={160}
                height={32}
                style={{ height: '32px', width: 'auto', maxWidth: '150px' }}
                className="object-contain transition-transform duration-500 hover:scale-105 block"
              />
            </Link>

            {/* Desktop navigation */}
            <ul className="hidden lg:flex items-center gap-4 xl:gap-8 relative z-10 lg:mx-6">
              {navItems.map((item) => {
                const [to, hash] = item.href.split('#');
                return (
                  <li key={item.name}>
                    <Link
                      to={to}
                      hash={hash}
                      aria-current={isCurrent(item.href) ? 'page' : undefined}
                      className="text-xs xl:text-[13px] font-bold uppercase tracking-[0.12em] xl:tracking-[0.2em] transition-colors relative group whitespace-nowrap text-white/75 hover:text-white focus-visible:text-white"
                    >
                      {item.name}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary group-hover:w-full group-focus-visible:w-full transition-all duration-500"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="hidden lg:flex items-center gap-3 xl:gap-6 relative z-10">
              {mounted && (
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-all hover:scale-110"
                  style={{ border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)' }}
                  aria-label={themeLabel}
                >
                  {theme === 'dark' ? <Sun aria-hidden="true" className="w-5 h-5" /> : <Moon aria-hidden="true" className="w-5 h-5" />}
                </button>
              )}
              <Link
                to="/initialize"
                className="px-4 xl:px-7 py-3 bg-primary text-white text-xs font-bold tracking-[0.15em] xl:tracking-[0.3em] uppercase rounded-lg transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_hsla(220,100%,60%,0.3)] flex items-center gap-2 group whitespace-nowrap"
              >
                Let's Build Something
                <ArrowRight aria-hidden="true" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Mobile controls */}
            <div className="lg:hidden flex items-center gap-1 sm:gap-3 relative z-10">
              {mounted && (
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-colors"
                  style={{ color: 'rgba(255,255,255,0.75)' }}
                  aria-label={themeLabel}
                >
                  {theme === 'dark' ? <Sun aria-hidden="true" className="w-5 h-5" /> : <Moon aria-hidden="true" className="w-5 h-5" />}
                </button>
              )}
              <button
                ref={menuButtonRef}
                type="button"
                className="w-11 h-11 flex items-center justify-center transition-colors"
                style={{ color: 'rgba(255,255,255,0.85)' }}
                onClick={() => setIsMobileMenuOpen((open) => !open)}
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <Menu aria-hidden="true" className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-[60] lg:hidden overflow-y-auto"
            style={{ background: 'rgba(5, 11, 24, 0.97)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
          >
            <div className="flex items-center justify-between px-6 pt-5 pb-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} aria-label="Danlogics — home">
                <img src={IMAGES.logoWhite} alt="" style={{ height: '28px', width: 'auto', maxWidth: '120px' }} className="object-contain" />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.8)' }}
                aria-label="Close menu"
              >
                <X aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-6 max-w-lg mx-auto px-6 pt-8 pb-10">
              <span className="text-link font-bold uppercase tracking-[0.4em] text-xs mb-2" aria-hidden="true">
                Navigation
              </span>
              <ul className="flex flex-col gap-4">
                {navItems.map((item, i) => {
                  const [to, hash] = item.href.split('#');
                  return (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <Link
                        to={to}
                        hash={hash}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-3xl sm:text-4xl font-black uppercase tracking-tighter transition-colors flex items-center justify-between group text-white/90 hover:text-link py-1"
                      >
                        {item.name}
                        <ArrowRight
                          aria-hidden="true"
                          className="w-6 h-6 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-link"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="pt-10 mt-6 space-y-8" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'rgba(255,255,255,0.6)' }}>
                      Headquarters
                    </p>
                    <p className="text-sm font-bold" style={{ color: 'rgba(255,255,255,0.9)' }}>
                      Copenhagen, DK
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'rgba(255,255,255,0.6)' }}>
                      Inquiries
                    </p>
                    <a href="mailto:info@danlogics.com" className="text-sm font-bold underline-offset-4 hover:underline" style={{ color: 'rgba(255,255,255,0.9)' }}>
                      info@danlogics.com
                    </a>
                  </div>
                </div>
                <Link
                  to="/initialize"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-5 bg-primary text-white font-bold uppercase tracking-[0.3em] text-xs rounded-xl shadow-2xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-transform"
                >
                  Let's Build Something <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
