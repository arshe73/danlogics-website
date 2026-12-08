import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Cpu, Zap, Activity, Shield, Microscope, Settings, Terminal, Check } from 'lucide-react';
import { Link } from '@/lib/router';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const services = [
  {
    icon: Settings,
    title: 'Embedded System Design',
    description: 'Custom electronic hardware and control systems engineered for reliability and performance.'
  },
  {
    icon: Terminal,
    title: 'FPGA Development',
    description: 'High-speed hardware logic design using Verilog and SystemVerilog for real-time data processing.'
  },
  {
    icon: Cpu,
    title: 'Firmware Engineering',
    description: 'Low-level software development for microcontrollers and dedicated hardware processors.'
  },
  {
    icon: Activity,
    title: 'PCB Design & Prototyping',
    description: 'Multi-layer board design, component selection, and rapid hardware prototyping services.'
  },
  {
    icon: Microscope,
    title: 'Hardware Verification',
    description: 'Rigorous testing and verification using UVM and simulation to ensure zero-defect delivery.'
  },
  {
    icon: Shield,
    title: 'Security & QA',
    description: 'Hardware-level security implementation and compliance testing for industrial standards.'
  }
];

const technologies = [
  'Verilog', 'SystemVerilog', 'Embedded C/C++', 'Linux Drivers', 'FPGA Platforms', 'NIOS II', '8051', 'Protel PCB', 'UVM', 'NAND Flash Models', 'Gigabit Ethernet'
];

const projects = [
  {
    title: 'FPGA Compression Engine (Arria V)',
    description: 'High-throughput compression engine designed using FPGA architecture for real-time data processing.',
    tags: ['Verilog', 'NIOS II', 'Qsys']
  },
  {
    title: 'USB OTG Device Driver Development',
    description: 'Firmware and Linux drivers developed for USB OTG hardware communication systems.',
    tags: ['C/C++', 'Linux', 'Drivers']
  },
  {
    title: 'High-Frequency Power Inverter',
    description: 'Design and implementation of high-frequency inverter hardware including PCB design and firmware control.',
    tags: ['8051', 'Protel PCB', 'Power Control']
  },
  {
    title: 'NAND Flash Model Verification',
    description: 'Advanced verification suite using SystemVerilog/UVM for industrial memory controllers.',
    tags: ['SystemVerilog', 'UVM', 'QA']
  }
];

export default function HardwareEngineeringPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip noise-bg">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            loading="lazy"
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1600"
            alt="Hardware Engineering"
            className="w-full h-full object-cover grayscale opacity-[0.14]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        </div>
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-data/10 rounded-full blur-[180px] pointer-events-none" />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-foreground/60 hover:text-link transition-colors text-xs font-bold uppercase tracking-[0.25em] mb-12 group"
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
              <span className="text-link text-xs font-bold uppercase tracking-[0.35em]">
                Hardware Engineering
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.0] text-foreground mb-6 uppercase">
              Embedded Systems<br />
              <span className="text-foreground/60">& Innovation</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/60 font-light max-w-2xl leading-relaxed">
              Advanced embedded systems and hardware innovation designed for high-performance environments and intelligent automation.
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
                className="glass-premium p-8 rounded-2xl group hover:border-data/30 border border-transparent transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-data-soft flex items-center justify-center text-data mb-6 group-hover:border-data/40 transition-all">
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
            <span className="text-link text-xs font-bold uppercase tracking-[0.35em]">Technical Portfolio</span>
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
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-link transition-colors">{project.title}</h3>
                  <p className="text-foreground/60 leading-relaxed mb-8">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-foreground/5 text-foreground/60">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-data/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-10 h-[1px] bg-primary" />
            <span className="text-link text-xs font-bold uppercase tracking-[0.35em]">Our Workflow</span>
            <div className="w-10 h-[1px] bg-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-16 uppercase tracking-tight">Engineering Lifecycle</h2>
          
          <div className="relative grid md:grid-cols-5 gap-4 md:pt-10">
            <div aria-hidden="true" className="hidden md:block absolute top-0 left-[10%] right-[10%] h-px bg-border" />
            <motion.div aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-20% 0px' }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} className="hidden md:block absolute top-0 left-[10%] right-[10%] h-px bg-data origin-left" />
            {[
              { id: '01', title: 'Analysis', desc: 'Requirement analysis' },
              { id: '02', title: 'Arch', desc: 'Architecture design' },
              { id: '03', title: 'Proto', desc: 'Prototyping' },
              { id: '04', title: 'Verify', desc: 'Verification' },
              { id: '05', title: 'Deliver', desc: 'Documentation' },
            ].map((step, i) => (
              <div key={step.id} className="relative">
                <div className="text-5xl font-black text-data tabular-nums mb-4">{step.id}</div>
                <h3 className="text-lg font-bold text-foreground mb-2 uppercase">{step.title}</h3>
                <p className="text-foreground/60 text-xs">{step.desc}</p>
                {i < 4 && <ArrowRight className="hidden md:block absolute top-8 -right-4 w-4 h-4 text-foreground/10" />}
              </div>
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
            className="glass-premium p-12 md:p-16 rounded-3xl border border-data/15 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-data/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 uppercase tracking-tight">
                Discuss Your Hardware Project
              </h2>
              <p className="text-foreground/60 text-lg mb-10 max-w-xl mx-auto">
                Ready to engineer the next generation of hardware? Let's discuss your technical requirements and build a high-performance system.
              </p>
              <Link
                to="/initialize"
                className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_hsla(220,100%,60%,0.3)]"
              >
                Start Project <ArrowRight className="w-5 h-5" />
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
