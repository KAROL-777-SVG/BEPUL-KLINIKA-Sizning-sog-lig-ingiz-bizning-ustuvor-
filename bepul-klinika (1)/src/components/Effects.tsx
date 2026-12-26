import React, { useEffect, useRef, useState } from 'react';
import { Building2 } from 'lucide-react';
import { cn } from '../utils/storage';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tilt?: boolean;
  children: React.ReactNode;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  tilt = false,
  className,
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState<string>('');

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);

      if (tilt && window.matchMedia('(prefers-reduced-motion: reduce)').matches === false) {
        const px = (x / rect.width - 0.5) * 6;
        const py = (y / rect.height - 0.5) * -6;
        setTransform(`perspective(900px) rotateX(${py.toFixed(2)}deg) rotateY(${px.toFixed(2)}deg) translateY(-2px)`);
      }
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (tilt) setTransform('');
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={transform ? { transform } : undefined}
      className={cn(
        'spotlight-card rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const Reveal: React.FC<RevealProps> = ({ children, className, delay = 0 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn('reveal-item', visible && 'is-visible', className)}
    >
      {children}
    </div>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          const duration = 1200;
          const startTime = performance.now();

          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {new Intl.NumberFormat('uz-UZ').format(value)}
      {suffix}
    </span>
  );
};

export const EcgWaveform: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 600 64"
    fill="none"
    aria-hidden="true"
    className={cn('h-10 w-full overflow-visible', className)}
  >
    <path
      d="M0 32 H160 L176 32 L188 18 L200 46 L214 6 L228 58 L242 26 L254 32 H380 L396 32 L408 20 L420 44 L434 10 L446 54 L458 28 L470 32 H600"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="opacity-20"
    />
    <path
      d="M0 32 H160 L176 32 L188 18 L200 46 L214 6 L228 58 L242 26 L254 32 H380 L396 32 L408 20 L420 44 L434 10 L446 54 L458 28 L470 32 H600"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ecg-path"
    />
  </svg>
);

export const MarqueeBanner: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="marquee-container overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-4">
    <div className="marquee-track flex items-center gap-10">
      {[...items, ...items].map((item, idx) => (
        <span
          key={`${item}-${idx}`}
          className="flex items-center gap-10 whitespace-nowrap font-display text-sm font-semibold tracking-wide text-[var(--text-secondary)]"
        >
          <span>{item}</span>
          <span aria-hidden="true" className="text-[var(--text-muted)]">
            ·
          </span>
        </span>
      ))}
    </div>
  </div>
);

interface ClinicImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export const ClinicImage: React.FC<ClinicImageProps> = ({
  src,
  alt,
  className,
  fallbackLabel,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center bg-[var(--bg-surface)] text-[var(--text-muted)]',
          className
        )}
      >
        <Building2 className="h-8 w-8 opacity-50" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="mt-2 px-4 text-center text-xs font-medium">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn('object-cover', className)}
    />
  );
};
