import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { ProofBar } from '@/components/sections/ProofBar';
import { AISlider } from '@/components/sections/AISlider';
import { Solutions } from '@/components/sections/Solutions';
import { WhoWeHelp } from '@/components/sections/WhoWeHelp';
import { VideoReviews } from '@/components/sections/VideoReviews';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Industries } from '@/components/sections/Industries';
import { Team } from '@/components/sections/Team';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white overflow-x-clip noise-bg w-full relative">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="w-full overflow-x-clip focus:outline-none">
        <Hero />
        <ProofBar />
        <TrustBar />
        <AISlider />
        <Solutions />
        <WhoWeHelp />
        <CaseStudies />
        <VideoReviews />
        <Industries />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
