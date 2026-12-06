import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Activity, Shield, Zap } from 'lucide-react';

export function SystemStatus() {
  const [metrics, setMetrics] = useState({
    nodes: 124,
    latency: 12,
    security: 99.9,
    throughput: 842
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        nodes: Math.floor(120 + Math.random() * 10),
        latency: Math.floor(10 + Math.random() * 5),
        throughput: Math.floor(830 + Math.random() * 30)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const items = [
    { icon: Cpu, label: 'Compute Nodes', value: `${metrics.nodes}`, sub: 'Active' },
    { icon: Activity, label: 'Network Latency', value: `${metrics.latency}ms`, sub: 'Optimal' },
    { icon: Shield, label: 'Integrity', value: `${metrics.security}%`, sub: 'Verified' },
    { icon: Zap, label: 'Throughput', value: `${metrics.throughput}mb/s`, sub: 'Peak' }
  ];

  return (
    <div className="hidden md:flex items-center gap-12 px-12 py-6 rounded-[2rem] glass-morphism border border-foreground/5 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      {items.map((item, i) => (
        <React.Fragment key={item.label}>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <item.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-foreground/60 mb-0.5">{item.label}</p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-foreground tabular-nums">{item.value}</span>
                <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-green-500/60">{item.sub}</span>
              </div>
            </div>
          </div>
          {i < items.length - 1 && (
            <div className="h-8 w-[1px] bg-foreground/10" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
