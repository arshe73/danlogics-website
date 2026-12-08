import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, CheckCircle2 } from 'lucide-react';

const reviews = [
  {
    id: 1,
    videoUrl:
      'https://res.cloudinary.com/dsxnpioyb/video/upload/v1778156455/WhatsApp_Video_2026-05-05_at_11.33.44_AM_hhyau5.mp4',
    label: 'Client testimonial 1',
  },
  {
    id: 2,
    videoUrl:
      'https://res.cloudinary.com/dsxnpioyb/video/upload/v1779693813/WhatsApp_Video_2026-05-13_at_12.06.03_AM_cgffyb.mp4',
    label: 'Client testimonial 2',
  },
];

function VideoCard({ review }: { review: (typeof reviews)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (playing) {
      v.pause();
      setPlaying(false);
    } else {
      void v.play();
      setPlaying(true);
    }
  };

  return (
    <div
      className="group relative overflow-hidden transition-all duration-500"
      style={{
        borderRadius: '1.5rem',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: playing ? '0 0 40px rgba(77, 179, 230,0.25), 0 20px 60px rgba(0,0,0,0.5)' : '0 8px 40px rgba(0,0,0,0.4)',
        background: '#0a1120',
      }}
    >
      <div className="relative overflow-hidden" style={{ borderRadius: '1.5rem', aspectRatio: '9/16' }}>
        <video
          ref={ref}
          src={`${review.videoUrl}#t=0.01`}
          className="w-full h-full object-cover"
          preload="metadata"
          playsInline
          onEnded={() => setPlaying(false)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
          aria-label={review.label}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
          style={{ background: 'rgba(5, 11, 24,0.4)', opacity: playing ? 0 : 1 }}
        />
        {/* One real button covers the card: works with mouse, touch and keyboard */}
        <button
          type="button"
          onClick={toggle}
          aria-label={`${playing ? 'Pause' : 'Play'} ${review.label}`}
          className="absolute inset-0 flex items-center justify-center focus-visible:outline-offset-[-6px]"
        >
          <span
            aria-hidden="true"
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
              playing ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100' : 'opacity-100'
            }`}
            style={
              playing
                ? { background: 'rgba(5, 11, 24,0.6)', backdropFilter: 'blur(8px)' }
                : { background: 'hsl(var(--primary))', boxShadow: '0 0 0 8px rgba(77, 179, 230,0.15), 0 8px 32px rgba(77, 179, 230,0.5)' }
            }
          >
            {playing ? <Pause className="w-5 h-5 fill-white text-white" /> : <Play className="w-5 h-5 fill-white text-white ml-1" />}
          </span>
        </button>
      </div>
    </div>
  );
}

export function VideoReviews() {
  return (
    <section
      id="success-stories"
      aria-labelledby="success-heading"
      className="py-10 sm:py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden transition-colors duration-500 bg-background"
    >
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 glass-morphism px-4 py-2 rounded-full mb-5"
            >
              <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-link" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-foreground/70">Client Success</span>
            </motion.div>
            <h2
              id="success-heading"
              className="text-xl sm:text-2xl md:text-5xl lg:text-6xl font-black tracking-tighter text-foreground leading-[1.1] uppercase transition-colors duration-500"
            >
              Voices of <br />
              <span className="text-foreground/60">Measurable Results.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed font-medium border-l-2 border-primary/20 pl-6 sm:pl-8 transition-colors duration-500">
              We deliver more than code — we deliver competitive advantages. Watch how our clients are navigating the
              digital landscape with Danlogics at their side.
            </p>
          </div>
        </div>

        <ul className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4 sm:hidden" aria-label="Client video testimonials">
          {reviews.map((r) => (
            <li key={r.id} className="snap-center shrink-0" style={{ width: '52vw' }}>
              <VideoCard review={r} />
            </li>
          ))}
        </ul>

        <ul className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8" aria-label="Client video testimonials">
          {reviews.map((r) => (
            <motion.li
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: r.id * 0.08 }}
            >
              <VideoCard review={r} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
