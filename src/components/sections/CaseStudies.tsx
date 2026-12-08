import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '@/lib/router';
import useEmblaCarousel from 'embla-carousel-react';

const caseStudies = [
  {
    title: 'Neural ERP Architecture',
    category: 'Intelligent Automation',
    challenge: 'Nordic logistics giant managing global operations via fragmented legacy data silos and manual coordination across 12 countries.',
    solution: 'Custom neural processing pipeline and AI-powered ERP core designed for absolute operational speed and real-time visibility.',
    result: '40% increase in processing efficiency & real-time global visibility across 12 countries.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    href: '/case-studies/neural-erp-architecture',
  },
  {
    title: 'Connected Infrastructure Hub',
    category: 'Hardware Innovation',
    challenge: 'Industrial manufacturing plant requiring seamless bridging between physical floor sensors and cloud control systems.',
    solution: 'Enterprise-grade hardware-integrated automation platform with custom edge nodes and zero-trust security protocols.',
    result: '100% automated uptime & 24/7 autonomous monitoring of critical production lines.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
    href: '/case-studies/connected-infrastructure-hub',
  },
  {
    title: 'Global SaaS Foundation',
    category: 'Scalable Software',
    challenge: 'Rapidly scaling fintech startup with infrastructure unable to support exponential user growth and international expansion.',
    solution: 'Distributed multi-region cloud architecture with domain-driven microservices and 99.99% reliability SLA.',
    result: '250% increase in user capacity with zero latency degradation during peak volume.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    href: '/case-studies/global-saas-foundation',
  },
  {
    title: 'Cross-Platform Data Recovery Software',
    category: 'Systems Engineering',
    challenge: 'Organizations facing critical data loss from partition corruption, malware, and formatting errors — with existing tools lacking deep RAW recovery and modern APFS support.',
    solution: 'Engineered a C/C++ sector-level recovery engine with NTFS MFT reconstruction, FAT chain rebuilding, APFS/HFS+ parsing, and signature-based RAW file carving — wrapped in a Qt/QML interface.',
    result: 'Enterprise-grade data recovery across Windows & macOS with multi-threaded deep scan and full NTFS, FAT, APFS, HFS+, RAW support.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800',
    href: '/case-studies/data-recovery-software',
  },
  {
    title: 'Intelligent Multi-WAN Traffic Routing',
    category: 'Linux Kernel Engineering',
    challenge: 'Enterprise networks suffering congestion, VoIP jitter, and single points of failure with no intelligent distribution across multiple WAN links.',
    solution: 'Linux kernel-level routing system using Netfilter hooks and real-time metrics (latency, jitter, packet loss) to dynamically distribute traffic with automatic failover and QoS-based prioritisation.',
    result: 'Uninterrupted network services via automatic WAN failover, reduced VoIP jitter, and maximised throughput across multiple cheaper WAN links.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    href: '/case-studies/multi-wan-routing',
  },
];

function CaseStudiesCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    slidesToScroll: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  return (
    <section
      className="py-10 sm:py-16 md:py-24 bg-background overflow-hidden relative transition-colors duration-500"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-10 md:mb-14 gap-4 sm:gap-6 md:gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-link mb-4"
            >
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs font-bold uppercase tracking-[0.3em]">Our Track Record</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1] transition-colors duration-500"
            >
              Case Studies
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-foreground/60 font-light text-lg sm:text-xl md:text-2xl mt-2"
            >
              Transforming systems with measurable impact.
            </motion.p>
          </div>

          {/* Arrow Controls (desktop, top-right) */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full glass-premium flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full glass-premium flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Embla Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4 sm:gap-6">
            {caseStudies.map((study) => (
              <div
                key={study.title}
                className="
                  flex-none
                  w-[85%]
                  sm:w-[65%]
                  lg:w-[calc(33.333%-11px)]
                  min-w-0
                "
              >
                <div className="group glass-premium rounded-xl sm:rounded-2xl overflow-hidden flex flex-col h-full hover:scale-[1.02] transition-all duration-500">

                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden shrink-0 duotone">
                    <img
                      loading="lazy"
                      src={study.image}
                      alt={study.title}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-5 sm:p-7">

                    {/* Category */}
                    <span className="text-data font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                      {study.category}
                    </span>

                    {/* Title */}
                    <h3 className="text-foreground text-xl sm:text-2xl font-bold leading-tight mb-4 group-hover:text-link transition-colors duration-500">
                      {study.title}
                    </h3>

                    {/* Challenge & Solution bullets */}
                    <ul className="space-y-2 mb-5 flex-1">
                      <li className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                        <span className="text-data font-bold shrink-0 mt-0.5">↳</span>
                        <span><span className="text-foreground/60 font-semibold">Challenge: </span>{study.challenge}</span>
                      </li>
                      <li className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                        <span className="text-data font-bold shrink-0 mt-0.5">↳</span>
                        <span><span className="text-foreground/60 font-semibold">Solution: </span>{study.solution}</span>
                      </li>
                    </ul>

                    {/* Result stat */}
                    <div className="pt-4 border-t border-proof-fill/30">
                      <p className="text-proof font-bold text-xs uppercase tracking-widest mb-1 flex items-center gap-2">
                        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-proof-fill" />
                        Impact Result
                      </p>
                      <p className="text-foreground text-base font-bold leading-tight tracking-tight mb-4 transition-colors duration-500">
                        {study.result}
                      </p>

                      {/* View Case Study button */}
                      <Link
                        to={study.href}
                        className="inline-flex items-center gap-2 w-full justify-center px-5 py-2.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-all duration-300 group/btn"
                        aria-label={`View case study: ${study.title}`}
                      >
                        View Case Study
                        <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom controls: mobile arrows + dots */}
        <div className="flex items-center justify-center gap-4 mt-8">
          {/* Mobile arrow prev */}
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Previous slide"
            className="md:hidden w-10 h-10 rounded-full glass-premium flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dot indicators */}
          <div className="flex items-center gap-2">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  index === selectedIndex
                    ? 'w-6 h-2 bg-primary'
                    : 'w-2 h-2 bg-foreground/20 hover:bg-foreground/40'
                }`}
              />
            ))}
          </div>

          {/* Mobile arrow next */}
          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Next slide"
            className="md:hidden w-10 h-10 rounded-full glass-premium flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-data/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
}

/**
 * Desktop: the section pins and the case studies slide sideways as you scroll down,
 * so each project gets the full stage. Result first (proof before promise).
 */
function CaseStudiesPinned() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const d = Math.max(0, track.scrollWidth - window.innerWidth + 96);
      setDistance(d);
      setHeight(d + window.innerHeight);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], ['0%', '100%']);
  const [active, setActive] = useState(0);
  useEffect(() => smooth.on('change', (v) => setActive(Math.min(caseStudies.length - 1, Math.round(v * (caseStudies.length - 1))))), [smooth]);

  return (
    <section ref={ref} aria-labelledby="work-heading" className="relative bg-background" style={{ height }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-24">
        <div className="container mx-auto px-6 max-w-7xl flex items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 text-link mb-4">
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs font-bold uppercase tracking-[0.3em]">Our Track Record</span>
            </div>
            <h2 id="work-heading" className="text-5xl font-black tracking-tighter text-foreground uppercase">Case Studies</h2>
            <p className="mt-3 text-lg text-muted-foreground">Transforming systems with measurable impact.</p>
          </div>
          <div className="text-right">
            <p className="font-mono text-sm text-muted-foreground tabular-nums" aria-hidden="true">
              <span className="text-foreground text-2xl font-bold">{String(active + 1).padStart(2, '0')}</span> / {String(caseStudies.length).padStart(2, '0')}
            </p>
            <div className="mt-3 w-48 h-px bg-border overflow-hidden" aria-hidden="true">
              <motion.div className="h-full bg-data" style={{ width: bar }} />
            </div>
          </div>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex gap-8 pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] pr-24 will-change-transform">
          {caseStudies.map((study, i) => (
            <article key={study.title} className="group glass-premium shrink-0 w-[min(560px,42vw)] rounded-3xl overflow-hidden flex flex-col">
              <div className="relative h-56 overflow-hidden duotone">
                <img src={study.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100" />
                <span className="absolute top-5 left-5 z-[2] font-mono text-xs text-white/90 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <span className="text-data font-bold tracking-[0.2em] uppercase text-xs mb-3">{study.category}</span>
                <h3 className="text-foreground text-2xl font-bold leading-tight mb-5">{study.title}</h3>
                <div className="rounded-2xl border border-proof-fill/30 bg-proof-fill/[0.06] p-5 mb-6">
                  <p className="text-proof font-bold text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span aria-hidden="true" className="w-2 h-2 rounded-full bg-proof-fill" /> Impact result
                  </p>
                  <p className="text-foreground text-lg font-bold leading-snug">{study.result}</p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3"><span className="font-bold text-foreground">Challenge: </span>{study.challenge}</p>
                <Link to={study.href} className="mt-auto pt-6 inline-flex items-center gap-2 text-link text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all" aria-label={`View case study: ${study.title}`}>
                  View case study <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function CaseStudies() {
  const reduce = useReducedMotion();
  return (
    <div id="work">
      {!reduce && (
        <div className="hidden lg:block">
          <CaseStudiesPinned />
        </div>
      )}
      <div className={reduce ? '' : 'lg:hidden'}>
        <CaseStudiesCarousel />
      </div>
    </div>
  );
}
