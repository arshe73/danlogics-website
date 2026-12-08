import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Linkedin, Facebook, Twitter } from 'lucide-react';
import { Link } from '@/lib/router';
import { IMAGES } from '@/data/images';

export function Footer() {
  return (
    <footer className="bg-background text-foreground py-10 sm:py-14 md:py-20 px-4 sm:px-6 relative overflow-hidden border-t border-foreground/[0.05] transition-colors duration-500">
      <div className="absolute inset-0 grid-overlay opacity-[0.02] pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="inline-block mb-5 hover:opacity-80 transition-opacity">
              <img
                src={IMAGES.logoColor}
                alt="Danlogics Enterprise Systems"
                className="h-8 w-auto block dark:hidden"
              />
              <img
                src={IMAGES.logoWhite}
                alt="Danlogics Enterprise Systems"
                className="h-8 w-auto hidden dark:block"
              />
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6 text-sm leading-relaxed font-medium">
              Danlogics is an AI engineering and technology company building intelligent software,
              hardware systems, and digital products that help organizations innovate, automate, and scale.
            </p>
            <div className="flex gap-3 sm:gap-4">
              {[
                { icon: Instagram, href: 'https://www.instagram.com/dan_logics/', label: 'Instagram' },
                { icon: Linkedin, href: 'https://www.linkedin.com/company/contact-danlogics/', label: 'LinkedIn' },
                { icon: Facebook, href: 'https://facebook.com/danlogics', label: 'Facebook' },
                { icon: Twitter, href: 'https://x.com/danlogics', label: 'X / Twitter' },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Danlogics on ${item.label} (opens in a new tab)`}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl glass-morphism flex items-center justify-center hover:bg-primary transition-all group text-foreground/60 hover:text-white"
                >
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-2">
            <h4 className="font-bold mb-4 lg:mb-5 text-foreground/60 uppercase tracking-[0.3em] text-xs">Capabilities</h4>
            <ul className="space-y-3 text-muted-foreground text-xs font-bold uppercase tracking-widest">
              <li><Link to="/solutions/ai-solutions" className="hover:text-primary transition-colors">AI & Automation</Link></li>
              <li><Link to="/solutions/software-engineering" className="hover:text-primary transition-colors">Software Engineering</Link></li>
              <li><Link to="/solutions/hardware-engineering" className="hover:text-primary transition-colors">Hardware Innovation</Link></li>
              <li><Link to="/solutions/product-design" className="hover:text-primary transition-colors">Product Design</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="font-bold mb-4 lg:mb-5 text-foreground/60 uppercase tracking-[0.3em] text-xs">Company</h4>
            <ul className="space-y-3 text-muted-foreground text-xs font-bold uppercase tracking-[0.15em]">
              <li><Link to="/focus-areas" className="hover:text-primary transition-colors">Focus Areas</Link></li>
              <li><Link to="/" hash="who-we-are" className="hover:text-primary transition-colors">Our Team</Link></li>
              <li><Link to="/" hash="work" className="hover:text-primary transition-colors">Case Studies</Link></li>
              <li><Link to="/book-session" className="hover:text-primary transition-colors">Book CEO Session</Link></li>
              <li><Link to="/initialize" className="hover:text-primary transition-colors">Start a Project</Link></li>
            </ul>
          </div>

          {/* Offices */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            {/* Head Office — Denmark */}
            <div className="glass-morphism p-5 sm:p-6 rounded-2xl relative overflow-hidden group">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl" role="img" aria-label="Danish flag">🇩🇰</span>
                <h4 className="font-black text-foreground text-sm uppercase tracking-tighter transition-colors duration-500">Head Office</h4>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed font-medium mb-3">
                Brønshøj,<br />
                Copenhagen, Denmark
              </p>
              <a href="tel:+4581181664" className="text-primary font-bold text-xs tracking-widest uppercase flex items-center gap-2 group/link mb-2 block">
                +45 81 18 16 64
                <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
              </a>
              <a href="mailto:info@danlogics.com" className="text-primary font-bold text-xs tracking-widest uppercase flex items-center gap-2 group/link">
                info@danlogics.com
                <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
              </a>
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/8 rounded-full blur-2xl group-hover:bg-primary/15 transition-colors duration-700" />
            </div>

            {/* Development Centre — Pakistan */}
            <div className="glass-morphism p-5 sm:p-6 rounded-2xl relative overflow-hidden group">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl" role="img" aria-label="Pakistan flag">🇵🇰</span>
                <h4 className="font-black text-foreground text-sm uppercase tracking-tighter transition-colors duration-500">Development Centre</h4>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed font-medium mb-3">
                14, First Floor, Syed Ashiq Hussain Road,<br />
                Shama Chowk, Lahore, Pakistan
              </p>
              <a href="mailto:info@danlogics.com" className="text-primary font-bold text-xs tracking-widest uppercase flex items-center gap-2 group/link">
                info@danlogics.com
                <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
              </a>
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/8 rounded-full blur-2xl group-hover:bg-primary/15 transition-colors duration-700" />
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 border-t border-foreground/[0.05] flex flex-col md:flex-row justify-between items-center gap-4 text-xs sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.25em] text-foreground/60">
          <p>© {new Date().getFullYear()} Danlogics Enterprise Systems. All rights reserved.</p>
          <div className="flex gap-8 sm:gap-12">
            <a href="#" className="hover:text-foreground transition-colors">Legal</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
