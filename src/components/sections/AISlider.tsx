import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Network, Sparkles, Binary, Bot, ShieldCheck, MapPin } from 'lucide-react';

const capabilities = [
  { 
    icon: Brain, 
    title: "Artificial Intelligence Solutions",
    description: "Custom AI systems designed to automate processes, analyze data, and enhance operational efficiency."
  },
  { 
    icon: Binary, 
    title: "Machine Learning Systems",
    description: "Predictive models and intelligent algorithms that transform raw data into actionable insights."
  },
  { 
    icon: Sparkles, 
    title: "Generative AI",
    description: "Advanced AI tools that enhance productivity through automated content generation, intelligent workflows, and AI-assisted development."
  },
  { 
    icon: Bot, 
    title: "AI Automation",
    description: "Smart automation systems that eliminate repetitive tasks and enable teams to focus on high-value work."
  },
  { 
    icon: Network, 
    title: "Neural Architectures",
    description: "Complex neural network design tailored for enterprise-scale data processing and real-time decision making."
  },
  {
    icon: Sparkles,
    title: "Cleaning Services",
    description: "Streamline cleaning operations with smart scheduling, task management, and service tracking to boost efficiency and ensure consistent quality."
  },
  {
    icon: ShieldCheck,
    title: "Security Services",
    description: "Manage security teams with shift scheduling, incident reporting, and real-time communication to improve coordination and operational control."
  },
  {
    icon: MapPin,
    title: "Field-Work Management",
    description: "Support field teams with job assignment, location tracking, attendance monitoring, and performance insights to boost productivity and visibility."
  },
];

export function AISlider() {
  return (
    <section className="relative py-6 sm:py-12 md:py-20 bg-background overflow-hidden border-y border-foreground/[0.05] transition-colors duration-500">
      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        <div className="text-center mb-6 sm:mb-10 md:mb-14 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-morphism mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-foreground/60">Intelligence Engine</span>
          </div>
          <h2 className="text-foreground text-2xl sm:text-3xl md:text-6xl font-black tracking-tighter uppercase mb-4 sm:mb-6 md:mb-5 transition-colors duration-500">Machine Intelligence.</h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed font-medium">
            Artificial intelligence is transforming how modern organizations operate. At Danlogics, we engineer 
            intelligent systems that help businesses automate decision-making, optimize workflows, and unlock 
            the full potential of their data.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {capabilities.map((cap, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-[2rem] glass-morphism group hover:bg-primary/[0.02] transition-all duration-500 relative overflow-hidden border border-foreground/5 flex flex-col h-full"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-foreground/[0.03] border border-foreground/5 flex items-center justify-center text-primary mb-3 sm:mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-xl">
                <cap.icon className="w-5 h-5 sm:w-7 sm:h-7" />
              </div>
              <h3 className="text-sm sm:text-xl font-bold text-foreground mb-2 sm:mb-4 uppercase tracking-tight group-hover:text-primary transition-colors">
                {cap.title}
              </h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed font-medium group-hover:text-foreground transition-colors duration-500">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
