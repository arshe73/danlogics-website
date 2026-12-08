import React, { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  glowColor: string;
  alpha: number;
  orbitRadius?: number;
  orbitAngle?: number;
  orbitSpeed?: number;
  isHub?: boolean;
}

interface Packet {
  from: Node;
  to: Node;
  progress: number;
  speed: number;
  color: string;
}

interface NeuralFlowBackgroundProps {
  opacity?: number;
}

export function NeuralFlowBackground({ opacity }: NeuralFlowBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let nodes: Node[] = [];
    let packets: Packet[] = [];
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth < 1024;
    const nodeCount = isMobile ? 8 : (isTablet ? 20 : 45);
    const connectionDistance = isMobile ? 80 : 180;
    const packetFrequency = isMobile ? 0.01 : 0.04; 
    
    const isDark = resolvedTheme === 'dark';

    const colors = {
      blue: {
        base: isDark ? '34, 100, 255' : '0, 71, 255',
        glow: isDark ? 'rgba(77, 179, 230, 0.4)' : 'rgba(77, 179, 230, 0.12)',
      },
      cyan: {
        base: isDark ? '0, 242, 255' : '0, 180, 255',
        glow: isDark ? 'rgba(0, 242, 242, 0.4)' : 'rgba(0, 180, 255, 0.12)',
      },
      accent: {
        base: isDark ? '255, 120, 30' : '255, 80, 0',
        glow: isDark ? 'rgba(255, 120, 30, 0.4)' : 'rgba(255, 80, 0, 0.12)',
      }
    };

    let lastWidth = window.innerWidth;
    const resize = () => {
      if (Math.abs(window.innerWidth - lastWidth) < 20) return;
      lastWidth = window.innerWidth;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      nodes = [];
      packets = [];
      for (let i = 0; i < nodeCount; i++) {
        const isHub = Math.random() > 0.85;
        const colorSet = isHub ? colors.accent : (Math.random() > 0.5 ? colors.blue : colors.cyan);
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          size: isHub ? Math.random() * 2 + 2 : Math.random() * 1 + 0.5,
          color: colorSet.base,
          glowColor: colorSet.glow,
          alpha: isHub ? 0.6 : Math.random() * 0.2 + 0.15,
          isHub,
          orbitRadius: isHub ? Math.random() * 30 + 20 : undefined,
          orbitAngle: Math.random() * Math.PI * 2,
          orbitSpeed: (Math.random() - 0.5) * 0.02,
        });
      }
    };

    const spawnPacket = (from: Node, to: Node) => {
      packets.push({
        from,
        to,
        progress: 0,
        speed: 0.003 + Math.random() * 0.008,
        color: from.color,
      });
    };

    const drawGrid = () => {
      if (isMobile) return;
      const step = 50;
      ctx.beginPath();
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(77, 179, 230, 0.01)';
      ctx.lineWidth = 0.5;

      for (let x = 0; x <= canvas.width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
      }
      for (let y = 0; y <= canvas.height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
      }
      ctx.stroke();
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawGrid();

      // Update and Draw Nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce/Wrap
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        // Draw node glow (subtle)
        const pulse = Math.sin(Date.now() * 0.0015 + nodes.indexOf(node)) * 0.15 + 0.85;
        const gradientSize = node.isHub ? node.size * 15 * pulse : node.size * 8 * pulse;
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, gradientSize);
        gradient.addColorStop(0, node.glowColor);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, gradientSize, 0, Math.PI * 2);
        ctx.fill();

        // Hub Orbits (skip on mobile for perf)
        if (!isMobile && node.isHub && node.orbitRadius && node.orbitAngle !== undefined && node.orbitSpeed !== undefined) {
          node.orbitAngle += node.orbitSpeed;
          const ox = node.x + Math.cos(node.orbitAngle) * node.orbitRadius;
          const oy = node.y + Math.sin(node.orbitAngle) * node.orbitRadius;

          ctx.strokeStyle = `rgba(${node.color}, 0.2)`;
          ctx.setLineDash([2, 4]);
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.orbitRadius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = `rgba(${node.color}, 0.8)`;
          ctx.beginPath();
          ctx.arc(ox, oy, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw node core
        ctx.fillStyle = `rgba(${node.color}, ${node.alpha})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Connections and spawn Packets
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const opacity = (1 - dist / connectionDistance) * (isDark ? 0.08 : 0.04);
            ctx.lineWidth = 0.4;
            ctx.strokeStyle = `rgba(${n1.color}, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();

            // Spawn random packets
            if (Math.random() < packetFrequency * 0.005) {
              spawnPacket(n1, n2);
            }
          }
        }
      }

      // Update and Draw Packets with Trails
      packets = packets.filter(p => p.progress < 1);
      packets.forEach(p => {
        p.progress += p.speed;
        const x = p.from.x + (p.to.x - p.from.x) * p.progress;
        const y = p.from.y + (p.to.y - p.from.y) * p.progress;

        // Packet Trail
        const trailLength = 0.1;
        const trailX = p.from.x + (p.to.x - p.from.x) * Math.max(0, p.progress - trailLength);
        const trailY = p.from.y + (p.to.y - p.from.y) * Math.max(0, p.progress - trailLength);

        const trailGradient = ctx.createLinearGradient(x, y, trailX, trailY);
        trailGradient.addColorStop(0, `rgba(${p.color}, 0.8)`);
        trailGradient.addColorStop(1, `rgba(${p.color}, 0)`);
        
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = trailGradient;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(trailX, trailY);
        ctx.stroke();

        // Packet Head Glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 5);
        gradient.addColorStop(0, isDark ? `rgba(${p.color}, 0.5)` : `rgba(${p.color}, 0.3)`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();

        // Packet Core
        ctx.fillStyle = `rgba(${p.color}, 1)`;
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-1000"
      style={{ opacity: opacity ?? (resolvedTheme === 'dark' ? 0.5 : 0.4) }}
    />
  );
}
