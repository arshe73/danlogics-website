import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Loader2 } from 'lucide-react';
import { Link } from '@/lib/router';
import { sendForm } from '@/lib/sendForm';
import { toast } from 'react-hot-toast';

const contactInfo = [
  {
    icon: Phone,
    label: 'Call Us',
    value: '+45 81 18 16 64',
    subValue: 'Available for Urgent Queries',
    href: 'tel:+4581181664',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'info@danlogics.com',
    subValue: 'Direct Project Inquiry',
    href: 'mailto:info@danlogics.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Brønshøj, Copenhagen, Denmark',
    subValue: 'Nordic Operations Hub',
    href: null,
  },
];

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', budget: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.name) {
      toast.error('Please fill in your name and email.');
      return;
    }

    setIsSubmitting(true);
    try {
      await sendForm('brief', {
        Name: formData.name,
        Email: formData.email,
        Company: formData.company,
        Budget: formData.budget,
        'Project description': formData.message,
      });

      toast.success('Brief received. We\'ll be in touch within 24 hours.');
      setFormData({ name: '', email: '', company: '', budget: '', message: '' });
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error('Submission failed. Please email info@danlogics.com directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-10 sm:py-16 md:py-24 px-4 sm:px-6 bg-background relative overflow-hidden transition-colors duration-500">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-primary mb-4"
            >
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs font-bold uppercase tracking-[0.3em]">Get in Touch</span>
            </motion.div>

            <h2 className="text-2xl sm:text-3xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6 sm:mb-8 md:mb-10 transition-colors duration-500">
              Ready to <br />
              <span className="text-foreground/60 dark:text-foreground/60 transition-colors duration-500">Build?</span>
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg mb-8 sm:mb-10 transition-colors duration-500">
              Tell us about your project or challenge. Our team will review your requirements
              and schedule a consultation to explore the best solution for your business.
            </p>

            <div className="grid gap-5 sm:gap-6 mb-8 sm:mb-10">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-center gap-5 group">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl glass-premium flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0">
                    <info.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    {info.href ? (
                      <a href={info.href} className="text-foreground font-bold text-base sm:text-lg mb-0.5 hover:text-primary transition-colors block">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-bold text-base sm:text-lg mb-0.5 transition-colors duration-500">{info.value}</p>
                    )}
                    <p className="text-muted-foreground font-medium text-xs uppercase tracking-widest">{info.subValue}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-premium p-5 sm:p-8 rounded-2xl sm:rounded-[2.5rem] relative overflow-hidden group">
              <p className="text-foreground font-bold text-sm mb-1 relative z-10 transition-colors duration-500">Book a 30-Min Strategy Session with our CEO</p>
              <p className="text-muted-foreground text-xs mb-5 relative z-10 transition-colors duration-500">Direct access — no intermediaries, no sales pitch.</p>
              <Link
                to="/book-session"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-bold text-xs hover:scale-105 transition-all duration-300 tracking-widest uppercase relative z-10"
              >
                Schedule Session
              </Link>
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-16 translate-x-16 group-hover:bg-primary/20 transition-colors" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-premium p-5 sm:p-8 lg:p-14 rounded-2xl sm:rounded-[3rem] text-foreground relative"
          >
            <div className="absolute inset-0 nordic-grid opacity-10 pointer-events-none rounded-[3rem]" />
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 leading-tight relative z-10 text-foreground transition-colors duration-500">Project Brief</h3>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 relative z-10">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="brief-name" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Name *</label>
                  <input
                    type="text"
                    required
                    id="brief-name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full bg-foreground/[0.03] dark:bg-foreground/5 border border-foreground/10 rounded-xl sm:rounded-2xl py-3 sm:py-4 px-4 sm:px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-sm text-foreground placeholder:text-foreground/60"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="brief-email" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Email *</label>
                  <input
                    type="email"
                    required
                    id="brief-email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Work Email"
                    className="w-full bg-foreground/[0.03] dark:bg-foreground/5 border border-foreground/10 rounded-xl sm:rounded-2xl py-3 sm:py-4 px-4 sm:px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-sm text-foreground placeholder:text-foreground/60"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="brief-company" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Company</label>
                  <input
                    type="text"
                    id="brief-company"
                    name="company"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Organization Name"
                    className="w-full bg-foreground/[0.03] dark:bg-foreground/5 border border-foreground/10 rounded-xl sm:rounded-2xl py-3 sm:py-4 px-4 sm:px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-sm text-foreground placeholder:text-foreground/60"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="brief-budget" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Project Budget</label>
                  <input
                    type="text"
                    id="brief-budget"
                    name="budget"
                    autoComplete="off"
                    value={formData.budget}
                    onChange={e => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="e.g. $50k – $100k"
                    className="w-full bg-foreground/[0.03] dark:bg-foreground/5 border border-foreground/10 rounded-xl sm:rounded-2xl py-3 sm:py-4 px-4 sm:px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-sm text-foreground placeholder:text-foreground/60"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="brief-message" className="text-xs font-bold uppercase tracking-widest text-foreground/60 ml-2">Project Description</label>
                <textarea
                  id="brief-message"
                    name="message"
                    autoComplete="off"
                    value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your technical requirements..."
                  rows={4}
                  className="w-full bg-foreground/[0.03] dark:bg-foreground/5 border border-foreground/10 rounded-xl sm:rounded-2xl py-3 sm:py-4 px-4 sm:px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus:border-primary transition-all font-medium text-sm text-foreground placeholder:text-foreground/60 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary-glow text-white px-8 sm:px-10 py-3.5 sm:py-5 rounded-full font-bold tracking-widest uppercase transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-primary/20 text-xs flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : 'Submit Request'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
