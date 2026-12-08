import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cloud, Shield, Cpu, Activity, Layout, ArrowRight, Zap, Network, Globe, Code, PenTool } from 'lucide-react';
import { Link } from '@/lib/router';

const capabilities = [
  {
    title: 'Software Engineering',
    description: 'Enterprise-grade software systems built for performance and scale. Custom software, web apps, mobile apps, backend & API development, and cloud-native solutions.',
    icon: Code,
    size: 'lg',
    href: '/solutions/software-engineering',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    color: 'from-data/15 to-transparent'
  },
  {
    title: 'Hardware Engineering',
    description: 'Advanced embedded systems and hardware innovation. Our team designs intelligent electronic systems ranging from embedded firmware to FPGA-based computing solutions.',
    icon: Cpu,
    size: 'sm',
    href: '/solutions/hardware-engineering',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    color: 'from-data/15 to-transparent'
  },
  {
    title: 'Product Design',
    description: 'Designing complex systems to be intuitive and usable. We transform technical platforms into intuitive user experiences focusing on user research and interface design systems.',
    icon: PenTool,
    size: 'sm',
    href: '/solutions/product-design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    color: 'from-data/15 to-transparent'
  },
  {
    title: 'AI & Automation',
    description: 'Custom machine learning models and intelligent automation systems. We engineer neural architectures that optimize operations and drive data-driven decision making.',
    icon: Brain,
    size: 'sm',
    href: '/solutions/ai-solutions',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    color: 'from-data/15 to-transparent'
  }
];

function SectionIntro() {
  return (
    <div>
      <div className="inline-flex items-center gap-3 glass-morphism px-4 py-2 rounded-full mb-5">
        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">Core Expertise</span>
      </div>
      <h2 className="text-2xl md:text-5xl font-black tracking-tighter text-foreground leading-[1.05] uppercase">
        Built for Complex <br />
        <span className="text-muted-foreground">Engineering Challenges.</span>
      </h2>
      <p className="mt-6 max-w-md text-muted-foreground text-base md:text-lg leading-relaxed">
        Modern digital systems demand robust architecture, intelligent automation, and scalable infrastructure.
        Danlogics specializes in solving complex technical challenges through disciplined engineering practices.
      </p>
    </div>
  );
}

type Capability = (typeof capabilities)[number];

function CapabilityCard({ item, index, large }: { item: Capability; index?: number; large?: boolean }) {
  return (
    <article className={`group relative overflow-hidden rounded-3xl glass-morphism flex flex-col ${large ? 'sm:flex-row' : ''}`}>
      {item.image && (
        <div className={`relative overflow-hidden duotone ${large ? 'sm:w-2/5 h-48 sm:h-auto' : 'h-44'}`}>
          <img src={item.image} loading="lazy" alt="" className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000" />
        </div>
      )}
      <div className="relative flex-1 p-8 md:p-10 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div className="w-14 h-14 rounded-2xl bg-data-soft border border-data/20 flex items-center justify-center text-data">
            <item.icon className="w-7 h-7" aria-hidden="true" />
          </div>
          {index !== undefined && <span className="font-mono text-sm text-subtle tabular-nums">{String(index + 1).padStart(2, '0')} / {String(capabilities.length).padStart(2, '0')}</span>}
        </div>
        <h3 className="text-2xl font-black mb-3 text-foreground tracking-tight uppercase">{item.title}</h3>
        <p className="text-muted-foreground text-base leading-relaxed">{item.description}</p>
        <Link to={item.href} className="mt-8 pt-6 border-t border-border text-xs font-bold uppercase tracking-[0.3em] text-link inline-flex items-center gap-3 group-hover:gap-5 transition-all duration-500">
          Explore {item.title} <ArrowRight aria-hidden="true" className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}

export function Solutions() {
  return (
    <section id="capabilities" className="py-6 sm:py-12 md:py-20 px-4 sm:px-6 relative overflow-x-clip bg-background transition-colors duration-500">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="lg:hidden mb-5 sm:mb-8 md:mb-12">
          <SectionIntro />
        </div>
        {/* Mobile: horizontal scroll */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4 md:hidden">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="snap-start shrink-0 w-[78vw] group relative overflow-hidden rounded-2xl glass-morphism p-6 flex flex-col justify-between min-h-[260px]"
            >
              {item.image && (
                <div className="absolute inset-0 z-0 opacity-[0.05]">
                  <img src={item.image} loading="lazy" alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>
              )}
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-foreground/[0.05] border border-foreground/10 flex items-center justify-center text-data mb-4 shadow-lg">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black mb-3 text-foreground tracking-tighter uppercase">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-medium">{item.description}</p>
              </div>
              <div className="relative z-10 mt-5 pt-5 border-t border-foreground/[0.05]">
                <Link to={item.href} className="text-xs font-bold uppercase tracking-[0.4em] text-link flex items-center gap-3">
                  Explore <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet: two-column grid */}
        <div className="hidden md:grid lg:hidden md:grid-cols-2 gap-6">
          {capabilities.map((item) => (
            <CapabilityCard key={item.title} item={item} />
          ))}
        </div>

        {/* Desktop: sticky story — the headline holds while the four disciplines scroll past */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <SectionIntro />
              <Link
                to="/initialize"
                className="mt-10 inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-[hsl(var(--action-hover))] transition-colors"
              >
                Start a project <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </Link>
              <ol className="mt-12 space-y-3 border-l border-border pl-6" aria-label="Disciplines">
                {capabilities.map((item, i) => (
                  <li key={item.title} className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    <span className="font-mono text-data mr-3">{String(i + 1).padStart(2, '0')}</span>
                    {item.title}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-8">
            {capabilities.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <CapabilityCard item={item} index={i} large />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-1/4 -left-1/4 w-[60%] h-[60%] bg-data/5 rounded-full blur-[80px] sm:blur-[150px] -z-10 hidden sm:block" />
    </section>
  );
}
