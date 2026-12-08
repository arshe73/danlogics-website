import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Code, Globe, Smartphone, Server, Cloud, Network, Check } from 'lucide-react';
import { Link } from '@/lib/router';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const services = [
  {
    icon: Code,
    title: 'Custom Software',
    description: 'Tailored software solutions built from the ground up to address your specific business requirements.'
  },
  {
    icon: Globe,
    title: 'Web Applications',
    description: 'Modern, responsive web applications using React, Next.js, and cutting-edge frameworks.'
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android with optimal performance.'
  },
  {
    icon: Server,
    title: 'Backend & API',
    description: 'Robust server-side architecture, RESTful and GraphQL APIs, and microservices design.'
  },
  {
    icon: Cloud,
    title: 'Cloud-Native',
    description: 'AWS, Azure, and GCP-based solutions with auto-scaling, serverless, and containerized deployments.'
  },
  {
    icon: Network,
    title: 'System Integration',
    description: 'Seamless integration with existing systems, third-party services, and legacy infrastructure.'
  }
];

const technologies = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'React', 'Next.js', 'Node.js', 'AWS', 'Azure', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes', 'GraphQL'
];

const portfolio = [
  {
    title: 'Enterprise Management Systems',
    description: 'Comprehensive ERP and business management platforms for large organizations.'
  },
  {
    title: 'Data Analytics Platforms',
    description: 'Real-time data visualization and analytics dashboards for data-driven decisions.'
  },
  {
    title: 'E-commerce Solutions',
    description: 'Scalable e-commerce platforms with payment processing and inventory management.'
  },
  {
    title: 'Healthcare Information Systems',
    description: 'HIPAA-compliant healthcare software for patient management and clinical operations.'
  }
];

export default function SoftwareEngineeringPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip noise-bg">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            loading="lazy"
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1600"
            alt="Software Engineering"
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
                Software Engineering
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.0] text-foreground mb-6 uppercase">
              Software Solutions<br />
              <span className="text-foreground/60">Built for Scale</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/60 font-light max-w-2xl leading-relaxed">
              Enterprise-grade software systems built for performance and scale. From concept to deployment, we engineer robust solutions that grow with your business.
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '150+', label: 'Projects Delivered' },
              { value: '99.9%', label: 'Uptime Guaranteed' },
              { value: '50+', label: 'Engineers' },
              { value: '15+', label: 'Years Experience' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-black text-foreground tracking-tight mb-2 tabular-nums">{stat.value}</div>
                <div className="text-foreground/60 text-xs font-bold uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="w-10 h-[1px] bg-primary" />
            <span className="text-link text-xs font-bold uppercase tracking-[0.35em]">What We Do</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-16 uppercase tracking-tight">
            Comprehensive Software Services
          </h2>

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

      {/* Technologies */}
      <section className="py-20 bg-foreground/[0.02]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-[1px] bg-primary" />
            <span className="text-link text-xs font-bold uppercase tracking-[0.35em]">Technologies</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-12 uppercase tracking-tight">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-5 py-3 rounded-full glass-premium text-sm font-bold text-foreground/70 hover:text-link hover:border-data/30 border border-foreground/5 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="w-10 h-[1px] bg-primary" />
            <span className="text-link text-xs font-bold uppercase tracking-[0.35em]">Portfolio</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-16 uppercase tracking-tight">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {portfolio.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-premium p-8 rounded-2xl border border-foreground/5 hover:border-data/30 transition-all group"
              >
                <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-link transition-colors">{project.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{project.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-foreground/[0.02]">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="w-10 h-[1px] bg-primary" />
            <span className="text-link text-xs font-bold uppercase tracking-[0.35em]">Our Process</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-16 uppercase tracking-tight">
            How We Work
          </h2>

          <div className="relative grid md:grid-cols-5 gap-4 md:pt-10">
            <div aria-hidden="true" className="hidden md:block absolute top-0 left-[10%] right-[10%] h-px bg-border" />
            <motion.div aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-20% 0px' }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} className="hidden md:block absolute top-0 left-[10%] right-[10%] h-px bg-data origin-left" />
            {[
              { step: '01', title: 'Discovery', desc: 'Requirements analysis & technical planning' },
              { step: '02', title: 'Design', desc: 'Architecture & UX/UI design' },
              { step: '03', title: 'Development', desc: 'Agile development & continuous integration' },
              { step: '04', title: 'Testing', desc: 'Quality assurance & security testing' },
              { step: '05', title: 'Deployment', desc: 'Launch & ongoing maintenance' },
            ].map((phase, i) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center p-6"
              >
                <span aria-hidden="true" className="hidden md:block absolute -top-[14px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-background border-2 border-data" />
                <div className="text-5xl font-black text-data tabular-nums mb-4">{phase.step}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{phase.title}</h3>
                <p className="text-foreground/60 text-sm">{phase.desc}</p>
              </motion.div>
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
                Start a Software Project
              </h2>
              <p className="text-foreground/60 text-lg mb-10 max-w-xl mx-auto">
                Ready to build something great? Let's discuss your software requirements and create a tailored solution for your business.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_hsla(220,100%,60%,0.3)]"
              >
                Let Us Build Something <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
