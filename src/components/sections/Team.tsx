import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { IMAGES } from '@/data/images';

const team: { name: string; role: string; image: string; bio: string; linkedin?: string }[] = [
  {
    name: 'M. Arshad Anjum',
    role: 'CEO & Founder',
    image: IMAGES.teamArshad,
    bio: 'Visionary leader focused on architecting scalable digital foundations.',
    linkedin: 'https://www.linkedin.com/in/muhammad-arshad-anjum/',
  },
  {
    name: 'Irfan Saeed',
    role: 'Chief Technical Officer',
    image: IMAGES.teamIrfan,
    bio: 'Expert in scalable technology strategy, system architecture, and leading high-performing engineering teams.',
  },
  {
    name: 'Ateeb',
    role: 'Social Media Executive',
    image: IMAGES.teamAteeb,
    bio: 'Skilled in managing social media platforms, crafting engaging content, and driving audience growth through data-driven strategies.',
  },
];

function TeamCard({ member }: { member: typeof team[0] }) {
  return (
    <div className="group relative">
      <div className="relative aspect-[4/5] rounded-2xl sm:rounded-[2rem] overflow-hidden mb-3 sm:mb-4 glass-premium">
        <img
          loading="lazy"
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover object-top transition-all duration-500 grayscale group-hover:grayscale-0 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />

        {member.linkedin && (
        <div className="absolute bottom-4 left-4 flex gap-2 transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 transition-all duration-500">
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
            className="w-11 h-11 rounded-xl glass-premium flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        )}
      </div>

      <div className="px-1">
        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-0.5 leading-tight group-hover:text-link transition-colors">
          {member.name}
        </h3>
        <p className="text-identity-text font-bold text-xs uppercase tracking-widest mb-2">{member.role}</p>
        <p className="text-muted-foreground text-xs leading-relaxed max-w-[200px]">
          {member.bio}
        </p>
      </div>
    </div>
  );
}

export function Team() {
  return (
    <section id="who-we-are" className="py-6 sm:py-12 md:py-20 px-4 sm:px-6 bg-background overflow-hidden relative transition-colors duration-500">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-5 sm:mb-8 md:mb-12 gap-4 sm:gap-6 md:gap-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 glass-morphism px-4 py-2 rounded-full mb-5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-foreground/60">Core Leadership</span>
            </motion.div>

            <h2 className="text-xl sm:text-2xl md:text-5xl font-black tracking-tighter text-foreground leading-[1.1] uppercase transition-colors duration-500">
              The Minds Behind <br />
              <span className="text-foreground/60 dark:text-foreground/60 transition-colors duration-500">Danlogics.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-medium border-l-2 border-primary/20 pl-8 transition-colors duration-500">
              Danlogics is powered by a multidisciplinary team of engineers, designers, and technology strategists
              dedicated to building intelligent digital systems.
            </p>
          </div>
        </div>

        {/* Mobile: horizontal scroll */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4 sm:hidden">
          {team.map((member) => (
            <div key={member.name} className="snap-start shrink-0 w-[65vw]">
              <TeamCard member={member} />
            </div>
          ))}
        </div>

        {/* Desktop: grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {team.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
