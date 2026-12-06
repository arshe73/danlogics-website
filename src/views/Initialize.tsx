import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Rocket, 
  Layers, 
  Zap, 
  MessageSquare, 
  Users, 
  Target, 
  Loader2, 
  ShieldCheck,
  Brain
} from 'lucide-react';
import { Link } from '@/lib/router';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { sendForm } from '@/lib/sendForm';
import { toast } from 'react-hot-toast';

const steps = [
  {
    id: 1,
    title: 'What type of project?',
    subtitle: 'Select the primary category',
    options: [
      { id: 'software', label: 'Software Systems', icon: Layers, desc: 'Enterprise-grade custom software & platform architecture.' },
      { id: 'ai', label: 'AI & Automation', icon: Brain, desc: 'Neural architectures and intelligent automation systems.' },
      { id: 'hardware', label: 'Hardware Innovation', icon: Zap, desc: 'Embedded systems and integrated hardware engineering.' },
      { id: 'product', label: 'Product Design', icon: Target, desc: 'Strategic UX/UI design and systems thinking.' },
    ]
  },
  {
    id: 2,
    title: 'Project scope',
    subtitle: 'What is the approximate timeline?',
    options: [
      { id: 'urgent', label: 'Urgent', desc: 'Need to start immediately' },
      { id: '1-3', label: '1-3 Months', desc: 'Short-term project' },
      { id: '3-6', label: '3-6 Months', desc: 'Medium-term engagement' },
      { id: '6+', label: '6+ Months', desc: 'Long-term partnership' },
    ]
  },
  {
    id: 3,
    title: 'Team requirements',
    subtitle: 'How would you like to engage?',
    options: [
      { id: 'full', label: 'Full Team', desc: 'End-to-end delivery team' },
      { id: 'augment', label: 'Team Augmentation', desc: 'Supplement your existing team' },
      { id: 'expert', label: 'Expert Consultation', desc: 'Specialized skills for specific tasks' },
      { id: 'mvp', label: 'MVP Development', desc: 'Rapid prototyping and launch' },
    ]
  },
  {
    id: 4,
    title: 'Almost done',
    subtitle: 'Where should we send the response?',
    fields: true
  }
];

export default function InitializePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<number, string>>({});
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    company: '', 
    message: '', 
    budget: '' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSelect = (optionId: string) => {
    setSelections({ ...selections, [currentStep]: optionId });
  };

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      if (!formData.name.trim() || !formData.email.trim()) {
        toast.error('Please add your name and email so we can reply.');
        return;
      }

      setIsSubmitting(true);
      try {
        await sendForm('project', {
          Name: formData.name,
          Email: formData.email,
          Company: formData.company,
          'Project type': steps[0].options?.find((o) => o.id === selections[0])?.label || selections[0],
          Timeline: steps[1].options?.find((o) => o.id === selections[1])?.label || selections[1],
          'Engagement model': steps[2].options?.find((o) => o.id === selections[2])?.label || selections[2],
          Budget: formData.budget,
          Description: formData.message,
        });

        setIsSubmitted(true);
        toast.success('Strategy session initiated.');
      } catch (error) {
        console.error('Submission error:', error);
        toast.error('Sending failed. Please email info@danlogics.com directly.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const step = steps[currentStep];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden noise-bg w-full relative">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      <section className="relative pt-40 pb-20 overflow-hidden w-full">
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism mb-8">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-foreground/70">Secure Initialization</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.0] text-foreground mb-6 uppercase px-4 sm:px-0">
              Project<br />
              <span className="text-foreground/60">Brief</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 pb-40">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="flex items-center justify-center gap-2 mb-16">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i <= currentStep ? 'bg-primary w-12' : 'bg-foreground/10 w-6'
                }`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 uppercase tracking-tight italic">{step.title}</h2>
                  <p className="text-foreground/60 font-medium tracking-widest text-xs uppercase">{step.subtitle}</p>
                </div>

                {step.fields ? (
                  <div className="bg-background rounded-3xl p-8 md:p-12 border border-foreground/5 relative overflow-hidden">
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-2">
                        <label htmlFor="proj-name" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Full Name *</label>
                        <input
                          type="text"
                          id="proj-name"
                          name="name"
                          autoComplete="name"
                          required
                          aria-required="true"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Nordic Tech Lead"
                          className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-4 px-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="proj-email" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Email Address *</label>
                        <input
                          type="email"
                          id="proj-email"
                          name="email"
                          autoComplete="email"
                          required
                          aria-required="true"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="client@enterprise.com"
                          className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-4 px-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="proj-company" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Organization</label>
                        <input
                          type="text"
                          id="proj-company"
                          name="company"
                          autoComplete="organization"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Global Holdings Ltd"
                          className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-4 px-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="proj-budget" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Estimated Budget</label>
                        <input
                          type="text"
                          id="proj-budget"
                          name="budget"
                          autoComplete="off"
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          placeholder="e.g. $100k - $250k"
                          className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-4 px-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="proj-message" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Project Brief</label>
                      <textarea
                        id="proj-message"
                        name="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your requirements..."
                        rows={6}
                        className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-4 px-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60"
                      />
                    </div>


                  </div>
                ) : (
                  <div className="flex flex-col gap-4 max-w-xl mx-auto">
                    {step.options?.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleSelect(option.id)}
                        aria-pressed={selections[currentStep] === option.id}
                        className={`group p-6 rounded-xl text-left transition-all duration-300 relative overflow-hidden border ${
                          selections[currentStep] === option.id
                            ? 'bg-primary text-white border-primary shadow-xl shadow-primary/20 scale-[1.02]'
                            : 'bg-foreground/[0.02] border-foreground/5 hover:border-primary/30'
                        }`}
                      >
                        <div className="flex items-center gap-6">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                            selections[currentStep] === option.id
                              ? 'bg-white/20'
                              : 'bg-primary/5 text-primary'
                          }`}>
                            {option.icon ? <option.icon className="w-6 h-6" /> : <Rocket className="w-6 h-6" />}
                          </div>
                          <div className="flex-1">
                            <h3 className={`font-bold text-base uppercase tracking-tight ${
                              selections[currentStep] === option.id ? 'text-white' : 'text-foreground'
                            }`}>
                              {option.label}
                            </h3>
                            <p className={`text-xs leading-relaxed ${
                              selections[currentStep] === option.id ? 'text-white/60' : 'text-foreground/60'
                            }`}>
                              {option.desc}
                            </p>
                          </div>
                          {selections[currentStep] === option.id && (
                            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between mt-12">
                  <button
                    onClick={handleBack}
                    disabled={currentStep === 0 || isSubmitting}
                    className={`flex items-center gap-2 font-bold text-xs uppercase tracking-widest transition-all ${
                      currentStep === 0 || isSubmitting
                        ? 'text-foreground/60 cursor-not-allowed'
                        : 'text-foreground/60 hover:text-foreground'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={isSubmitting || (currentStep === steps.length - 1 ? !formData.email : !selections[currentStep])}
                    className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
                      (isSubmitting || (currentStep === steps.length - 1 ? !formData.email : !selections[currentStep]))
                        ? 'bg-foreground/10 text-foreground/60 cursor-not-allowed'
                        : 'bg-primary text-white hover:scale-105 active:scale-95 shadow-[0_0_30px_hsla(220,100%,60%,0.3)]'
                    }`}
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      currentStep === steps.length - 1 ? 'Send Request' : 'Next Parameter'
                    )}
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin opacity-20" />
                  <Rocket className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-4xl font-black text-foreground mb-4 uppercase italic">Systems Initiated</h2>
                <p className="text-foreground/60 text-lg mb-12 max-w-md mx-auto leading-relaxed">
                  The engineering track has been established. Our technical directors are reviewing your brief and will coordinate a strategy session within 24 hours.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-5 bg-foreground text-background font-bold uppercase tracking-widest text-xs rounded-xl transition-all hover:scale-105"
                  >
                    Dashboard <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="mailto:info@danlogics.com"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-5 glass-morphism text-foreground font-bold uppercase tracking-widest text-xs rounded-xl transition-all hover:bg-foreground/5"
                  >
                    Expert Support
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
