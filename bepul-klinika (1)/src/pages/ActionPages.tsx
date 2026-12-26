import React, { useEffect, useMemo, useState } from 'react';
import { CalendarX2, Download, Trash2 } from 'lucide-react';
import type { Booking, BookingPrefill, PageId, UserProfile } from '../types/clinic';
import {
  DEMO_DOCTORS,
  DEMO_ROOMS,
  DEMO_SERVICES,
  SAMPLE_LAB_RESULTS,
  SPECIALTIES,
  TIME_SLOTS,
} from '../data/clinicData';
import { SectionHeader } from '../components/SharedUI';
import { cn } from '../utils/storage';

/* ---------------- Booking Page ---------------- */
export const BookingPage: React.FC<{
  bookings: Booking[];
  prefill: BookingPrefill | null;
  profile: UserProfile;
  onCreateBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => boolean;
}> = ({ bookings, prefill, profile, onCreateBooking }) => {
  const today = new Date().toISOString().split('T')[0];

  const [name, setName] = useState(profile.name || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [specialty, setSpecialty] = useState(prefill?.specialty || '');
  const [doctorName, setDoctorName] = useState(prefill?.doctorName || '');
  const [serviceName, setServiceName] = useState(prefill?.serviceName || '');
  const [type, setType] = useState<Booking['type']>(prefill?.type || 'Klinika qabuli');
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (prefill?.specialty) setSpecialty(prefill.specialty);
    if (prefill?.doctorName !== undefined) setDoctorName(prefill.doctorName);
    if (prefill?.serviceName !== undefined) setServiceName(prefill.serviceName);
    if (prefill?.type) setType(prefill.type);
  }, [prefill]);

  const busySlots = useMemo(() => {
    return new Set(
      bookings
        .filter(
          (b) =>
            b.status !== 'Bekor qilingan' &&
            b.specialty === specialty &&
            b.date === date
        )
        .map((b) => b.time)
    );
  }, [bookings, specialty, date]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onCreateBooking({
      name: name.trim(),
      phone: phone.trim(),
      specialty,
      doctorName: doctorName.trim() || undefined,
      serviceName: serviceName.trim() || undefined,
      date,
      time,
      type,
      notes: notes.trim() || undefined,
    });
    if (ok) {
      setTime('');
      setNotes('');
    }
  };

  return (
    <div className="page-enter mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        align="center"
        kicker="Onlayn bron"
        title="Qabulga yozilish"
        subtitle="Qulay sana va bo'sh vaqtni tanlang. Band qilingan soatlar avtomatik ajratiladi."
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-9"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              Ismingiz *
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ism familiya"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              Telefon raqamingiz *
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
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              Qabul turi *
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as Booking['type'])}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            >
              <option value="Klinika qabuli">Klinika qabuli</option>
              <option value="Video maslahat">Video maslahat</option>
              <option value="Check-up">Check-up</option>
              <option value="Palata so'rovi">Palata so'rovi</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              Mutaxassislik *
            </label>
            <select
              required
              value={specialty}
              onChange={(e) => {
                setSpecialty(e.target.value);
                setTime('');
              }}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            >
              <option value="">Tanlang...</option>
              {SPECIALTIES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(doctorName || serviceName) && (
          <div className="rounded-xl bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--text-secondary)]">
            {doctorName && (
              <p>
                Tanlangan shifokor:{' '}
                <strong className="text-[var(--text-primary)]">{doctorName}</strong>
              </p>
            )}
            {serviceName && (
              <p>
                Tanlangan xizmat:{' '}
                <strong className="text-[var(--text-primary)]">{serviceName}</strong>
              </p>
            )}
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
            Sana *
          </label>
          <input
            type="date"
            required
            min={today}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setTime('');
            }}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 font-mono text-sm tabular-nums text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-2.5 block text-sm font-medium text-[var(--text-primary)]">
            Qulay vaqtni tanlang *
          </label>
          <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
            {TIME_SLOTS.map((slot) => {
              const taken = busySlots.has(slot);
              const selected = time === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={taken}
                  onClick={() => setTime(slot)}
                  className={cn(
                    'rounded-lg py-2.5 font-mono text-xs font-semibold tabular-nums transition-colors',
                    taken
                      ? 'cursor-not-allowed border border-[var(--border-subtle)] text-[var(--text-muted)] line-through opacity-50'
                      : selected
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                        : 'border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
            Qo'shimcha izoh (ixtiyoriy)
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Shikoyat yoki qisqa ma'lumot..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[var(--accent)] py-3.5 text-sm font-semibold text-[var(--accent-contrast)] transition-transform hover:scale-[1.01]"
        >
          Qabulni tasdiqlash
        </button>
      </form>
    </div>
  );
};

/* ---------------- Dashboard Page ---------------- */
export const DashboardPage: React.FC<{
  profile: UserProfile;
  bookings: Booking[];
  onSaveProfile: (profile: UserProfile) => void;
  onCancelBooking: (id: string) => void;
  onNavigate: (page: PageId) => void;
}> = ({ profile, bookings, onSaveProfile, onCancelBooking, onNavigate }) => {
  const [form, setForm] = useState<UserProfile>(profile);

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Shaxsiy kabinet"
        title="Bemor kabineti (Demo)"
        subtitle="Shaxsiy profilingiz, rejalashtirilgan qabullaringiz va namunaviy tahlil natijalari."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 lg:col-span-4">
          <h3 className="mb-5 font-display text-xl font-bold text-[var(--text-primary)]">
            Profil
          </h3>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">Ism</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ismingiz"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">Telefon</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+998"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                  Tug'ilgan yil
                </label>
                <input
                  type="text"
                  value={form.birthYear}
                  onChange={(e) => setForm({ ...form, birthYear: e.target.value })}
                  placeholder="1995"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 font-mono text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                  Qon guruhi
                </label>
                <select
                  value={form.bloodGroup}
                  onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
                >
                  <option value="">Tanlang</option>
                  <option value="I (O)+">I (O)+</option>
                  <option value="II (A)+">II (A)+</option>
                  <option value="III (B)+">III (B)+</option>
                  <option value="IV (AB)+">IV (AB)+</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSaveProfile(form)}
              className="mt-2 w-full rounded-full bg-[var(--accent)] py-2.5 text-sm font-semibold text-[var(--accent-contrast)]"
            >
              Saqlash
            </button>
          </div>
        </div>

        <div className="space-y-8 lg:col-span-8">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Mening qabullarim
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="rounded-full border border-[var(--border-strong)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
              >
                + Yangi qabul
              </button>
            </div>

            {bookings.length > 0 ? (
              <div className="divide-y divide-[var(--border-subtle)]">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-display text-base font-bold text-[var(--text-primary)]">
                        {b.specialty}
                        {b.doctorName ? ` · ${b.doctorName}` : ''}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {b.type}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-mono tabular-nums">
                          {b.date} · {b.time}
                        </span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{b.status}</span>
                      </p>
                    </div>
                    {b.status !== 'Bekor qilingan' && (
                      <button
                        type="button"
                        onClick={() => onCancelBooking(b.id)}
                        className="w-fit rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        Bekor qilish
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center py-12 text-center text-[var(--text-muted)]">
                <CalendarX2 className="mb-3 h-8 w-8 opacity-60" />
                <p className="text-sm">Hozircha qabullar yo'q.</p>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            <div className="border-b border-[var(--border-subtle)] p-6">
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Demo laboratoriya natijalari
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead className="bg-[var(--bg-surface)] text-xs text-[var(--text-muted)]">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Tahlil</th>
                    <th className="px-6 py-3 font-semibold">Natija</th>
                    <th className="px-6 py-3 font-semibold">Me'yor</th>
                    <th className="px-6 py-3 font-semibold">Holat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {SAMPLE_LAB_RESULTS.map((r) => (
                    <tr key={r.id}>
                      <td className="px-6 py-3.5 font-medium text-[var(--text-primary)]">{r.test}</td>
                      <td className="px-6 py-3.5 font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                        {r.value} {r.unit}
                      </td>
                      <td className="px-6 py-3.5 font-mono tabular-nums text-[var(--text-secondary)]">
                        {r.normalRange}
                      </td>
                      <td className="px-6 py-3.5 text-[var(--text-primary)]">{r.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Admin Page ---------------- */
export const AdminPage: React.FC<{
  bookings: Booking[];
  onUpdateStatus: (id: string, status: Booking['status']) => void;
  onDeleteBooking: (id: string) => void;
  onExport: () => void;
  onClearAll: () => void;
}> = ({ bookings, onUpdateStatus, onDeleteBooking, onExport, onClearAll }) => {
  const [statusFilter, setStatusFilter] = useState<'Barchasi' | Booking['status']>('Barchasi');
  const filtered = bookings.filter(
    (b) => statusFilter === 'Barchasi' || b.status === statusFilter
  );

  return (
    <div className="page-enter mx-auto max-w-[1440px] px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <SectionHeader
        kicker="Boshqaruv paneli"
        title="Admin panel (Demo)"
        subtitle="Klinika ko'rsatkichlari, bronlar holati va JSON eksport."
        action={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            >
              <Download className="h-3.5 w-3.5" />
              Eksport (JSON)
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Tozalash
            </button>
          </div>
        }
      />

      <div className="mb-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {[
          { label: 'Shifokorlar', value: DEMO_DOCTORS.length },
          { label: 'Xizmatlar', value: DEMO_SERVICES.length },
          { label: 'Qabullar', value: bookings.length },
          { label: 'Palatalar', value: DEMO_ROOMS.length },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
          >
            <p className="text-xs text-[var(--text-muted)]">{item.label}</p>
            <p className="mt-2 font-mono text-4xl font-extrabold tabular-nums text-[var(--text-primary)]">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] p-6 sm:flex-row sm:items-center">
          <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
            Qabullar ro'yxati
          </h3>
          <div className="flex flex-wrap gap-2">
            {(['Barchasi', 'Tasdiqlangan', 'Kutilmoqda', 'Bekor qilingan'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={cn(
                  'whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  statusFilter === st
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                )}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead className="bg-[var(--bg-surface)] text-xs text-[var(--text-muted)]">
                <tr>
                  <th className="px-6 py-3 font-semibold">Bemor</th>
                  <th className="px-6 py-3 font-semibold">Yo'nalish</th>
                  <th className="px-6 py-3 font-semibold">Sana · Vaqt</th>
                  <th className="px-6 py-3 font-semibold">Holat</th>
                  <th className="px-6 py-3 font-semibold text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filtered.map((b) => (
                  <tr key={b.id}>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-[var(--text-primary)]">{b.name}</p>
                      <p className="font-mono text-xs text-[var(--text-muted)]">{b.phone}</p>
                    </td>
                    <td className="px-6 py-4 text-[var(--text-secondary)]">
                      {b.specialty}
                      {b.doctorName ? ` · ${b.doctorName}` : ''}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs tabular-nums text-[var(--text-primary)]">
                      {b.date} · {b.time}
                    </td>
                    <td className="px-6 py-4 font-medium text-[var(--text-primary)]">
                      {b.status}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(b.id, 'Tasdiqlangan')}
                          className="text-xs font-medium text-[var(--text-primary)] hover:underline"
                        >
                          Tasdiqlash
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(b.id, 'Bekor qilingan')}
                          className="text-xs font-medium text-[var(--text-secondary)] hover:underline"
                        >
                          Bekor
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteBooking(b.id)}
                          aria-label="O'chirish"
                          className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center py-14 text-center text-[var(--text-muted)]">
            <CalendarX2 className="mb-3 h-8 w-8 opacity-60" />
            <p className="text-sm">Hozircha bu filtr bo'yicha qabullar yo'q.</p>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- 404 Page ---------------- */
export const NotFoundPage: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => (
  <div className="page-enter flex min-h-[75vh] flex-col items-center justify-center px-5 pt-24 text-center">
    <p className="font-mono text-7xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-9xl">
      404
    </p>
    <p className="mt-4 text-base text-[var(--text-secondary)]">Sahifa topilmadi</p>
    <button
      type="button"
      onClick={onGoHome}
      className="mt-8 rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[var(--accent-contrast)]"
    >
      Bosh sahifaga qaytish
    </button>
  </div>
);
