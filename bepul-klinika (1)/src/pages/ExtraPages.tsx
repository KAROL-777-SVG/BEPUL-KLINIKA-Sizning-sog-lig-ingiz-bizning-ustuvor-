import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Droplets,
  Info,
  Mail,
  MapPin,
  Phone,
  Pill,
  Scale,
  Search,
  Video,
} from 'lucide-react';
import type { BookingPrefill, NewsItem } from '../types/clinic';
import {
  CHECKUP_PACKAGES,
  DEMO_DOCTORS,
  DEMO_FAQ,
  DEMO_NEWS,
  DEMO_PHARMACY,
  DEMO_ROOMS,
  EMERGENCY_STEPS,
  GALLERY_ITEMS,
  TIME_SLOTS,
} from '../data/clinicData';
import { ClinicImage, EcgWaveform, Reveal, SpotlightCard } from '../components/Effects';
import { FaqAccordion, SectionHeader } from '../components/SharedUI';
import { cn, formatPrice } from '../utils/storage';

/* ---------------- Check-up Page ---------------- */
export const CheckupPage: React.FC<{ onBook: (prefill: BookingPrefill) => void }> = ({
  onBook,
}) => (
  <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
    <SectionHeader
      kicker="Profilaktika dasturlari"
      title="Check-up paketlari"
      subtitle="Har bir dastur shaxsiy koordinator hamrohligida navbatsiz, bitta tashrif davomida bajariladi."
    />

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {CHECKUP_PACKAGES.map((pkg) => (
        <SpotlightCard
          key={pkg.id}
          className={cn(
            'flex h-full flex-col p-8',
            pkg.recommended && 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
          )}
        >
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="font-mono">{pkg.duration}</span>
            <span>{pkg.recommended ? 'Tavsiya etiladi' : pkg.idealFor}</span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
            {pkg.title}
          </h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{pkg.subtitle}</p>
          <p className="mt-6 font-mono text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">
            {formatPrice(pkg.price)}
          </p>

          <ul className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--text-secondary)]">
            {pkg.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8">
            <button
              type="button"
              onClick={() =>
                onBook({
                  specialty: pkg.id === 'cardio' ? 'Kardiolog' : 'Terapevt',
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
              Check-up ga yozilish
            </button>
          </div>
        </SpotlightCard>
      ))}
    </div>
  </div>
);

/* ---------------- Telemedicine Page (NEW) ---------------- */
export const TelemedicinePage: React.FC<{
  onQuickBookVideo: (doctorName: string, specialty: string, time: string) => void;
}> = ({ onQuickBookVideo }) => {
  const videoDoctors = DEMO_DOCTORS.slice(0, 6);
  const [selectedDoctorId, setSelectedDoctorId] = useState(videoDoctors[0].id);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);

  const activeDoctor =
    videoDoctors.find((d) => d.id === selectedDoctorId) || videoDoctors[0];

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Masofaviy tibbiyot"
        title="Telemeditsina — video maslahat"
        subtitle="Uyingizdan chiqmasdan tajribali shifokorlar bilan xavfsiz video uchrashuvga yoziling (Demo)."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <p className="text-xs font-semibold text-[var(--text-muted)]">1. Mutaxassisni tanlang</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {videoDoctors.map((doc) => {
              const active = doc.id === selectedDoctorId;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setSelectedDoctorId(doc.id)}
                  className={cn(
                    'flex items-center gap-4 rounded-2xl border p-4 text-left transition-colors',
                    active
                      ? 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--text-muted)]'
                  )}
                >
                  {doc.image ? (
                    <ClinicImage
                      src={doc.image}
                      alt={doc.name}
                      className="h-14 w-14 shrink-0 rounded-xl object-top grayscale"
                      fallbackLabel={doc.initials}
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-display text-lg font-bold text-[var(--text-primary)]">
                      {doc.initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                      {doc.name}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">{doc.specialty}</p>
                    <p className="mt-1 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      {formatPrice(Math.round(doc.price * 0.8))}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
                <Video className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {activeDoctor.name}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {activeDoctor.specialty} · 30 daqiqalik video sessiya
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <p className="mb-3 text-xs font-semibold text-[var(--text-muted)]">
                2. Qulay vaqtni tanlang
              </p>
              <div className="grid grid-cols-4 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={cn(
                      'rounded-lg py-2 font-mono text-xs font-semibold tabular-nums transition-colors',
                      selectedSlot === slot
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                        : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-baseline justify-between border-t border-[var(--border-subtle)] pt-5">
              <span className="text-sm text-[var(--text-secondary)]">Onlayn tarif (−20%)</span>
              <span className="font-mono text-xl font-bold tabular-nums text-[var(--text-primary)]">
                {formatPrice(Math.round(activeDoctor.price * 0.8))}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                onQuickBookVideo(activeDoctor.name, activeDoctor.specialty, selectedSlot)
              }
              className="mt-6 w-full rounded-full bg-[var(--accent)] py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-transform hover:scale-[1.01]"
            >
              Video maslahatga o'tish
            </button>
            <p className="mt-3 text-center text-xs text-[var(--text-muted)]">
              Demo rejim: hech qanday to'lov talab qilinmaydi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Health Calculator Page (NEW) ---------------- */
export const HealthToolsPage: React.FC<{ onNavigateBooking: () => void }> = ({
  onNavigateBooking,
}) => {
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(72);
  const [activity, setActivity] = useState<'low' | 'medium' | 'high'>('medium');

  const bmi = useMemo(() => {
    const h = heightCm / 100;
    if (h <= 0) return 0;
    return weightKg / (h * h);
  }, [heightCm, weightKg]);

  const bmiMeta = useMemo(() => {
    if (bmi < 18.5) return { label: 'Vazn yetishmovchiligi', advice: 'Terapevt yoki dietolog bilan ovqatlanish rejasini ko\'rib chiqish tavsiya etiladi.' };
    if (bmi < 25) return { label: 'Me\'yordagi vazn', advice: 'Ajoyib muvozanat! Muntazam harakat va yillik profilaktik ko\'rikni davom ettiring.' };
    if (bmi < 30) return { label: 'Ortiqcha vazn', advice: 'Jismoniy faollikni oshirish va endokrinolog maslahati foydali bo\'lishi mumkin.' };
    return { label: 'Yuqori ko\'rsatkich', advice: 'Kardiologik va endokrinologik tekshiruv orqali xavfsiz dastur tuzish tavsiya etiladi.' };
  }, [bmi]);

  const waterLiters = useMemo(() => {
    const factor = activity === 'high' ? 0.042 : activity === 'medium' ? 0.035 : 0.03;
    return (weightKg * factor).toFixed(1);
  }, [weightKg, activity]);

  const markerPos = Math.min(100, Math.max(0, ((bmi - 14) / (36 - 14)) * 100));

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Salomatlik vositalari"
        title="BMI va suv me'yori kalkulyatori"
        subtitle="Oddiy va tezkor ko'rsatkichlar orqali o'z holatingizni baholang. Bu diagnostika o'rnini bosmaydi."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 sm:p-9 lg:col-span-6">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <label htmlFor="height-range" className="font-semibold text-[var(--text-primary)]">
                Bo'yingiz
              </label>
              <span className="font-mono font-bold tabular-nums text-[var(--text-primary)]">
                {heightCm} sm
              </span>
            </div>
            <input
              id="height-range"
              type="range"
              min={130}
              max={215}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <label htmlFor="weight-range" className="font-semibold text-[var(--text-primary)]">
                Vazningiz
              </label>
              <span className="font-mono font-bold tabular-nums text-[var(--text-primary)]">
                {weightKg} kg
              </span>
            </div>
            <input
              id="weight-range"
              type="range"
              min={35}
              max={160}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-[var(--text-primary)]">
              Kunlik jismoniy faollik
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'low', label: 'Past' },
                  { id: 'medium', label: 'O\'rtacha' },
                  { id: 'high', label: 'Yuqori' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActivity(opt.id)}
                  className={cn(
                    'rounded-full py-2.5 text-xs font-semibold transition-colors',
                    activity === opt.id
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-[var(--bg-surface)] p-4 text-xs text-[var(--text-secondary)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
            <p>
              Natijalar faqat umumiy ma'lumot uchundir. Aniq baho uchun terapevt yoki dietolog bilan maslahatlashing.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <SpotlightCard className="p-7 sm:p-9">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                Tana massa indeksi (BMI)
              </span>
              <Scale className="h-4 w-4 text-[var(--text-muted)]" />
            </div>

            <div className="mt-3 flex items-baseline gap-4">
              <span className="font-mono text-5xl font-extrabold tabular-nums text-[var(--text-primary)]">
                {bmi.toFixed(1)}
              </span>
              <span className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {bmiMeta.label}
              </span>
            </div>

            {/* Clean monochrome scale */}
            <div className="relative mt-7">
              <div className="h-2.5 w-full rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]" />
              <div
                style={{ left: `${markerPos}%` }}
                className="absolute top-1/2 h-5 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] transition-all duration-200"
              />
              <div className="mt-2.5 flex justify-between font-mono text-[11px] text-[var(--text-muted)]">
                <span>14</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>36+</span>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[var(--text-secondary)]">
              {bmiMeta.advice}
            </p>
          </SpotlightCard>

          <SpotlightCard className="flex flex-col justify-between p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                <Droplets className="h-4 w-4" />
                Tavsiya etilgan suv me'yori
              </div>
              <p className="mt-2 font-mono text-4xl font-extrabold tabular-nums text-[var(--text-primary)]">
                {waterLiters} litr / kun
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Taxminan {Math.round((Number(waterLiters) * 1000) / 250)} stakan toza suv
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateBooking}
              className="mt-5 shrink-0 whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] sm:mt-0"
            >
              Shifokorga yozilish
            </button>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Emergency 24/7 Page (NEW) ---------------- */
export const EmergencyPage: React.FC<{ onBook: (prefill: BookingPrefill) => void }> = ({
  onBook,
}) => (
  <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
    <div className="mb-12 rounded-3xl bg-[var(--accent)] p-8 text-[var(--accent-contrast)] sm:p-12">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold opacity-70">24/7 Shoshilinch bo'lim</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Tez yordam va reanimatsiya
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-85 sm:text-base">
            Navbatchi shifokorlar brigadasi kunu tun ishlaydi. Favqulodda holatlarda tezda birlamchi triaj, EKG va diagnostika amalga oshiriladi.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <span className="rounded-full bg-[var(--accent-contrast)] px-6 py-3 font-mono text-sm font-bold tabular-nums text-[var(--accent)]">
              +998 (00) 000-00-00 (Demo)
            </span>
            <button
              type="button"
              onClick={() =>
                onBook({
                  specialty: 'Terapevt',
                  serviceName: 'Shoshilinch ko\'rik',
                  type: 'Klinika qabuli',
                })
              }
              className="rounded-full border border-current px-6 py-3 text-sm font-semibold hover:opacity-85"
            >
              Shoshilinch ariza
            </button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <EcgWaveform className="h-24 w-full" />
        </div>
      </div>
    </div>

    <SectionHeader
      kicker="Tezkor protokol"
      title="Shoshilinch yordam bosqichlari"
      subtitle="Har bir daqiqa muhim — jarayon to'liq standartlashtirilgan."
    />

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {EMERGENCY_STEPS.map((item) => (
        <div
          key={item.step}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
        >
          <div className="flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
            <span>{item.step}.</span>
            <span>{item.time}</span>
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
);

/* ---------------- Pharmacy Page ---------------- */
export const PharmacyPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('Barchasi');
  const cats = ['Barchasi', 'Og\'riq qoldiruvchi', 'Vitaminlar', 'Yurak', 'Oshqozon'];

  const filtered = DEMO_PHARMACY.filter((item) => {
    if (cat !== 'Barchasi' && item.category !== cat) return false;
    const q = query.trim().toLowerCase();
    if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Axborot katalogi"
        title="Dorixona"
        subtitle="Namunaviy mahsulotlar katalogi. Dori vositalarini faqat shifokor tavsiyasi bilan qabul qiling."
      />

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cn(
                'whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                cat === c
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Katalogdan qidirish..."
            className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <SpotlightCard key={item.id} className="flex h-full flex-col p-6">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
                <Pill className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <span className="text-xs text-[var(--text-muted)]">
                {item.inStock ? 'Mavjud' : 'Buyurtma'}
              </span>
            </div>
            <p className="mt-4 text-xs text-[var(--text-muted)]">
              {item.category} · {item.form}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
              {item.name}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.desc}</p>
            <div className="mt-auto pt-5">
              <p className="border-t border-[var(--border-subtle)] pt-4 font-mono text-base font-bold tabular-nums text-[var(--text-primary)]">
                {formatPrice(item.price)}
              </p>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="mt-10 flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-sm text-[var(--text-secondary)]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
        <p>
          Dori tanlash va qo'llash bo'yicha shaxsiy tibbiy tavsiya berilmaydi. Barcha vositalar haqida shifokor bilan maslahatlashing.
        </p>
      </div>
    </div>
  );
};

/* ---------------- Rooms Page ---------------- */
export const RoomsPage: React.FC<{ onBook: (prefill: BookingPrefill) => void }> = ({ onBook }) => (
  <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
    <SectionHeader
      kicker="Statsionar"
      title="Palatalar"
      subtitle="Sokin arxitektura, tabiiy yorug'lik va 24/7 hamshira nazorati ostidagi qulay xonalar."
    />

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {DEMO_ROOMS.map((room) => (
        <SpotlightCard key={room.id} className="flex flex-col overflow-hidden">
          {room.image ? (
            <ClinicImage
              src={room.image}
              alt={room.name}
              className="h-64 w-full grayscale"
              fallbackLabel={room.name}
            />
          ) : (
            <div className="bg-arch-grid flex h-48 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-8">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">{room.tier}</p>
                <p className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
                  {room.area}
                </p>
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                0{room.id} / 0{DEMO_ROOMS.length}
              </span>
            </div>
          )}

          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {room.name}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">{room.area} · {room.tier}</p>
              </div>
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                {room.busy ? 'Band' : 'Bo\'sh'}
              </span>
            </div>

            <ul className="mt-5 grid grid-cols-2 gap-2 border-y border-[var(--border-subtle)] py-5 text-sm text-[var(--text-secondary)]">
              {room.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[var(--text-primary)]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center justify-between pt-5">
              <p className="font-mono text-xl font-bold tabular-nums text-[var(--text-primary)]">
                {formatPrice(room.price)}{' '}
                <span className="font-sans text-xs font-normal text-[var(--text-muted)]">/ kun</span>
              </p>
              <button
                type="button"
                disabled={room.busy}
                onClick={() =>
                  onBook({
                    specialty: 'Terapevt',
                    serviceName: room.name,
                    type: 'Palata so\'rovi',
                  })
                }
                className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] disabled:opacity-40"
              >
                {room.busy ? 'Hozir band' : 'So\'rov qoldirish'}
              </button>
            </div>
          </div>
        </SpotlightCard>
      ))}
    </div>
  </div>
);

/* ---------------- About Page ---------------- */
export const AboutPage: React.FC<{ onOpenLightbox: (index: number) => void }> = ({
  onOpenLightbox,
}) => (
  <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
    <SectionHeader
      kicker="Biz haqimizda"
      title="Klinika tarixi va missiyasi"
      subtitle="2010-yildan buyon zamonaviy tibbiy standartlar va insoniy g'amxo'rlikni birlashtirib kelmoqdamiz."
    />

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <SpotlightCard className="p-8">
        <p className="text-xs font-semibold text-[var(--text-muted)]">Missiya</p>
        <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
          Sifatli tibbiyotni tushunarli va ochiq qilish
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          Har bir bemor o'z tashxisi va davolash rejasini to'liq tushunishi kerak. Biz ortiqcha murakkabliklardan xoli, aniq dalillarga asoslangan tibbiy yondashuvni qo'llaymiz.
        </p>
      </SpotlightCard>
      <SpotlightCard className="p-8">
        <p className="text-xs font-semibold text-[var(--text-muted)]">Taraqqiyot</p>
        <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
          15 yillik tajriba va 50 000+ bemor
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          Klinikamizda 18 ta yo'nalishda faoliyat yurituvchi 24 nafar shifokor, zamonaviy MRT 3.0 Tesla, Hybrid jarrohlik bloki va avtomatlashtirilgan laboratoriya mavjud.
        </p>
      </SpotlightCard>
    </div>

    <div className="mt-16">
      <SectionHeader
        kicker="Interyer va uskunalar"
        title="Klinika galereyasi"
        subtitle="Rasmni kattalashtirish uchun ustiga bosing."
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GALLERY_ITEMS.map((item, idx) => (
          <Reveal key={item.title} delay={idx * 60}>
            <button
              type="button"
              onClick={() => onOpenLightbox(idx)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] text-left"
            >
              <ClinicImage
                src={item.src}
                alt={item.title}
                className="h-60 w-full grayscale transition-transform duration-500 group-hover:scale-105"
                fallbackLabel={item.title}
              />
              <div className="bg-[var(--bg-card)] p-4">
                <p className="text-xs text-[var(--text-muted)]">{item.category}</p>
                <p className="mt-0.5 font-display text-sm font-bold text-[var(--text-primary)]">
                  {item.title}
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  </div>
);

/* ---------------- News Page ---------------- */
export const NewsPage: React.FC<{ onSelectArticle: (article: NewsItem) => void }> = ({
  onSelectArticle,
}) => {
  const [cat, setCat] = useState('Barchasi');
  const cats = ['Barchasi', 'Texnologiya', 'Aksiya', 'Yangilik'];
  const filtered = DEMO_NEWS.filter((n) => cat === 'Barchasi' || n.category === cat);

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Axborot markazi"
        title="Yangiliklar va maqolalar"
        subtitle="Klinika hayotidagi so'nggi yangilanishlar va foydali maqolalar."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={cn(
              'whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors',
              cat === c
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {filtered.map((item) => (
          <SpotlightCard key={item.id} className="group flex h-full flex-col overflow-hidden">
            <button
              type="button"
              onClick={() => onSelectArticle(item)}
              className="block w-full overflow-hidden border-b border-[var(--border-subtle)]"
            >
              <ClinicImage
                src={item.image}
                alt={item.title}
                className="h-52 w-full grayscale transition-transform duration-500 group-hover:scale-105"
                fallbackLabel={item.category}
              />
            </button>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs text-[var(--text-muted)]">
                {item.category} · <span className="font-mono">{item.date}</span> · {item.readTime}
              </p>
              <button
                type="button"
                onClick={() => onSelectArticle(item)}
                className="mt-2 text-left font-display text-lg font-bold text-[var(--text-primary)] hover:underline underline-offset-4"
              >
                {item.title}
              </button>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.excerpt}</p>
              <button
                type="button"
                onClick={() => onSelectArticle(item)}
                className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-[var(--text-primary)]"
              >
                Maqolani o'qish
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
};

/* ---------------- Contact Page ---------------- */
export const ContactPage: React.FC<{ onSent: () => void }> = ({ onSent }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setName('');
    setPhone('');
    setMessage('');
    onSent();
  };

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Bog'lanish"
        title="Aloqa"
        subtitle="Savollaringiz bo'lsa, murojaat qoldiring (demo kontaktlar)."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-[var(--text-primary)]" />
              <div>
                <p className="text-xs text-[var(--text-muted)]">Telefon</p>
                <p className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                  +998 (00) 000-00-00 (Demo)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-[var(--text-primary)]" />
              <div>
                <p className="text-xs text-[var(--text-muted)]">Elektron pochta</p>
                <p className="font-semibold text-[var(--text-primary)]">info@bepulklinika.uz (Demo)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[var(--text-primary)]" />
              <div>
                <p className="text-xs text-[var(--text-muted)]">Manzil</p>
                <p className="font-semibold text-[var(--text-primary)]">Toshkent, O'zbekiston (Demo)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-[var(--text-primary)]" />
              <div>
                <p className="text-xs text-[var(--text-muted)]">Ish vaqti</p>
                <p className="font-semibold text-[var(--text-primary)]">Dush–Shan: 08:00–20:00 · Tez yordam: 24/7</p>
              </div>
            </div>
          </div>

          <div className="bg-arch-grid flex h-44 flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <span className="font-mono text-xs text-[var(--text-muted)]">41.3111° N, 69.2797° E</span>
            <div>
              <p className="font-display text-base font-bold text-[var(--text-primary)]">
                BEPUL KLINIKA — Markaziy bino
              </p>
              <p className="text-xs text-[var(--text-secondary)]">Metro va avtoturargoh yaqinida</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 sm:p-9 lg:col-span-7"
        >
          <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Murojaat formasi
          </h3>
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              Ismingiz *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ism familiyangiz"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              Telefon *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 90 000 00 00"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              Xabaringiz *
            </label>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Savol yoki taklifingizni yozing..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-[var(--accent)] py-3.5 text-sm font-semibold text-[var(--accent-contrast)] transition-transform hover:scale-[1.01]"
          >
            Xabarni yuborish
          </button>
        </form>
      </div>
    </div>
  );
};

/* ---------------- FAQ Page ---------------- */
export const FaqPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const filtered = DEMO_FAQ.filter((f) => {
    const q = query.trim().toLowerCase();
    return !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
  });

  return (
    <div className="page-enter mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        align="center"
        kicker="Yordam markazi"
        title="Ko'p beriladigan savollar"
      />
      <div className="relative mb-8">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Savollardan qidirish..."
          className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] py-3 pl-11 pr-4 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
        />
      </div>
      {filtered.length > 0 ? (
        <FaqAccordion items={filtered} />
      ) : (
        <p className="py-12 text-center text-sm text-[var(--text-muted)]">
          Mos savol topilmadi.
        </p>
      )}
    </div>
  );
};
