import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  PhoneCall,
  Star,
  Video,
} from 'lucide-react';
import type { BookingPrefill, Doctor, NewsItem, PageId } from '../types/clinic';
import {
  CHECKUP_PACKAGES,
  DEMO_DOCTORS,
  DEMO_FAQ,
  DEMO_NEWS,
  DEMO_SERVICES,
  DEMO_TESTIMONIALS,
  EQUIPMENT_ITEMS,
  HERO_SLIDES,
  MARQUEE_ITEMS,
  PATIENT_JOURNEY,
} from '../data/clinicData';
import {
  AnimatedCounter,
  ClinicImage,
  EcgWaveform,
  MarqueeBanner,
  Reveal,
  SpotlightCard,
} from '../components/Effects';
import { FaqAccordion, SectionHeader, ServiceIcon } from '../components/SharedUI';
import { cn, formatPrice } from '../utils/storage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onBook: (prefill: BookingPrefill) => void;
  onSelectDoctor: (doc: Doctor) => void;
  onSelectArticle: (article: NewsItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onBook,
  onSelectDoctor,
  onSelectArticle,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeEquipId, setActiveEquipId] = useState(EQUIPMENT_ITEMS[0].id);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    setParallax({ x, y });
  };

  const leadDoctors = DEMO_DOCTORS.filter((d) => d.featured);
  const activeEquip =
    EQUIPMENT_ITEMS.find((e) => e.id === activeEquipId) || EQUIPMENT_ITEMS[0];

  return (
    <div className="page-enter">
      {/* 1. HERO SECTION */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative flex min-h-[92vh] items-end overflow-hidden border-b border-[var(--border-subtle)] pt-24"
      >
        {/* Crossfading background slides */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className={cn(
                'absolute inset-0 transition-opacity duration-1000',
                idx === slideIdx ? 'opacity-100' : 'opacity-0'
              )}
            >
              <ClinicImage
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={cn(
                  'h-full w-full grayscale',
                  idx === slideIdx && 'hero-slide-active'
                )}
              />
            </div>
          ))}
          {/* Measured scrim for crisp WCAG AA contrast in both Light and Dark mode */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/82 to-white/40 dark:from-[#09090b] dark:via-[#09090b]/82 dark:to-[#09090b]/45" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-14 pt-20 sm:px-8 sm:pb-20">
          <div
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              transition: 'transform 160ms ease-out',
            }}
            className="max-w-3xl"
          >
            <p className="mb-4 text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
              Toshkent · Zamonaviy tibbiyot markazi · 24/7
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem]">
              Sizning sog'lig'ingiz — bizning ustuvor vazifamiz
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              24 nafar tajribali mutaxassis, 3.0 Tesla MRT diagnostika, onlayn video maslahat va shaxsiy check-up dasturlari bitta zamonaviy markazda.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-[var(--accent-contrast)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
              >
                Qabulga yozilish
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('doctors')}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)]/70 px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:bg-[var(--bg-surface)]"
              >
                Shifokor topish
              </button>
              <button
                type="button"
                onClick={() => onNavigate('telemedicine')}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-semibold text-[var(--text-primary)] underline-offset-4 hover:underline"
              >
                <Video className="h-4 w-4" />
                Onlayn maslahat
              </button>
            </div>
          </div>

          {/* Slide switcher footer inside Hero */}
          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)]/90 pt-5 sm:flex-row sm:items-center">
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                0{slideIdx + 1} / 0{HERO_SLIDES.length}
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              {HERO_SLIDES[slideIdx].caption}
            </p>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.caption}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`${idx + 1}-slayd: ${s.caption}`}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    idx === slideIdx
                      ? 'w-10 bg-[var(--accent)]'
                      : 'w-4 bg-[var(--border-subtle)] hover:bg-[var(--text-muted)]'
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL MARQUEE TICKER */}
      <MarqueeBanner items={MARQUEE_ITEMS} />

      {/* 3. STATISTICS STRIP */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {[
            { value: 24, suffix: '', label: 'Malakali shifokorlar', sub: '18 ta yo\'nalishda' },
            { value: 15, suffix: ' yil', label: 'Klinik tajriba', sub: '2010-yildan buyon' },
            { value: 50000, suffix: '+', label: 'Mamnun bemorlar', sub: 'Toshkent va viloyatlar' },
            { value: 24, suffix: '/7', label: 'Shoshilinch yordam', sub: 'Uzluksiz navbatchilik' },
          ].map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 70}>
              <div className="border-t border-[var(--border-subtle)] pt-5">
                <p className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                  {stat.label}
                </p>
                <p className="text-xs text-[var(--text-muted)]">{stat.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. CHIEF PHYSICIANS SPOTLIGHT */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <SectionHeader
            kicker="Yetakchi mutaxassislar"
            title="Bosh shifokorlar jamoasi"
            subtitle="Xalqaro tajriba va ilmiy darajaga ega mutaxassislar har bir bemor bilan individual ishlaydi."
            action={
              <button
                type="button"
                onClick={() => onNavigate('doctors')}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
              >
                Barcha 24 shifokor
                <ArrowUpRight className="h-4 w-4" />
              </button>
            }
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {leadDoctors.map((doc, idx) => (
              <Reveal key={doc.id} delay={idx * 100}>
                <SpotlightCard tilt className="grid h-full grid-cols-1 overflow-hidden sm:grid-cols-5">
                  <button
                    type="button"
                    onClick={() => onSelectDoctor(doc)}
                    className="group relative h-72 overflow-hidden sm:col-span-2 sm:h-full"
                  >
                    <ClinicImage
                      src={doc.image}
                      alt={doc.name}
                      className="h-full w-full object-top grayscale transition-transform duration-500 group-hover:scale-105"
                      fallbackLabel={doc.initials}
                    />
                  </button>
                  <div className="flex flex-col justify-between p-7 sm:col-span-3">
                    <div>
                      <p className="text-xs font-medium text-[var(--text-muted)]">
                        {doc.specialty}
                        <span aria-hidden="true" className="mx-2">·</span>
                        {doc.experience} yil tajriba
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectDoctor(doc)}
                        className="mt-2 text-left font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] hover:underline underline-offset-4"
                      >
                        {doc.name}
                      </button>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {doc.bio}
                      </p>
                      <p className="mt-4 text-xs text-[var(--text-muted)]">
                        {doc.education}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                      <div>
                        <p className="font-mono text-base font-bold tabular-nums text-[var(--text-primary)]">
                          {formatPrice(doc.price)}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {doc.room}-xona · {doc.days.join(', ')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onBook({
                            specialty: doc.specialty,
                            doctorName: doc.name,
                            type: 'Klinika qabuli',
                          })
                        }
                        className="shrink-0 whitespace-nowrap rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] transition-transform hover:scale-[1.03]"
                      >
                        Qabulga yozilish
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ASYMMETRIC BENTO SERVICES */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeader
          kicker="Klinik yo'nalishlar"
          title="Asosiy tibbiy xizmatlar"
          subtitle="Profilaktik ko'rikdan murakkab diagnostika va reabilitatsiyagacha to'liq xizmatlar majmuasi."
          action={
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[var(--text-primary)] underline-offset-4 hover:underline"
            >
              Barcha xizmatlar
              <ArrowRight className="h-4 w-4" />
            </button>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {DEMO_SERVICES.slice(0, 6).map((srv, idx) => (
            <Reveal
              key={srv.id}
              delay={idx * 55}
              className={cn(
                idx === 0 || idx === 5 ? 'lg:col-span-2' : 'lg:col-span-1'
              )}
            >
              <SpotlightCard className="group flex h-full flex-col p-6 hover:border-[var(--border-strong)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)]">
                    <ServiceIcon name={srv.iconName} />
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  {srv.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {srv.desc}
                </p>
                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <span className="font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
                    {formatPrice(srv.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onBook({
                        serviceName: srv.name,
                        specialty: srv.name.includes('Kardiolog') ? 'Kardiolog' : 'Terapevt',
                        type: 'Klinika qabuli',
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] underline-offset-4 hover:underline"
                  >
                    Yozilish
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. NEW: INTERACTIVE EQUIPMENT SHOWCASE */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <SectionHeader
            kicker="Texnologik baza"
            title="Klinika uskunalari va muhit"
            subtitle="Zamonaviy diagnostika va jarrohlik majmuasi bilan tanishing."
          />

          <div className="mb-8 flex flex-wrap gap-2">
            {EQUIPMENT_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveEquipId(item.id)}
                className={cn(
                  'shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                  activeEquipId === item.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] lg:grid-cols-12">
            <div className="relative min-h-[300px] lg:col-span-7">
              <ClinicImage
                src={activeEquip.image}
                alt={activeEquip.name}
                className="h-full w-full grayscale transition-opacity duration-300"
                fallbackLabel={activeEquip.name}
              />
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {activeEquip.category}
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="font-mono">{activeEquip.year}</span>
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {activeEquip.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeEquip.description}
                </p>

                <dl className="mt-7 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {activeEquip.specs.map((spec) => (
                    <div key={spec.label} className="flex items-center justify-between py-3 text-sm">
                      <dt className="text-[var(--text-secondary)]">{spec.label}</dt>
                      <dd className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('diagnostics')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-contrast)]"
                >
                  Diagnostikaga o'tish
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEW: CHECK-UP PACKAGES */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeader
          kicker="Profilaktika"
          title="Tayyor Check-up dasturlari"
          subtitle="Bitta tashrif davomida organizmingizni to'liq tekshiruvdan o'tkazing."
          action={
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            >
              <Calculator className="h-4 w-4" />
              BMI kalkulyatori
            </button>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CHECKUP_PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 80}>
              <SpotlightCard
                className={cn(
                  'flex h-full flex-col p-7',
                  pkg.recommended && 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                )}
              >
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>{pkg.duration}</span>
                  <span>{pkg.recommended ? 'Tavsiya etiladi' : pkg.idealFor.split(' ')[0]}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {pkg.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{pkg.subtitle}</p>
                <p className="mt-5 font-mono text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                  {formatPrice(pkg.price)}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-secondary)]">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    onClick={() =>
                      onBook({
                        specialty: 'Terapevt',
                        serviceName: pkg.title,
                        type: 'Check-up',
                      })
                    }
                    className={cn(
                      'w-full rounded-full py-3 text-sm font-semibold transition-transform hover:scale-[1.01]',
                      pkg.recommended
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                        : 'border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]'
                    )}
                  >
                    Paketni tanlash
                  </button>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8. NEW: PATIENT JOURNEY TIMELINE */}
      <section className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <SectionHeader
            kicker="Qanday ishlaydi"
            title="Qabul va davolash bosqichlari"
            subtitle="Har bir qadam aniq rejalashtirilgan — ortiqcha kutishlarsiz."
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PATIENT_JOURNEY.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 80}>
                <div className="border-t border-[var(--border-strong)] pt-5">
                  <span className="font-mono text-sm font-semibold text-[var(--text-muted)]">
                    {item.step}.
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEW: 24/7 EMERGENCY BAND WITH ECG PULSE */}
      <section className="bg-[var(--accent)] py-16 text-[var(--accent-contrast)] sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold opacity-70">Shoshilinch tibbiy bo'lim</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                24/7 Tez yordam va reanimatsiya
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed opacity-80 sm:text-base">
                Favqulodda holatlarda navbatchi kardiolog, travmatolog va reanimatologlar brigadasi uzluksiz ishlaydi.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('emergency')}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent-contrast)] px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-transform hover:scale-[1.02]"
                >
                  <PhoneCall className="h-4 w-4" />
                  Bo'lim tafsilotlari
                </button>
                <span className="font-mono text-sm tabular-nums opacity-85">
                  +998 (00) 000-00-00 (Demo)
                </span>
              </div>
            </div>
            <div className="lg:col-span-6">
              <EcgWaveform className="h-20 w-full opacity-90" />
            </div>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeader
          kicker="Bemorlar fikri"
          title="Ishonch va natijalar"
          subtitle="Klinikamizda davolangan bemorlarning real tajribasi."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEMO_TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 80}>
              <SpotlightCard className="flex h-full flex-col justify-between p-7">
                <div>
                  <div className="mb-4 flex items-center gap-1 text-[var(--text-primary)]">
                    {Array.from({ length: item.stars }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-base leading-relaxed text-[var(--text-primary)]">
                    “{item.text}”
                  </p>
                </div>
                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {item.role}
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    {item.outcome}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 11. NEWS & ARTICLES */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <SectionHeader
            kicker="Axborot markazi"
            title="Yangiliklar va maqolalar"
            action={
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[var(--text-primary)] underline-offset-4 hover:underline"
              >
                Barcha maqolalar
                <ArrowRight className="h-4 w-4" />
              </button>
            }
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DEMO_NEWS.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 80}>
                <SpotlightCard className="group flex h-full flex-col overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="block w-full overflow-hidden border-b border-[var(--border-subtle)] text-left"
                  >
                    <ClinicImage
                      src={article.image}
                      alt={article.title}
                      className="h-52 w-full grayscale transition-transform duration-500 group-hover:scale-105"
                      fallbackLabel={article.category}
                    />
                  </button>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs text-[var(--text-muted)]">
                      {article.category}
                      <span aria-hidden="true" className="mx-2">·</span>
                      <span className="font-mono tabular-nums">{article.date}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="mt-2 text-left font-display text-lg font-bold tracking-tight text-[var(--text-primary)] hover:underline underline-offset-4"
                    >
                      {article.title}
                    </button>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {article.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-[var(--text-primary)]"
                    >
                      O'qish
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            align="center"
            kicker="Savol-javob"
            title="Ko'p beriladigan savollar"
          />
          <FaqAccordion items={DEMO_FAQ.slice(0, 4)} />
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="text-sm font-semibold text-[var(--text-primary)] underline underline-offset-4"
            >
              Barcha savollarni ko'rish
            </button>
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="bg-arch-grid flex flex-col items-center justify-between gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-14 text-center sm:px-12 lg:flex-row lg:text-left">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Sog'lig'ingizni bugun tekshirtiring
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Onlayn qabulga yozilish uchun bir daqiqa yetarli. Bemor kabinetida barcha bronlaringiz saqlanadi.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="rounded-full bg-[var(--accent)] px-8 py-3.5 text-sm font-semibold text-[var(--accent-contrast)] transition-transform hover:scale-[1.02]"
            >
              Qabulga yozilish
            </button>
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="rounded-full border border-[var(--border-strong)] px-7 py-3.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-canvas)]"
            >
              Narxlar hisoblagichi
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
