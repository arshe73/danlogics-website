import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden noise-bg">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none container mx-auto max-w-3xl px-6 pt-40 pb-24 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4">Error 404</p>
        <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-6">This page doesn't exist</h1>
        <p className="text-muted-foreground text-base md:text-lg mb-10">
          The link may be broken or the page may have moved.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-widest"
        >
          Back to the homepage
        </a>
      </main>
      <Footer />
    </div>
  );
}
