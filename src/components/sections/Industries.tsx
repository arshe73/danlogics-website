import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Truck, Utensils, Building2 } from 'lucide-react';

const industries = [
  {
    icon: Shield,
    title: 'Security & Workforce',
    description: 'Custom platforms for managing guard tours, incident reporting, and real-time personnel tracking.'
  },
  {
    icon: Truck,
    title: 'Taxi & Transport',
    description: 'Compliance-first systems for fleet management, booking orchestration, and regulatory alignment.'
  },
  {
    icon: Utensils,
    title: 'Hospitality Operations',
    description: 'Digital foundations for managing complex guest services, back-of-house efficiency, and payment flow.'
  },
  {
    icon: Building2,
    title: 'Service-Based SMEs',
    description: 'Scaling small-to-middle market businesses with enterprise-grade operational control and data visibility.'
  }
];

export function Industries() {
  return (
    <section id="industries" className="py-10 sm:py-16 md:py-24 bg-background relative overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between lg:items-end mb-6 sm:mb-10 md:mb-14 gap-6 sm:gap-8 md:gap-12">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 glass-morphism px-4 py-2 rounded-full mb-5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-foreground/60">Vertical Focus</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl sm:text-2xl md:text-5xl font-black tracking-tighter text-foreground leading-[1.1] uppercase transition-colors duration-500"
            >
              Built for <br />
              <span className="text-foreground/60 dark:text-foreground/60">Complex Industries.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-md"
          >
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-medium border-l-2 border-primary/20 pl-8">
              Enterprise clients trust specialists. We engineer structured 
              systems for the world's most operationally high-stakes environments.
            </p>
          </motion.div>
        </div>

        {/* Mobile: horizontal scroll */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4 sm:hidden">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="snap-start shrink-0 w-[72vw] group relative bg-foreground/[0.03] border border-foreground/[0.05] rounded-2xl p-5 flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-foreground/[0.03] border border-foreground/5 flex items-center justify-center text-primary mb-4 shadow-lg">
                <industry.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-foreground mb-2 tracking-tighter uppercase">{industry.title}</h3>
              <p className="text-muted-foreground font-medium text-xs leading-relaxed">{industry.description}</p>
            </div>
          ))}
        </div>

        {/* Desktop: grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/[0.05] rounded-2xl sm:rounded-[2.5rem] overflow-hidden border border-foreground/[0.05]">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative bg-background/80 sm:bg-background/40 sm:backdrop-blur-xl p-5 sm:p-10 h-full flex flex-col hover:bg-primary/[0.03] transition-colors duration-500"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-foreground/[0.03] border border-foreground/5 flex items-center justify-center text-primary mb-6 sm:mb-10 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-xl">
                <industry.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-foreground group-hover:text-primary-glow mb-4 tracking-tighter uppercase transition-colors">
                {industry.title}
              </h3>
              <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-500 font-medium text-xs leading-relaxed flex-1">
                {industry.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
