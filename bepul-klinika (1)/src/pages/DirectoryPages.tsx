import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Info, RotateCcw, Search } from 'lucide-react';
import type { BookingPrefill, Doctor, PageId } from '../types/clinic';
import {
  CLINIC_IMAGES,
  DEMO_DOCTORS,
  DEMO_SERVICES,
  DIAGNOSTIC_ITEMS,
  LAB_ITEMS,
  SAMPLE_LAB_RESULTS,
  SPECIALTIES,
  SURGERY_DEPARTMENTS,
} from '../data/clinicData';
import { ClinicImage, Reveal, SpotlightCard } from '../components/Effects';
import { DoctorCard, SectionHeader, ServiceCard } from '../components/SharedUI';
import { cn, formatPrice } from '../utils/storage';

/* ---------------- Doctors Page ---------------- */
export const DoctorsPage: React.FC<{
  onViewDoctor: (doc: Doctor) => void;
  onBook: (prefill: BookingPrefill) => void;
}> = ({ onViewDoctor, onBook }) => {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [availability, setAvailability] = useState<'all' | 'free' | 'busy'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'priceAsc' | 'expDesc'>('featured');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DEMO_DOCTORS.filter((d) => {
      if (q && !d.name.toLowerCase().includes(q) && !d.specialty.toLowerCase().includes(q)) {
        return false;
      }
      if (specialty && d.specialty !== specialty) return false;
      if (availability === 'free' && !d.available) return false;
      if (availability === 'busy' && d.available) return false;
      return true;
    });

    if (sortBy === 'priceAsc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'expDesc') return [...list].sort((a, b) => b.experience - a.experience);
    return list;
  }, [query, specialty, availability, sortBy]);

  const reset = () => {
    setQuery('');
    setSpecialty('');
    setAvailability('all');
    setSortBy('featured');
  };

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Mutaxassislar"
        title="Barcha shifokorlar"
        subtitle="Tajriba, mutaxassislik va qabul holati bo'yicha qulay filtr."
      />

      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Shifokor ismi yoki yo'nalish..."
              className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            aria-label="Mutaxassislik"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          >
            <option value="">Barcha mutaxassisliklar</option>
            {SPECIALTIES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'priceAsc' | 'expDesc')}
            aria-label="Saralash"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          >
            <option value="featured">Tartib: Tavsiya etilgan</option>
            <option value="priceAsc">Avval arzonroq</option>
            <option value="expDesc">Eng katta tajriba</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1">
            {(
              [
                { id: 'all', label: 'Barchasi' },
                { id: 'free', label: 'Bo\'sh' },
                { id: 'busy', label: 'Band' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAvailability(opt.id)}
                className={cn(
                  'whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  availability === opt.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Tozalash
          </button>
        </div>
      </div>

      <p className="mb-6 font-mono text-xs text-[var(--text-muted)] tabular-nums">
        {filtered.length} ta shifokor topildi
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} onView={onViewDoctor} onBook={onBook} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 text-center">
          <p className="font-display text-lg font-bold text-[var(--text-primary)]">
            Shifokor topilmadi
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Qidiruv so'zini o'zgartiring yoki filtrlarni tozalang.
          </p>
        </div>
      )}
    </div>
  );
};

/* ---------------- Services Page ---------------- */
export const ServicesPage: React.FC<{
  onBook: (prefill: BookingPrefill) => void;
}> = ({ onBook }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('Barchasi');
  const categories = ['Barchasi', 'Konsultatsiya', 'Diagnostika', 'Laboratoriya', 'Davolash'];

  const filtered = DEMO_SERVICES.filter((srv) => {
    if (category !== 'Barchasi' && srv.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (q && !srv.name.toLowerCase().includes(q) && !srv.desc.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Xizmatlar katalogi"
        title="Tibbiy xizmatlar"
        subtitle="Har bir xizmat bo'yicha aniq davomiylik, narx va tezkor onlayn yozilish."
      />

      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                category === cat
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Xizmatni qidirish..."
            className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((srv) => (
            <ServiceCard key={srv.id} service={srv} onBook={onBook} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 text-center">
          <p className="text-sm text-[var(--text-secondary)]">Qidiruv bo'yicha xizmat topilmadi.</p>
        </div>
      )}
    </div>
  );
};

/* ---------------- Surgery Page ---------------- */
export const SurgeryPage: React.FC<{ onBook: (prefill: BookingPrefill) => void }> = ({
  onBook,
}) => (
  <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
    <SectionHeader
      kicker="Jarrohlik markazi"
      title="Zamonaviy jarrohlik bo'limlari"
      subtitle="ISO 5 laminar havo tizimli steril amaliyot bloklari va minimal invaziv texnologiyalar."
    />

    <div className="mb-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
      <ClinicImage
        src={CLINIC_IMAGES.surgery}
        alt="Hybrid jarrohlik amaliyot xonasi"
        className="h-64 w-full grayscale sm:h-96"
        fallbackLabel="Hybrid jarrohlik bloki"
      />
    </div>

    <div className="mb-10 flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-sm text-[var(--text-secondary)]">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
      <p>
        Tibbiy maslahat va operatsiya bo'yicha barcha qarorlar faqat malakali mutaxassisning shaxsiy ko'rigidan so'ng qabul qilinadi. Bu sahifa demo ma'lumotlarni aks ettiradi.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {SURGERY_DEPARTMENTS.map((dept, idx) => (
        <Reveal key={dept.code} delay={idx * 60}>
          <SpotlightCard className="flex h-full flex-col p-7 hover:border-[var(--border-strong)]">
            <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
              {dept.code}.
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
              {dept.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {dept.desc}
            </p>
            <p className="mt-4 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
              {dept.details}
            </p>
            <button
              type="button"
              onClick={() =>
                onBook({
                  specialty: dept.name === 'Travmatologiya' ? 'Travmatolog' : 'Jarroh',
                  serviceName: dept.name,
                  type: 'Klinika qabuli',
                })
              }
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] underline-offset-4 hover:underline"
            >
              Jarroh maslahati
              <ArrowRight className="h-4 w-4" />
            </button>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  </div>
);

/* ---------------- Diagnostics Page ---------------- */
export const DiagnosticsPage: React.FC<{ onBook: (prefill: BookingPrefill) => void }> = ({
  onBook,
}) => (
  <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
    <SectionHeader
      kicker="Radiologiya va vizualizatsiya"
      title="Diagnostika markazi"
      subtitle="Yuqori aniqlikdagi MRT, KT, UTT va raqamli tekshiruvlar bir kunda."
    />

    <div className="mb-12 grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:grid-cols-12">
      <div className="lg:col-span-7">
        <ClinicImage
          src={CLINIC_IMAGES.mri}
          alt="3.0 Tesla MRT diagnostika xonasi"
          className="h-64 w-full grayscale lg:h-full"
          fallbackLabel="MRT 3.0 Tesla"
        />
      </div>
      <div className="flex flex-col justify-center p-8 lg:col-span-5">
        <p className="text-xs font-semibold text-[var(--text-muted)]">Flagman uskuna</p>
        <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
          MRT 3.0 Tesla tizimi
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          Nurlanishsiz, tinch va keng 70 sm tunnelga ega zamonaviy skaner. Bosh miya, umurtqa pog'onasi va bo'g'imlar uchun aniq klinik tasvirlar beradi.
        </p>
        <button
          type="button"
          onClick={() =>
            onBook({
              specialty: 'Nevrolog',
              serviceName: 'MRT 3.0 Tesla',
              type: 'Klinika qabuli',
            })
          }
          className="mt-6 w-fit rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-contrast)]"
        >
          MRT ga yozilish
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {DIAGNOSTIC_ITEMS.map((item) => (
        <SpotlightCard key={item.name} className="flex h-full flex-col p-7 hover:border-[var(--border-strong)]">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Diagnostika</span>
            <span>{item.duration}</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
            {item.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.desc}</p>
          <div className="mt-auto pt-6">
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <span className="font-mono text-base font-bold tabular-nums text-[var(--text-primary)]">
                {formatPrice(item.price)}
              </span>
              <button
                type="button"
                onClick={() =>
                  onBook({
                    specialty: 'Terapevt',
                    serviceName: item.name,
                    type: 'Klinika qabuli',
                  })
                }
                className="rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-contrast)]"
              >
                Yozilish
              </button>
            </div>
          </div>
        </SpotlightCard>
      ))}
    </div>
  </div>
);

/* ---------------- Laboratory Page ---------------- */
export const LaboratoryPage: React.FC<{ onNavigate: (page: PageId) => void }> = ({
  onNavigate,
}) => (
  <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
    <SectionHeader
      kicker="Klinik tahlillar"
      title="Laboratoriya"
      subtitle="Avtomatlashtirilgan tizim orqali aniq va tezkor laboratoriya tekshiruvlari."
    />

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {LAB_ITEMS.map((item) => (
        <SpotlightCard key={item.name} className="flex h-full flex-col p-7">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Tayyor bo'lishi</span>
            <span className="font-mono">{item.time}</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
            {item.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.desc}</p>
          <div className="mt-auto pt-6">
            <p className="border-t border-[var(--border-subtle)] pt-4 font-mono text-base font-bold tabular-nums text-[var(--text-primary)]">
              {formatPrice(item.price)}
            </p>
          </div>
        </SpotlightCard>
      ))}
    </div>

    <div className="mt-14 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
            Namunaviy tahlil natijalari (Demo)
          </h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Haqiqiy natijalar o'rniga faqat namoyish uchun mo'ljallangan ko'rsatkichlar.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="shrink-0 whitespace-nowrap rounded-full border border-[var(--border-strong)] px-5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
        >
          Kabinetda ko'rish
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--text-muted)]">
            <tr>
              <th className="px-6 py-3 font-semibold">Ko'rsatkich</th>
              <th className="px-6 py-3 font-semibold">Natija</th>
              <th className="px-6 py-3 font-semibold">Me'yor</th>
              <th className="px-6 py-3 font-semibold">Holat</th>
              <th className="px-6 py-3 font-semibold">Sana</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {SAMPLE_LAB_RESULTS.map((row) => (
              <tr key={row.id}>
                <td className="px-6 py-4 font-medium text-[var(--text-primary)]">{row.test}</td>
                <td className="px-6 py-4 font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                  {row.value} {row.unit}
                </td>
                <td className="px-6 py-4 font-mono tabular-nums text-[var(--text-secondary)]">
                  {row.normalRange}
                </td>
                <td className="px-6 py-4 font-medium text-[var(--text-primary)]">{row.status}</td>
                <td className="px-6 py-4 font-mono tabular-nums text-[var(--text-muted)]">
                  {row.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

/* ---------------- Pricing Page ---------------- */
export const PricingPage: React.FC<{ onBook: (prefill: BookingPrefill) => void }> = ({
  onBook,
}) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([1, 5]);

  const toggle = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalRaw = useMemo(
    () =>
      DEMO_SERVICES.filter((s) => selectedIds.includes(s.id)).reduce(
        (acc, s) => acc + s.price,
        0
      ),
    [selectedIds]
  );

  // 10% package discount when 3+ services selected
  const discount = selectedIds.length >= 3 ? Math.round(totalRaw * 0.1) : 0;
  const totalFinal = totalRaw - discount;

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Shaffof narxlar"
        title="Narxlar va kalkulyator"
        subtitle="Barcha narxlar namunaviy (demo). 3 va undan ortiq xizmat tanlanganda 10% kompleks chegirma qo'llaniladi."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7">
          <h3 className="mb-5 font-display text-xl font-bold text-[var(--text-primary)]">
            Konsultatsiya va tekshiruvlar
          </h3>
          <div className="divide-y divide-[var(--border-subtle)]">
            {DEMO_SERVICES.slice(0, 5).map((s) => (
              <div key={s.id} className="flex items-center justify-between py-3.5 text-sm">
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">{s.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{s.duration}</p>
                </div>
                <span className="font-mono font-bold tabular-nums text-[var(--text-primary)]">
                  {formatPrice(s.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7">
          <h3 className="mb-5 font-display text-xl font-bold text-[var(--text-primary)]">
            Diagnostika va davolash
          </h3>
          <div className="divide-y divide-[var(--border-subtle)]">
            {DEMO_SERVICES.slice(5, 10).map((s) => (
              <div key={s.id} className="flex items-center justify-between py-3.5 text-sm">
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">{s.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{s.duration}</p>
                </div>
                <span className="font-mono font-bold tabular-nums text-[var(--text-primary)]">
                  {formatPrice(s.price)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Calculator */}
      <div className="mt-10 grid grid-cols-1 gap-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Interaktiv narx hisoblagichi
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Kerakli xizmatlarni belgilang va taxminiy summani darhol ko'ring.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {DEMO_SERVICES.map((srv) => {
              const checked = selectedIds.includes(srv.id);
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => toggle(srv.id)}
                  className={cn(
                    'flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors',
                    checked
                      ? 'border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-card)]'
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        'flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                        checked
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                          : 'border-[var(--text-muted)]'
                      )}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </span>
                    <span className="font-medium">{srv.name}</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums">
                    {new Intl.NumberFormat('uz-UZ').format(srv.price / 1000)}k
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold text-[var(--text-muted)]">Hisob-kitob xulosasi</p>
            <div className="mt-4 divide-y divide-[var(--border-subtle)] text-sm">
              <div className="flex justify-between py-2.5">
                <span className="text-[var(--text-secondary)]">Tanlangan xizmatlar</span>
                <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                  {selectedIds.length} ta
                </span>
              </div>
              <div className="flex justify-between py-2.5">
                <span className="text-[var(--text-secondary)]">Oraliq summa</span>
                <span className="font-mono tabular-nums text-[var(--text-primary)]">
                  {formatPrice(totalRaw)}
                </span>
              </div>
              <div className="flex justify-between py-2.5">
                <span className="text-[var(--text-secondary)]">Kompleks chegirma (10%)</span>
                <span className="font-mono tabular-nums text-[var(--text-primary)]">
                  −{formatPrice(discount)}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-baseline justify-between border-t border-[var(--border-strong)] pt-4">
              <span className="text-sm font-semibold text-[var(--text-primary)]">Jami</span>
              <span className="font-mono text-2xl font-extrabold tabular-nums text-[var(--text-primary)]">
                {formatPrice(totalFinal)}
              </span>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => {
                const names = DEMO_SERVICES.filter((s) => selectedIds.includes(s.id))
                  .map((s) => s.name)
                  .slice(0, 3)
                  .join(', ');
                onBook({
                  specialty: 'Terapevt',
                  serviceName: names,
                  type: 'Klinika qabuli',
                });
              }}
              className="flex-1 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] disabled:opacity-40"
            >
              Tanlanganlarni band qilish
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="rounded-full border border-[var(--border-subtle)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Tozalash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
