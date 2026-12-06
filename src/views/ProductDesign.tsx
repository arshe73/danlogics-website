import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, PenTool, Layout, Target, Users, Search, Activity, Layers, Palette, Check } from 'lucide-react';
import { Link } from '@/lib/router';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const services = [
  {
    icon: Search,
    title: 'User Research',
    description: 'Deep-dive analysis into user behavior and business needs to inform every design decision.'
  },
  {
    icon: Target,
    title: 'Information Architecture',
    description: 'Structuring complex systems to be intuitive, accessible, and easy to navigate.'
  },
  {
    icon: Layers,
    title: 'Wireframing & Prototyping',
    description: 'Rapid iteration of high-fidelity prototypes to visualize and test product workflows.'
  },
  {
    icon: Palette,
    title: 'Interface Design Systems',
    description: 'Creating scalable, premium visual identities and reusable component libraries.'
  },
  {
    icon: Activity,
    title: 'Usability Testing',
    description: 'Rigorous validation of design solutions through real-world user interaction and feedback.'
  },
  {
    icon: Layout,
    title: 'Product Strategy',
    description: 'Aligning technical capabilities with user expectations to deliver measurable business impact.'
  }
];

const tools = [
  'Figma', 'Adobe XD', 'Sketch', 'Framer', 'Protopie', 'Storybook', 'Miro', 'Hotjar'
];

const projects = [
  {
    title: 'Web Application UI Systems',
    description: 'Comprehensive design systems for enterprise-grade SaaS platforms and complex dashboards.'
  },
  {
    title: 'Dashboard Interfaces',
    description: 'High-performance data visualization interfaces designed for operational clarity and speed.'
  },
  {
    title: 'Mobile Product Design',
    description: 'User-centered mobile applications optimized for engagement, accessibility, and performance.'
  },
  {
    title: 'Enterprise Software UX',
    description: 'Streamlining complex internal tools and legacy systems into intuitive, modern experiences.'
  }
];

export default function ProductDesignPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden noise-bg">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            loading="lazy"
            src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1600"
            alt="Product Design"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        </div>
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[180px] pointer-events-none" />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors text-xs font-bold uppercase tracking-[0.25em] mb-12 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-primary" />
              <span className="text-primary text-xs font-bold uppercase tracking-[0.35em]">
                Product Design
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.0] text-foreground mb-6 uppercase">
              Intuitive UX<br />
              <span className="text-foreground/60">& Digital Strategy</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/60 font-light max-w-2xl leading-relaxed">
              Transforming complex technical platforms into seamless user experiences that drive engagement and operational efficiency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-premium p-8 rounded-2xl group hover:border-primary/20 border border-transparent transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-foreground/[0.02]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-[1px] bg-primary" />
            <span className="text-primary text-xs font-bold uppercase tracking-[0.35em]">Design Portfolio</span>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-premium p-8 rounded-3xl border border-foreground/5 relative overflow-hidden group"
              >
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-foreground/60 leading-relaxed">{project.description}</p>
                </div>
                <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-20 border-y border-foreground/5">
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-foreground/60 mb-12">Expertise in Industry Standard Tools</h2>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-40 grayscale">
            {tools.map(tool => (
              <span key={tool} className="text-xl md:text-2xl font-black text-foreground hover:opacity-100 transition-opacity cursor-default">{tool}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-premium p-12 md:p-16 rounded-3xl border border-primary/10 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 uppercase tracking-tight">
                Start Designing Your Product
              </h2>
              <p className="text-foreground/60 text-lg mb-10 max-w-xl mx-auto">
                Ready to transform your technical vision into an intuitive digital experience? Let's collaborate on your next product design.
              </p>
              <Link
                to="/initialize"
                className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_hsla(220,100%,60%,0.3)]"
              >
                Discuss Design <ArrowRight className="w-5 h-5" />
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
