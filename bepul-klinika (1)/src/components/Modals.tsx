import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  Search,
  Star,
  TriangleAlert,
  X,
} from 'lucide-react';
import type {
  Booking,
  BookingPrefill,
  Doctor,
  NewsItem,
  PageId,
  ToastItem,
} from '../types/clinic';
import { DEMO_DOCTORS, DEMO_NEWS, DEMO_SERVICES, GALLERY_ITEMS } from '../data/clinicData';
import { ClinicImage } from './Effects';
import { cn, formatPrice } from '../utils/storage';

/* ---------------- Generic Modal ---------------- */
export const ModalShell: React.FC<{
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}> = ({ open, onClose, children, maxWidth = 'max-w-xl' }) => {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={cn(
          'relative max-h-[88vh] w-full overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl sm:p-8 page-enter',
          maxWidth
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Yopish"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
};

/* ---------------- Doctor Detail Modal ---------------- */
export const DoctorDetailModal: React.FC<{
  doctor: Doctor | null;
  onClose: () => void;
  onBook: (prefill: BookingPrefill) => void;
}> = ({ doctor, onClose, onBook }) => (
  <ModalShell open={Boolean(doctor)} onClose={onClose} maxWidth="max-w-2xl">
    {doctor && (
      <div className="space-y-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          {doctor.image ? (
            <ClinicImage
              src={doctor.image}
              alt={doctor.name}
              className="h-44 w-full shrink-0 rounded-xl grayscale sm:h-48 sm:w-40"
              fallbackLabel={doctor.initials}
            />
          ) : (
            <div className="bg-arch-grid flex h-36 w-full shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:h-44 sm:w-40">
              <span className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                {doctor.initials}
              </span>
            </div>
          )}

          <div className="min-w-0 flex-1 pr-6">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              {doctor.specialty}
              <span aria-hidden="true" className="mx-2">·</span>
              {doctor.available ? 'Qabulga ochiq' : 'Hozir band'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {doctor.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {doctor.bio}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <Star className="h-3.5 w-3.5 fill-current text-[var(--text-primary)]" />
                {doctor.rating} ({doctor.patientsServed}+ bemor)
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5" />
                {doctor.experience} yil tajriba
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <MapPin className="h-3.5 w-3.5" />
                {doctor.room}-xona
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border-y border-[var(--border-subtle)] py-5 sm:grid-cols-2">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
              <GraduationCap className="h-3.5 w-3.5" /> Ma'lumoti
            </p>
            <p className="mt-1 text-sm text-[var(--text-primary)]">{doctor.education}</p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
              <Languages className="h-3.5 w-3.5" /> Tillar
            </p>
            <p className="mt-1 text-sm text-[var(--text-primary)]">
              {doctor.languages.join(' · ')}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs text-[var(--text-muted)]">
              Qabul kunlari: {doctor.days.join(', ')}
            </p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-[var(--text-primary)]">
              {formatPrice(doctor.price)}
            </p>
          </div>
          <div className="flex w-full gap-3 sm:w-auto">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook({
                  specialty: doctor.specialty,
                  doctorName: doctor.name,
                  type: 'Klinika qabuli',
                });
              }}
              className="flex-1 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-transform hover:scale-[1.02] sm:flex-none whitespace-nowrap"
            >
              Qabulga yozilish
            </button>
          </div>
        </div>
      </div>
    )}
  </ModalShell>
);

/* ---------------- Booking Confirmation Modal ---------------- */
export const BookingSuccessModal: React.FC<{
  booking: Booking | null;
  onClose: () => void;
  onGoDashboard: () => void;
}> = ({ booking, onClose, onGoDashboard }) => (
  <ModalShell open={Boolean(booking)} onClose={onClose} maxWidth="max-w-md">
    {booking && (
      <div className="space-y-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
          <CalendarCheck className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Qabul tasdiqlandi
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Bu demo bron mahalliy xotirada saqlandi. Haqiqiy tasdiqlash uchun klinika registraturasi bog'lanadi.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] text-sm">
          <div className="flex justify-between py-2.5">
            <span className="text-[var(--text-secondary)]">Bemor</span>
            <span className="font-semibold text-[var(--text-primary)]">{booking.name}</span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="text-[var(--text-secondary)]">Tur</span>
            <span className="font-semibold text-[var(--text-primary)]">{booking.type}</span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="text-[var(--text-secondary)]">Yo'nalish</span>
            <span className="font-semibold text-[var(--text-primary)]">{booking.specialty}</span>
          </div>
          {booking.doctorName && (
            <div className="flex justify-between py-2.5">
              <span className="text-[var(--text-secondary)]">Shifokor</span>
              <span className="font-semibold text-[var(--text-primary)]">{booking.doctorName}</span>
            </div>
          )}
          <div className="flex justify-between py-2.5">
            <span className="text-[var(--text-secondary)]">Sana va vaqt</span>
            <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
              {booking.date} · {booking.time}
            </span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoDashboard();
            }}
            className="flex-1 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)]"
          >
            Kabinetga o'tish
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
          >
            Yopish
          </button>
        </div>
      </div>
    )}
  </ModalShell>
);

/* ---------------- Quick Search Modal (Ctrl+K) ---------------- */
const SEARCH_PAGES: Array<{ id: PageId; label: string; desc: string }> = [
  { id: 'home', label: 'Bosh sahifa', desc: 'Asosiy sahifa' },
  { id: 'doctors', label: 'Shifokorlar', desc: '24 ta mutaxassis katalogi' },
  { id: 'services', label: 'Tibbiy xizmatlar', desc: 'Konsultatsiya va diagnostika' },
  { id: 'checkup', label: 'Check-up dasturlari', desc: '3 ta profilaktik paket' },
  { id: 'telemedicine', label: 'Telemeditsina', desc: 'Onlayn video maslahat' },
  { id: 'calculator', label: 'Sog\'liq kalkulyatori', desc: 'BMI va suv me\'yori' },
  { id: 'surgery', label: 'Jarrohlik markazi', desc: '6 ta jarrohlik bo\'limi' },
  { id: 'diagnostics', label: 'Diagnostika', desc: 'MRT 3.0T, KT, UTT, EKG' },
  { id: 'laboratory', label: 'Laboratoriya', desc: 'Tahlillar va demo natijalar' },
  { id: 'pricing', label: 'Narxlar va hisoblagich', desc: 'Interaktiv narx kalkulyatori' },
  { id: 'emergency', label: 'Tez yordam 24/7', desc: 'Shoshilinch triaj protokoli' },
  { id: 'pharmacy', label: 'Dorixona', desc: 'Axborot katalogi' },
  { id: 'rooms', label: 'Palatalar', desc: 'Statsionar xonalar' },
  { id: 'booking', label: 'Qabulga yozilish', desc: 'Onlayn bron formasi' },
  { id: 'dashboard', label: 'Bemor kabineti', desc: 'Profil va qabullarim' },
  { id: 'admin', label: 'Admin panel', desc: 'Statistika va eksport' },
];

export const QuickSearchModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
  onSelectDoctor: (doc: Doctor) => void;
  onSelectArticle: (article: NewsItem) => void;
}> = ({ open, onClose, onNavigate, onSelectDoctor, onSelectArticle }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const q = query.trim().toLowerCase();
  const matchedPages = SEARCH_PAGES.filter(
    (p) => !q || p.label.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
  ).slice(0, 5);
  const matchedDoctors = q
    ? DEMO_DOCTORS.filter(
        (d) =>
          d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];
  const matchedServices = q
    ? DEMO_SERVICES.filter(
        (s) => s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];
  const matchedNews = q
    ? DEMO_NEWS.filter((n) => n.title.toLowerCase().includes(q)).slice(0, 2)
    : [];

  return (
    <ModalShell open={open} onClose={onClose} maxWidth="max-w-xl">
      <div className="space-y-4">
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] pb-3 pr-8">
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Shifokor, xizmat yoki bo'lim qidirish..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>

        <div className="max-h-[55vh] space-y-5 overflow-y-auto pr-1">
          {matchedPages.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold text-[var(--text-muted)]">Bo'limlar</p>
              <div className="space-y-1">
                {matchedPages.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onNavigate(p.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-[var(--bg-surface)]"
                  >
                    <span className="font-medium text-[var(--text-primary)]">{p.label}</span>
                    <span className="text-xs text-[var(--text-muted)]">{p.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedDoctors.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold text-[var(--text-muted)]">Shifokorlar</p>
              <div className="space-y-1">
                {matchedDoctors.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectDoctor(doc);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-[var(--bg-surface)]"
                  >
                    <span className="font-medium text-[var(--text-primary)]">{doc.name}</span>
                    <span className="text-xs text-[var(--text-muted)]">{doc.specialty}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedServices.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold text-[var(--text-muted)]">Xizmatlar</p>
              <div className="space-y-1">
                {matchedServices.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => {
                      onNavigate('services');
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-[var(--bg-surface)]"
                  >
                    <span className="font-medium text-[var(--text-primary)]">{srv.name}</span>
                    <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      {formatPrice(srv.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedNews.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold text-[var(--text-muted)]">Yangiliklar</p>
              <div className="space-y-1">
                {matchedNews.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectArticle(item);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-[var(--bg-surface)]"
                  >
                    <span className="font-medium text-[var(--text-primary)]">{item.title}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">{item.date}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {!matchedPages.length &&
            !matchedDoctors.length &&
            !matchedServices.length &&
            !matchedNews.length && (
              <p className="py-10 text-center text-sm text-[var(--text-muted)]">
                Hech narsa topilmadi. Boshqa so'z bilan qidirib ko'ring.
              </p>
            )}
        </div>
      </div>
    </ModalShell>
  );
};

/* ---------------- Article Reader Modal ---------------- */
export const ArticleModal: React.FC<{
  article: NewsItem | null;
  onClose: () => void;
}> = ({ article, onClose }) => (
  <ModalShell open={Boolean(article)} onClose={onClose} maxWidth="max-w-2xl">
    {article && (
      <article className="space-y-5">
        {article.image && (
          <ClinicImage
            src={article.image}
            alt={article.title}
            className="h-56 w-full rounded-xl grayscale sm:h-64"
            fallbackLabel={article.title}
          />
        )}
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime} o'qish</span>
        </div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {article.title}
        </h2>
        <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          {article.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </article>
    )}
  </ModalShell>
);

/* ---------------- Gallery Lightbox Modal ---------------- */
export const LightboxModal: React.FC<{
  index: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}> = ({ index, onClose, onChangeIndex }) => {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % GALLERY_ITEMS.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, onChangeIndex]);

  const item = index !== null ? GALLERY_ITEMS[index] : null;

  return (
    <ModalShell open={index !== null} onClose={onClose} maxWidth="max-w-4xl">
      {item && index !== null && (
        <div className="space-y-4">
          <ClinicImage
            src={item.src}
            alt={item.title}
            className="h-[55vh] w-full rounded-xl grayscale"
            fallbackLabel={item.title}
          />
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[var(--text-muted)]">
                {item.category}
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="font-mono tabular-nums">
                  {index + 1} / {GALLERY_ITEMS.length}
                </span>
              </p>
              <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {item.title}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Oldingi rasm"
                onClick={() =>
                  onChangeIndex((index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Keyingi rasm"
                onClick={() => onChangeIndex((index + 1) % GALLERY_ITEMS.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
};

/* ---------------- Toast Container ---------------- */
export const ToastContainer: React.FC<{
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}> = ({ toasts, onDismiss }) => {
  if (!toasts.length) return null;

  return (
    <div
      className="fixed right-4 top-20 z-[60] flex max-w-xs flex-col gap-2.5 sm:right-6"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="toast-enter flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--accent)] px-4 py-3 text-sm font-medium text-[var(--accent-contrast)] shadow-xl"
        >
          {t.tone === 'warning' ? (
            <TriangleAlert className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          )}
          <span className="flex-1">{t.message}</span>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Yopish"
            className="opacity-70 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
