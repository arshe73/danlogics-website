import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export type LegalSection = { heading: string; body: React.ReactNode };

export default function LegalPage({ eyebrow, title, intro, updated, sections }: { eyebrow: string; title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip noise-bg">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none container mx-auto max-w-6xl px-6 pt-40 pb-24">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-[1px] bg-primary" />
          <span className="text-link text-xs font-bold uppercase tracking-[0.35em]">{eyebrow}</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">{title}</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mb-3">{intro}</p>
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-subtle mb-16">Last updated {updated}</p>
        <div className="grid lg:grid-cols-12 gap-12">
          <nav aria-label="On this page" className="hidden lg:block lg:col-span-3">
            <ol className="sticky top-32 space-y-3 border-l border-border pl-5 text-sm">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#s${i + 1}`} className="text-muted-foreground hover:text-foreground transition-colors">
                    <span className="font-mono text-data mr-2">{String(i + 1).padStart(2, '0')}</span>{s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="lg:col-span-9 max-w-[68ch] space-y-12">
            {sections.map((s, i) => (
              <section key={s.heading} id={`s${i + 1}`} className="scroll-mt-32">
                <h2 className="text-2xl font-bold mb-4"><span className="font-mono text-data text-base mr-3">{String(i + 1).padStart(2, '0')}</span>{s.heading}</h2>
                <div className="text-muted-foreground leading-relaxed space-y-4 [&_a]:text-link [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-foreground">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
