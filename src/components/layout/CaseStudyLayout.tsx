import React from 'react';
import { motion } from 'framer-motion';
import { ScrollLine, TimelineDot } from '@/components/fx/ScrollLine';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '@/lib/router';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface Metric {
  value: string;
  label: string;
}

interface Phase {
  number: string;
  title: string;
  description: string;
}

interface CaseStudyData {
  category: string;
  title: string;
  subtitle: string;
  heroImage: string;
  client: string;
  industry: string;
  timeline: string;
  teamSize: string;
  overview: string;
  challenge: string;
  challengePoints: string[];
  solution: string;
  solutionPoints: string[];
  phases: Phase[];
  metrics: Metric[];
  technologies: string[];
  outcome: string;
  testimonial?: { quote: string; author: string; role: string };
  nextCase: { title: string; href: string };
}

interface Props {
  data: CaseStudyData;
}

export function CaseStudyLayout({ data }: Props) {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip noise-bg w-full relative">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden w-full">
        <div className="absolute inset-0">
          <img
            loading="lazy"
            src={data.heroImage}
            alt={data.title}
            className="w-full h-full object-cover grayscale opacity-[0.14] dark:opacity-[0.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-data/10 rounded-full blur-[180px] pointer-events-none" />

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
              Back to Case Studies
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
                {data.category}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.0] text-foreground mb-6 uppercase">
              {data.title}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-foreground/60 font-light max-w-2xl leading-relaxed">
              {data.subtitle}
            </p>
          </motion.div>

          {/* Meta strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-foreground/10"
          >
            {[
              { label: 'Client', value: data.client },
              { label: 'Industry', value: data.industry },
              { label: 'Timeline', value: data.timeline },
              { label: 'Team Size', value: data.teamSize },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-foreground/60 text-xs font-bold uppercase tracking-[0.3em] mb-1">
                  {item.label}
                </p>
                <p className="text-foreground font-semibold text-sm">{item.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-20 border-y border-foreground/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {data.metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-black text-proof tracking-tight mb-2 tabular-nums">
                  {metric.value}
                </div>
                <div className="text-foreground/60 text-xs font-bold uppercase tracking-[0.25em]">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
            <div>
              <div className="flex items-center gap-2 text-link mb-4">
                <div className="w-8 h-[1px] bg-primary" />
                <span className="text-xs font-bold uppercase tracking-[0.35em]">Overview</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-foreground">
                Project Overview
              </h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-foreground/70 text-lg leading-relaxed"
            >
              {data.overview}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="py-24 bg-foreground/[0.02]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Challenge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-premium rounded-3xl p-10"
            >
              <div className="flex items-center gap-2 text-foreground/60 mb-6">
                <div className="w-6 h-[1px] bg-foreground/30" />
                <span className="text-xs font-bold uppercase tracking-[0.35em]">The Challenge</span>
              </div>
              <p className="text-foreground/80 text-base leading-relaxed mb-8">{data.challenge}</p>
              <ul className="space-y-3">
                {data.challengePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-foreground/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground/30 mt-1.5 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Solution */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-premium rounded-3xl p-10 border border-data/15"
            >
              <div className="flex items-center gap-2 text-link mb-6">
                <div className="w-6 h-[1px] bg-primary" />
                <span className="text-xs font-bold uppercase tracking-[0.35em]">Our Solution</span>
              </div>
              <p className="text-foreground/80 text-base leading-relaxed mb-8">{data.solution}</p>
              <ul className="space-y-3">
                {data.solutionPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-foreground/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Delivery Phases */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-[1px] bg-primary" />
            <span className="text-link text-xs font-bold uppercase tracking-[0.35em]">Execution</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-16">
            How We Delivered It
          </h2>

          <ScrollLine>
            {data.phases.map((phase, i) => (
              <motion.div
                key={phase.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative grid lg:grid-cols-[120px_1fr] gap-8 py-10 border-t border-foreground/5 group hover:border-data/30 transition-colors"
              >
                <TimelineDot />
                <div>
                  <span className="text-5xl font-black text-data tabular-nums transition-colors leading-none">
                    {phase.number}
                  </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-start md:gap-12">
                  <h3 className="text-foreground font-bold text-xl mb-3 md:mb-0 md:w-56 flex-shrink-0 group-hover:text-link transition-colors">
                    {phase.title}
                  </h3>
                  <p className="text-foreground/60 leading-relaxed">{phase.description}</p>
                </div>
              </motion.div>
            ))}
          </ScrollLine>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 border-y border-foreground/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <p className="text-foreground/60 text-xs font-bold uppercase tracking-[0.35em] mb-8">
            Technology Stack
          </p>
          <div className="flex flex-wrap gap-3">
            {data.technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full glass-premium text-xs font-bold text-foreground/60 hover:text-link hover:border-data/30 border border-foreground/5 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
            <div>
              <div className="flex items-center gap-2 text-link mb-4">
                <div className="w-8 h-[1px] bg-primary" />
                <span className="text-xs font-bold uppercase tracking-[0.35em]">Results</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-foreground">
                Business Impact
              </h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-foreground/70 text-lg leading-relaxed"
            >
              {data.outcome}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {data.testimonial && (
        <section className="py-24 bg-foreground/[0.02]">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-premium rounded-3xl p-12 md:p-16 border border-data/15"
            >
              <div className="text-identity-text text-5xl font-black mb-8 leading-none">"</div>
              <p className="text-foreground text-xl md:text-2xl font-light leading-relaxed mb-10 italic">
                {data.testimonial.quote}
              </p>
              <div className="border-t border-foreground/10 pt-8">
                <p className="text-foreground font-bold">{data.testimonial.author}</p>
                <p className="text-foreground/60 text-sm mt-1">{data.testimonial.role}</p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Next case */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-foreground/60 text-xs font-bold uppercase tracking-[0.35em] mb-3">
                Next Case Study
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                {data.nextCase.title}
              </h3>
            </div>
            <Link
              to={data.nextCase.href}
              className="w-16 h-16 rounded-full glass-premium flex items-center justify-center text-foreground hover:text-white hover:bg-primary transition-all group"
            >
              <ArrowRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
