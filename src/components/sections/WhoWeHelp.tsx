import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Layout, Network, Sparkles, Database } from 'lucide-react';
import { Link } from '@/lib/router';

const focusAreas = [
  { 
    icon: Sparkles,
    label: 'AI-driven enterprise systems', 
    description: 'Intelligent software foundations built for the next decade.' 
  },
  { 
    icon: Layout,
    label: 'Custom software platforms', 
    description: 'Bespoke solutions architected for high-performance operations.' 
  },
  { 
    icon: Cpu,
    label: 'Hardware-integrated automation', 
    description: 'Seamless bridging between physical hardware and digital control.' 
  },
  { 
    icon: Database,
    label: 'Scalable digital infrastructure', 
    description: 'Cloud native systems engineered for absolute reliability.' 
  },
  { 
    icon: Network,
    label: 'User-centered product design', 
    description: 'Premium Nordic aesthetics meeting rigorous technical logic.' 
  },
];

export function WhoWeHelp() {
  return (
    <section id="who-we-help" className="py-10 sm:py-16 md:py-24 px-4 sm:px-6 bg-background relative overflow-hidden transition-colors duration-500">
      {/* Decorative Shapes */}


      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 glass-morphism px-4 py-2 rounded-full mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-foreground/70 dark:text-foreground/60">Digital Evolution</span>
          </div>
          
          <h2 className="text-xl sm:text-2xl md:text-5xl font-black text-foreground mb-4 sm:mb-6 md:mb-5 leading-[1.1] uppercase tracking-tighter transition-colors duration-500">
            Empowering The Next <br />
            <span className="text-foreground/60 dark:text-foreground/60">Generation of Digital Systems.</span>
          </h2>
          
          <p className="text-muted-foreground font-medium text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-10 border-l-2 border-primary/20 pl-6 sm:pl-8 transition-colors duration-500">
            We help organizations transform their operations through intelligent engineering and modern digital infrastructure. 
            By combining software engineering, hardware innovation, and human-centered design, we build technology ecosystems 
            that support long-term growth and adaptability.
          </p>
          
          <Link to="/focus-areas" className="group px-8 py-3 bg-foreground/5 border border-foreground/10 text-foreground text-xs font-bold tracking-[0.3em] uppercase rounded-lg transition-all hover:bg-primary hover:border-primary hover:text-white flex items-center gap-3 w-fit">
            Explore Focus Areas <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid gap-4 sm:gap-6 md:gap-8 relative">
          {/* Background Glow */}
          <div className="absolute -inset-10 bg-primary/5 rounded-full blur-[100px] -z-10" />
          
          {focusAreas.map((area, index) => (
            <motion.div
              key={area.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-6 group p-4 rounded-2xl hover:bg-foreground/5 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-foreground/[0.03] border border-foreground/5 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-lg">
                <area.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-black text-foreground tracking-tight uppercase group-hover:text-primary transition-colors">
                  {area.label}
                </h3>
                <p className="text-muted-foreground font-medium text-xs leading-relaxed max-w-xs group-hover:text-foreground transition-colors uppercase tracking-widest">
                  {area.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}