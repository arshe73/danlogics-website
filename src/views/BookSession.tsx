import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, Clock, User, Mail, Building2, MessageSquare, Check, Loader2, Phone } from 'lucide-react';
import { Link } from '@/lib/router';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { toast } from 'react-hot-toast';
import { sendForm } from '@/lib/sendForm';



const timeSlots = [
  '09:00 – 09:30',
  '10:00 – 10:30',
  '11:00 – 11:30',
  '13:00 – 13:30',
  '14:00 – 14:30',
  '15:00 – 15:30',
];

const topics = [
  { id: 'ai', label: 'AI & Automation Strategy', desc: 'How AI can transform your operations.' },
  { id: 'software', label: 'Software Architecture', desc: 'Platform design and engineering roadmap.' },
  { id: 'hardware', label: 'Hardware Integration', desc: 'Embedded systems and IoT solutions.' },
  { id: 'digital', label: 'Digital Transformation', desc: 'Full enterprise modernization strategy.' },
  { id: 'other', label: 'General Inquiry', desc: 'Explore what Danlogics can do for you.' },
];

export default function BookSession() {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', company: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !selectedTopic) {
      toast.error('Please fill in your name, email and select a topic.');
      return;
    }

    setIsSubmitting(true);
    try {
      const topicLabel = topics.find(t => t.id === selectedTopic)?.label || selectedTopic;

      await sendForm('session', {
        Name: formData.name,
        Email: formData.email,
        Company: formData.company,
        Phone: formData.phone,
        Topic: topicLabel,
        'Preferred slot': selectedSlot || 'Flexible',
        Message: formData.message,
      });

      setIsSubmitted(true);
      toast.success('Session request received. We will confirm within 24 hours.');
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('Submission failed. Please email info@danlogics.com directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden noise-bg w-full relative">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-12 sm:pb-20 overflow-hidden w-full">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_hsla(var(--primary)_/_0.08)_0%,_transparent_70%)]" />
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism mb-6 sm:mb-8">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-foreground/70">Direct CEO Access</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.0] text-foreground mb-4 sm:mb-6 uppercase px-2 sm:px-0">
              Schedule a<br />
              <span className="text-foreground/60">Strategy Session</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-lg max-w-xl mx-auto leading-relaxed">
              A direct 30-minute conversation with our CEO to assess your project, align on vision,
              and map a clear path forward. No sales pitch — pure engineering strategy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Session Info Cards */}
      <section className="pb-8 sm:pb-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-10 sm:mb-16">
            {[
              { icon: Clock, label: '30 Minutes', sub: 'Focused & efficient' },
              { icon: User, label: 'CEO Direct', sub: 'No intermediaries' },
              { icon: Calendar, label: 'Within 48h', sub: 'Fast confirmation' },
            ].map((item) => (
              <div key={item.label} className="glass-premium rounded-xl sm:rounded-2xl p-3 sm:p-6 text-center">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2 sm:mb-3">
                  <item.icon className="w-4 h-4 sm:w-6 sm:h-6 text-primary" />
                </div>
                <p className="font-bold text-xs sm:text-sm text-foreground uppercase tracking-tight">{item.label}</p>
                <p className="text-muted-foreground text-xs sm:text-xs mt-0.5 sm:mt-1">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="pb-20 sm:pb-32 px-4 sm:px-6">
        <div className="container mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="space-y-8 sm:space-y-10"
              >
                {/* Step 1 – Session Topic */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4 sm:mb-6 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">1</span>
                    What would you like to discuss?
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {topics.map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopic(topic.id)}
                        aria-pressed={selectedTopic === topic.id}
                        className={`p-4 sm:p-5 rounded-xl text-left transition-all duration-300 border ${
                          selectedTopic === topic.id
                            ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                            : 'bg-foreground/[0.02] border-foreground/5 hover:border-primary/30 text-foreground'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className={`font-bold text-xs sm:text-sm uppercase tracking-tight ${selectedTopic === topic.id ? 'text-white' : 'text-foreground'}`}>
                              {topic.label}
                            </p>
                            <p className={`text-xs mt-1 leading-relaxed ${selectedTopic === topic.id ? 'text-white/60' : 'text-muted-foreground'}`}>
                              {topic.desc}
                            </p>
                          </div>
                          {selectedTopic === topic.id && (
                            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3" />
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2 – Preferred Time */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4 sm:mb-6 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">2</span>
                    Preferred time slot <span className="text-foreground/60 normal-case tracking-normal font-normal ml-1">(optional)</span>
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot === selectedSlot ? '' : slot)}
                        aria-pressed={selectedSlot === slot}
                        className={`py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all border ${
                          selectedSlot === slot
                            ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                            : 'bg-foreground/[0.02] border-foreground/5 hover:border-primary/30 text-foreground'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-foreground/60 mt-3 uppercase tracking-widest">CET timezone — Mon–Fri</p>
                </div>

                {/* Step 3 – Contact Info */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4 sm:mb-6 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">3</span>
                    Your details
                  </p>
                  <div className="bg-background rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-foreground/5 space-y-5 sm:space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <label htmlFor="bs-name" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2 flex items-center gap-1.5">
                          <User className="w-3 h-3" aria-hidden="true" /> Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          id="bs-name"
                          name="name"
                          autoComplete="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-3.5 px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="bs-email" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2 flex items-center gap-1.5">
                          <Mail className="w-3 h-3" aria-hidden="true" /> Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          id="bs-email"
                          name="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-3.5 px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="bs-company" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2 flex items-center gap-1.5">
                          <Building2 className="w-3 h-3" aria-hidden="true" /> Organization
                        </label>
                        <input
                          type="text"
                          id="bs-company"
                          name="company"
                          autoComplete="organization"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Company name"
                          className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-3.5 px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="bs-phone" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2 flex items-center gap-1.5">
                          <Phone className="w-3 h-3" aria-hidden="true" /> Phone
                        </label>
                        <input
                          type="tel"
                          id="bs-phone"
                          name="phone"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+45 xx xx xx xx"
                          className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-3.5 px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60 text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="bs-message" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2 flex items-center gap-1.5">
                        <MessageSquare className="w-3 h-3" aria-hidden="true" /> Briefly describe your challenge
                      </label>
                      <textarea
                        id="bs-message"
                        name="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="What are you looking to achieve? What challenges are you facing?"
                        rows={4}
                        className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl py-3.5 px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-foreground placeholder:text-foreground/60 text-sm resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <Link to="/" className="text-xs font-bold uppercase tracking-widest text-foreground/60 hover:text-foreground transition-colors">
                    ← Back to Home
                  </Link>
                  <button
                    type="submit"
                    disabled={isSubmitting || !formData.name || !formData.email || !selectedTopic}
                    className={`w-full sm:w-auto flex items-center justify-center gap-3 px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
                      isSubmitting || !formData.name || !formData.email || !selectedTopic
                        ? 'bg-foreground/10 text-foreground/60 cursor-not-allowed'
                        : 'bg-primary text-white hover:scale-105 active:scale-95 shadow-[0_0_40px_hsla(220,100%,60%,0.3)]'
                    }`}
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        Schedule My Session
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16 sm:py-24"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin opacity-20" />
                  <Check className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-foreground mb-4 uppercase">Session Requested</h2>
                <p className="text-foreground/60 text-base sm:text-lg mb-10 max-w-md mx-auto leading-relaxed">
                  Our CEO will personally review your request and reach out within 24 hours to confirm your strategy session.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 sm:py-5 bg-foreground text-background font-bold uppercase tracking-widest text-xs rounded-xl transition-all hover:scale-105"
                  >
                    Return Home <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/lets-build-something"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 sm:py-5 glass-morphism text-foreground font-bold uppercase tracking-widest text-xs rounded-xl transition-all hover:bg-foreground/5"
                  >
                    Submit Project Brief
                  </Link>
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
