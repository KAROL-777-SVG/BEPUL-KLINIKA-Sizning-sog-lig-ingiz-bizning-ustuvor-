import React, { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  FlaskConical,
  HandHeart,
  HeartPulse,
  Scan,
  Sparkles,
  Stethoscope,
  Waves,
} from 'lucide-react';
import type { BookingPrefill, Doctor, FaqItem, Service } from '../types/clinic';
import { ClinicImage, SpotlightCard } from './Effects';
import { cn, formatPrice } from '../utils/storage';

export const ServiceIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'h-5 w-5',
}) => {
  const props = { className, strokeWidth: 1.6 };
  switch (name) {
    case 'Stethoscope': return <Stethoscope {...props} />;
    case 'HeartPulse': return <HeartPulse {...props} />;
    case 'Scan': return <Scan {...props} />;
    case 'CircleDot': return <CircleDot {...props} />;
    case 'Waves': return <Waves {...props} />;
    case 'Activity': return <Activity {...props} />;
    case 'FlaskConical': return <FlaskConical {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    case 'HandHeart': return <HandHeart {...props} />;
    case 'ClipboardCheck': return <ClipboardCheck {...props} />;
    default: return <Stethoscope {...props} />;
  }
};

export const SectionHeader: React.FC<{
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
}> = ({ kicker, title, subtitle, align = 'left', action }) => (
  <div
    className={cn(
      'mb-12 flex flex-col gap-4',
      align === 'center'
        ? 'items-center text-center'
        : 'sm:flex-row sm:items-end sm:justify-between'
    )}
  >
    <div className={cn(align === 'center' ? 'max-w-2xl' : 'max-w-xl')}>
      {kicker && (
        <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--text-muted)]">
          {kicker}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export const DoctorCard: React.FC<{
  doctor: Doctor;
  onView: (doc: Doctor) => void;
  onBook: (prefill: BookingPrefill) => void;
}> = ({ doctor, onView, onBook }) => (
  <SpotlightCard className="group flex h-full flex-col hover:border-[var(--border-strong)]">
    <button
      type="button"
      onClick={() => onView(doctor)}
      className="relative block w-full overflow-hidden border-b border-[var(--border-subtle)] text-left"
    >
      <ClinicImage
        src={doctor.image}
        alt={doctor.name}
        className="h-72 w-full object-top grayscale transition-transform duration-500 group-hover:scale-105"
        fallbackLabel={doctor.initials}
      />
    </button>

    <div className="flex flex-1 flex-col p-6">
      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span>{doctor.specialty}</span>
        <span>{doctor.available ? 'Bo\'sh' : 'Band'}</span>
      </div>

      <button
        type="button"
        onClick={() => onView(doctor)}
        className="mt-2 text-left font-display text-lg font-bold tracking-tight text-[var(--text-primary)] hover:underline underline-offset-4"
      >
        {doctor.name}
      </button>

      <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
        {doctor.days.join(', ')}
        <span aria-hidden="true" className="mx-1.5">·</span>
        <span className="tabular-nums">{doctor.experience} yil tajriba</span>
      </p>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <span className="font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
          {formatPrice(doctor.price)}
        </span>
        <button
          type="button"
          onClick={() =>
            onBook({
              specialty: doctor.specialty,
              doctorName: doctor.name,
              type: 'Klinika qabuli',
            })
          }
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-contrast)] transition-transform hover:scale-[1.03]"
        >
          Yozilish
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
        </div>
      </div>
    </div>
  </SpotlightCard>
);

export const ServiceCard: React.FC<{
  service: Service;
  onBook: (prefill: BookingPrefill) => void;
}> = ({ service, onBook }) => (
  <SpotlightCard className="group flex h-full flex-col p-6 hover:border-[var(--border-strong)]">
    <div className="flex items-start justify-between gap-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)]">
        <ServiceIcon name={service.iconName} />
      </div>
      <span className="text-xs text-[var(--text-muted)]">{service.category}</span>
    </div>

    <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
      {service.name}
    </h3>
    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
      {service.desc}
    </p>

    <div className="mt-auto pt-5">
      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
        <div>
          <p className="font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
            {formatPrice(service.price)}
          </p>
          <p className="text-xs text-[var(--text-muted)]">{service.duration}</p>
        </div>
        <button
          type="button"
          onClick={() =>
            onBook({
              serviceName: service.name,
              specialty: service.name.includes('Kardiolog')
                ? 'Kardiolog'
                : service.name.includes('Stomatolog')
                  ? 'Stomatolog'
                  : 'Terapevt',
              type: 'Klinika qabuli',
            })
          }
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[var(--text-primary)] underline-offset-4 hover:underline"
        >
          Yozilish
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  </SpotlightCard>
);

export const FaqAccordion: React.FC<{ items: FaqItem[] }> = ({ items }) => {
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <div>
                <span className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                  {item.q}
                </span>
              </div>
              <ChevronDown
                className={cn(
                  'h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200',
                  isOpen && 'rotate-180 text-[var(--text-primary)]'
                )}
              />
            </button>
            <div
              className={cn(
                'grid transition-all duration-300 ease-out',
                isOpen ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
