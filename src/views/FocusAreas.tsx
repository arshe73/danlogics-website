import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Layout, Cpu, Database, Network, ChevronRight, Brain, Layers, Zap, Globe } from 'lucide-react';
import { Link } from '@/lib/router';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const focusAreas = [
  {
    icon: Brain,
    label: 'AI-Driven Enterprise Systems',
    tagline: 'Intelligence at scale.',
    description:
      'We design and deploy neural architectures, machine learning pipelines, and intelligent automation systems that transform how enterprises make decisions. From predictive analytics to autonomous workflows, we build AI that works in production — reliably, securely, and at scale.',
    capabilities: ['Neural network architecture', 'Predictive analytics pipelines', 'Automated decision systems', 'NLP & computer vision', 'MLOps & model lifecycle'],
    link: '/solutions/ai-solutions',
    color: 'from-blue-600/10 to-primary/5',
  },
  {
    icon: Layers,
    label: 'Custom Software Platforms',
    tagline: 'Built for complexity.',
    description:
      'Generic SaaS tools hit ceilings. We build bespoke software platforms tailored to your operational logic — from multi-tenant SaaS architectures and enterprise ERPs to real-time data platforms and API ecosystems designed for long-term scalability.',
    capabilities: ['Enterprise SaaS architecture', 'API-first platform design', 'Microservices & event-driven systems', 'Database design & optimization', 'DevOps & CI/CD pipelines'],
    link: '/solutions/software-engineering',
    color: 'from-indigo-600/10 to-primary/5',
  },
  {
    icon: Zap,
    label: 'Hardware-Integrated Automation',
    tagline: 'Physical meets digital.',
    description:
      'We bridge embedded systems and digital software to create seamless hardware-software products. From IoT sensor networks and industrial control systems to smart devices and automation rigs, we design and prototype integrated solutions that operate in the real world.',
    capabilities: ['Embedded firmware engineering', 'PCB & circuit design', 'IoT device ecosystems', 'Industrial automation systems', 'Hardware-software integration'],
    link: '/solutions/hardware-engineering',
    color: 'from-orange-500/10 to-primary/5',
  },
  {
    icon: Database,
    label: 'Scalable Digital Infrastructure',
    tagline: 'The backbone of resilience.',
    description:
      'Modern enterprises require infrastructure that scales without friction. We architect cloud-native systems, multi-region deployments, and secure data platforms engineered for absolute availability — whether handling thousands or millions of users.',
    capabilities: ['Cloud-native architecture (AWS/GCP/Azure)', 'Multi-region high-availability systems', 'Security & compliance engineering', 'Data warehousing & pipelines', 'Infrastructure-as-code'],
    link: '/solutions/software-engineering',
    color: 'from-emerald-600/10 to-primary/5',
  },
  {
    icon: Layout,
    label: 'User-Centered Product Design',
    tagline: 'Where logic meets beauty.',
    description:
      'Premium design is not decoration — it is strategy. We apply Nordic design principles and rigorous systems thinking to create digital products that users love and organizations trust. From UX research to pixel-perfect interfaces, design is embedded in every layer of our process.',
    capabilities: ['UX research & user testing', 'Design systems & component libraries', 'Interactive prototyping', 'Brand identity & visual language', 'Accessibility engineering'],
    link: '/solutions/product-design',
    color: 'from-rose-500/10 to-primary/5',
  },
  {
    icon: Globe,
    label: 'Strategic Consulting',
    tagline: 'Direction before execution.',
    description:
      'Complex technology decisions require experienced guidance. Our executive consultants work directly with your leadership to assess technical debt, define architecture roadmaps, evaluate build vs. buy tradeoffs, and structure engineering organizations that ship.',
    capabilities: ['Technology stack advisory', 'Architecture & systems audits', 'Digital transformation roadmaps', 'Engineering team structuring', 'CTO-level advisory'],
    link: '/initialize',
    color: 'from-violet-600/10 to-primary/5',
  },
];

export default function FocusAreas() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden noise-bg w-full relative">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-12 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_hsla(var(--primary)_/_0.08)_0%,_transparent_65%)]" />
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism mb-6 sm:mb-8">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-foreground/70">Core Disciplines</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.0] text-foreground mb-4 sm:mb-6 uppercase">
              Our Focus<br />
              <span className="text-foreground/60">Areas</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Danlogics operates at the intersection of AI engineering, enterprise software, 
              and advanced hardware. Each focus area represents a deep technical discipline 
              we have refined through years of complex, production-grade projects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Focus Area Cards */}
      <section className="pb-20 sm:pb-32 px-4 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="space-y-6 sm:space-y-8">
            {focusAreas.map((area, index) => (
              <motion.div
                key={area.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                className={`relative overflow-hidden rounded-2xl sm:rounded-[2.5rem] border border-foreground/5 bg-gradient-to-br ${area.color} p-6 sm:p-10 lg:p-16 group hover:border-primary/20 transition-all duration-500`}
              >
                <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-start">
                  <div>
                    {/* Header */}
                    <div className="flex items-start gap-4 sm:gap-6 mb-5 sm:mb-8">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <area.icon className="w-6 h-6 sm:w-8 sm:h-8" />
                      </div>
                      <div>
                        <p className="text-primary text-xs font-bold uppercase tracking-[0.3em] mb-1">{area.tagline}</p>
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-foreground uppercase tracking-tight leading-tight">
                          {area.label}
                        </h2>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-2xl">
                      {area.description}
                    </p>

                    {/* Capabilities */}
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {area.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="px-3 py-1.5 rounded-full bg-foreground/5 border border-foreground/8 text-xs sm:text-xs font-bold uppercase tracking-wider text-foreground/60 group-hover:border-primary/20 transition-colors"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex lg:flex-col items-center lg:items-end gap-3 lg:gap-4 justify-end">
                    <Link
                      to={area.link}
                      className="inline-flex items-center gap-2 px-5 sm:px-8 py-3 sm:py-4 bg-primary text-white font-bold text-xs sm:text-xs uppercase tracking-widest rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_hsla(220,100%,60%,0.2)] whitespace-nowrap"
                    >
                      Learn More <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </Link>
                  </div>
                </div>

                {/* Decorative number */}
                <div className="absolute top-4 right-6 text-foreground/[0.03] font-black text-6xl sm:text-8xl lg:text-9xl select-none pointer-events-none leading-none">
                  0{index + 1}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 sm:mt-24 text-center"
          >
            <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">
              Not sure which focus area fits your challenge? Let's figure it out together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/initialize"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-4 sm:py-5 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_hsla(220,100%,60%,0.3)]"
              >
                Let Us Build Something <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book-session"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-4 sm:py-5 glass-morphism text-foreground font-bold text-xs uppercase tracking-widest rounded-xl transition-all hover:bg-foreground/5 border border-foreground/10"
              >
                Book a Strategy Session <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
