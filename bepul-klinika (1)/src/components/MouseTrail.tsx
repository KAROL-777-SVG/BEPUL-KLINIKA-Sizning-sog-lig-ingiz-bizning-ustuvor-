import React, { useEffect, useRef } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
}

interface MouseTrailProps {
  isDark: boolean;
}

export const MouseTrail: React.FC<MouseTrailProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const darkRef = useRef(isDark);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;

    const canvas = canvasRef.current;
    const ring = ringRef.current;
    if (!canvas || !ring) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const points: TrailPoint[] = [];
    const particles: SparkParticle[] = [];
    const maxAge = 24;

    let pointerX = -100;
    let pointerY = -100;
    let lastX = -100;
    let lastY = -100;
    let ringX = -100;
    let ringY = -100;
    let hovering = false;
    let active = false;
    let rafId = 0;

    const isInteractiveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest('a, button, input, select, textarea, [role="button"]'));
    };

    const handleMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      active = true;

      if (lastX > -50 && lastY > -50) {
        const dx = pointerX - lastX;
        const dy = pointerY - lastY;
        const dist = Math.hypot(dx, dy);

        // Add subtle drifting monochrome particles proportional to movement speed
        if (dist > 4) {
          const count = Math.min(3, Math.floor(dist / 12) + 1);
          for (let i = 0; i < count; i++) {
            const t = i / count;
            particles.push({
              x: lastX + dx * t + (Math.random() - 0.5) * 6,
              y: lastY + dy * t + (Math.random() - 0.5) * 6,
              vx: (Math.random() - 0.5) * 0.8 - dx * 0.025,
              vy: (Math.random() - 0.5) * 0.8 - dy * 0.025,
              size: 1.4 + Math.random() * 2.2,
              life: 0,
              maxLife: 24 + Math.random() * 18,
            });
          }
          if (particles.length > 75) {
            particles.splice(0, particles.length - 75);
          }
        }
      }

      points.push({ x: pointerX, y: pointerY, age: 0 });
      if (points.length > 36) points.shift();

      hovering = isInteractiveTarget(e.target);
      lastX = pointerX;
      lastY = pointerY;
    };

    const handleLeave = () => {
      active = false;
      hovering = false;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const rgb = darkRef.current ? '250, 250, 250' : '9, 9, 11';

      // Age & prune ribbon points
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += 1;
        if (points[i].age >= maxAge) {
          points.splice(i, 1);
        }
      }

      // Draw smooth tapered monochrome ribbon trail
      if (points.length >= 2) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const ratio = 1 - p1.age / maxAge;
          const alpha = ratio * ratio * (darkRef.current ? 0.34 : 0.22);
          const strokeWidth = Math.max(0.5, ratio * 5.5);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = strokeWidth;
          ctx.stroke();
        }
      }

      // Draw drifting soft particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.96;
        pt.vy *= 0.96;
        pt.life += 1;

        if (pt.life >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = 1 - pt.life / pt.maxLife;
        const alpha = progress * (darkRef.current ? 0.45 : 0.28);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * (0.4 + progress * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Spring-lerped cursor halo ring
      if (active) {
        ringX += (pointerX - ringX) * 0.18;
        ringY += (pointerY - ringY) * 0.18;
        const scale = hovering ? 1.55 : 1;
        ring.style.opacity = hovering ? '0.65' : '0.42';
        ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${scale})`;
      } else {
        ring.style.opacity = '0';
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-50 h-9 w-9 rounded-full border border-[var(--border-strong)] transition-[opacity] duration-200 will-change-transform"
      />
    </>
  );
};
