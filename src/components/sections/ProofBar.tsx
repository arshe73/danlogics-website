import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/** Proof right under the hero: client results (lime = evidence), counted up once on arrival. */
const stats = [
  { value: 40, suffix: '%', prefix: '+', label: 'Processing efficiency', source: 'Neural ERP · Nordic logistics' },
  { value: 250, suffix: '%', prefix: '+', label: 'User capacity, zero latency loss', source: 'Global SaaS foundation' },
  { value: 99.99, suffix: '%', decimals: 2, label: 'Reliability SLA', source: 'Multi-region cloud' },
  { value: 12, suffix: '', label: 'Countries on one live ERP', source: 'Neural ERP rollout' },
];

function Counter({ to, decimals = 0, prefix = '', suffix = '' }: { to: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) { if (reduce) setV(to); return; }
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{v.toFixed(decimals)}{suffix}
    </span>
  );
}

export function ProofBar() {
  return (
    <section aria-label="Results for our clients" className="relative bg-background border-y border-border">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-8 sm:py-10 px-2 sm:px-8 ${i % 2 === 1 ? 'border-l border-border' : ''} ${i >= 2 ? 'border-t lg:border-t-0 border-border' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="m-0">
                <div className="h-[2px] w-10 bg-proof-fill mb-5" aria-hidden="true" />
                <div className="text-4xl sm:text-5xl font-black tracking-tight text-proof leading-none">
                  <Counter to={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <p className="mt-3 text-sm sm:text-base font-semibold text-foreground" aria-hidden="true">{s.label}</p>
                <p className="mt-1 font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-subtle">{s.source}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
