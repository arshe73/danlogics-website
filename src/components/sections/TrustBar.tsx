import React from 'react';
import { motion } from 'framer-motion';

const clients = [
  'Hallo Denmark',
  'Indigo Links Australia',
  'Nordia-iff',
  'Anas-malerfirma',
  'Animal hospital of Aurora',
  'Ansar Al Mashair Laundry',
  'Climrate',
  'cykelmov',
  'Fbrenseri',
  'Greenklar',
  'King road animal hospital',
  'ldpetvet Clinic',
  'Taxcentric Australia',
  'Valiant Security Canada'
];

export function TrustBar() {
  const duplicatedClients = [...clients, ...clients, ...clients];

  return (
    <section className="bg-foreground/[0.04] dark:bg-white/[0.03] py-8 sm:py-10 border-y border-foreground/10 transition-colors duration-500 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

      <div className="flex relative">
        <motion.div
          animate={{
            x: ["-50%", "0%"],
          }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex whitespace-nowrap gap-12 sm:gap-24 px-12"
        >
          {duplicatedClients.map((name, idx) => (
            <div key={idx} className="flex items-center gap-3 group opacity-60 hover:opacity-100 transition-opacity duration-300">
              <div className="w-1 h-1 rounded-full bg-primary/40 flex-shrink-0" />
              <span className="text-xs sm:text-xs md:text-sm font-black tracking-[0.3em] uppercase whitespace-nowrap text-foreground group-hover:text-primary transition-colors duration-300">
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

