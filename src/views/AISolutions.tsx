import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Brain, Cpu, Database, Network, Zap, Shield, Sparkles, Binary, Bot, Check } from 'lucide-react';
import { Link } from '@/lib/router';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const services = [
  {
    icon: Brain,
    title: 'Custom AI Models',
    description: 'Bespoke large language models and predictive algorithms trained on your specific industry data.'
  },
  {
    icon: Binary,
    title: 'Machine Learning',
    description: 'Automated data processing and pattern recognition systems that scale with your operational volume.'
  },
  {
    icon: Bot,
    title: 'Intelligent Automation',
    description: 'RPA and AI-driven workflows that eliminate manual bottlenecks and reduce operational overhead.'
  },
  {
    icon: Network,
    title: 'Neural Architectures',
    description: 'Advanced deep learning systems designed for real-time video, audio, and sensor data analysis.'
  },
  {
    icon: Sparkles,
    title: 'Generative AI',
    description: 'Transformative content generation and AI-assisted creative tools for modern digital products.'
  },
  {
    icon: Shield,
    title: 'AI Security & Ethics',
    description: 'Ensuring your AI systems are robust, secure, and compliant with emerging global regulations.'
  }
];

const technologies = [
  'PyTorch', 'TensorFlow', 'OpenAI', 'Anthropic', 'LangChain', 'Pinecone', 'NVIDIA CUDA', 'Scikit-Learn', 'Hugging Face', 'AutoGPT', 'Vertex AI'
];

export default function AISolutionsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden noise-bg">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            loading="lazy"
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1600"
            alt="AI Solutions"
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
                Machine Intelligence
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.0] text-foreground mb-6 uppercase">
              Neural Systems<br />
              <span className="text-foreground/60">& AI Engineering</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/60 font-light max-w-2xl leading-relaxed">
              We architect and deploy advanced AI solutions that transform complex data into operational intelligence and scalable growth.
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
                <h3 className="text-xl font-bold text-foreground mb-3 uppercase tracking-tight">{service.title}</h3>
                <p className="text-foreground/60 leading-relaxed text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 border-y border-foreground/5 bg-foreground/[0.01]">
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-foreground/60 mb-12">Engineered with State-of-the-Art Intelligence</h2>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 opacity-40">
            {technologies.map(tech => (
              <span key={tech} className="px-6 py-3 rounded-xl border border-foreground/10 text-sm font-bold text-foreground hover:opacity-100 hover:border-primary transition-all cursor-default">{tech}</span>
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
              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 uppercase tracking-tight italic">
                Discuss Your AI Brief
              </h2>
              <p className="text-foreground/60 text-lg mb-10 max-w-xl mx-auto font-medium">
                Ready to integrate neural logic into your operations? Let's analyze your requirements and build an intelligent future.
              </p>
              <Link
                to="/initialize"
                className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20"
              >
                Let Us Build Something <ArrowRight className="w-5 h-5" />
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
