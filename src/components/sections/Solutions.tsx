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
    color: 'from-blue-500/20 to-indigo-500/20'
  },
  {
    title: 'Hardware Engineering',
    description: 'Advanced embedded systems and hardware innovation. Our team designs intelligent electronic systems ranging from embedded firmware to FPGA-based computing solutions.',
    icon: Cpu,
    size: 'sm',
    href: '/solutions/hardware-engineering',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    color: 'from-orange-500/20 to-red-500/20'
  },
  {
    title: 'Product Design',
    description: 'Designing complex systems to be intuitive and usable. We transform technical platforms into intuitive user experiences focusing on user research and interface design systems.',
    icon: PenTool,
    size: 'sm',
    href: '/solutions/product-design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    color: 'from-emerald-500/20 to-teal-500/20'
  },
  {
    title: 'AI & Automation',
    description: 'Custom machine learning models and intelligent automation systems. We engineer neural architectures that optimize operations and drive data-driven decision making.',
    icon: Brain,
    size: 'sm',
    href: '/solutions/ai-solutions',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    color: 'from-purple-500/20 to-blue-500/20'
  }
];

export function Solutions() {
  return (
    <section id="capabilities" className="py-6 sm:py-12 md:py-20 px-4 sm:px-6 relative overflow-hidden bg-background transition-colors duration-500">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-5 sm:mb-8 md:mb-12 gap-4 sm:gap-6 md:gap-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 glass-morphism px-4 py-2 rounded-full mb-5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-foreground/70 dark:text-foreground/60">Core Expertise</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl sm:text-2xl md:text-5xl font-black tracking-tighter text-foreground leading-[1.1] uppercase transition-colors duration-500"
            >
              Built for Complex <br />
              <span className="text-foreground/60 dark:text-foreground/60">Engineering Challenges.</span>
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-md"
          >
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-medium border-l-2 border-primary/20 pl-8 transition-colors duration-500">
              Modern digital systems demand robust architecture, intelligent automation, and scalable infrastructure. 
              Danlogics specializes in solving complex technical challenges through disciplined engineering practices.
            </p>
          </motion.div>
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
                <div className="w-12 h-12 rounded-xl bg-foreground/[0.05] border border-foreground/10 flex items-center justify-center text-primary mb-4 shadow-lg">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black mb-3 text-foreground tracking-tighter uppercase">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-medium">{item.description}</p>
              </div>
              <div className="relative z-10 mt-5 pt-5 border-t border-foreground/[0.05]">
                <Link to={item.href} className="text-xs font-bold uppercase tracking-[0.4em] text-primary flex items-center gap-3">
                  Explore <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {capabilities.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl sm:rounded-[2.5rem] glass-morphism p-6 sm:p-8 md:p-10 h-full flex flex-col justify-between transition-all duration-700 hover:scale-[1.02] cursor-default
                ${item.size === 'lg' ? 'lg:col-span-1 min-h-[280px] md:min-h-[350px]' : 'min-h-[250px] md:min-h-[350px]'}`}
            >
              <div className={`absolute -inset-20 bg-gradient-to-br ${item.color} blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000`} />
              {item.image && (
                <div className="absolute inset-0 z-0 opacity-[0.05] group-hover:opacity-10 transition-opacity duration-700">
                  <img src={item.image} loading="lazy" alt={item.title} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>
              )}
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-foreground/[0.05] border border-foreground/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-xl">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black mb-4 text-foreground tracking-tighter uppercase group-hover:text-primary-glow transition-colors">{item.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed font-medium group-hover:text-foreground transition-colors duration-500">{item.description}</p>
              </div>
              <div className="relative z-10 mt-6 pt-6 border-t border-foreground/[0.05]">
                <Link to={item.href} className="text-xs font-bold uppercase tracking-[0.4em] text-primary flex items-center gap-3 group-hover:gap-5 transition-all duration-500">
                  Explore <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-1/4 -left-1/4 w-[60%] h-[60%] bg-primary/10 rounded-full blur-[80px] sm:blur-[150px] -z-10 hidden sm:block" />
    </section>
  );
}
