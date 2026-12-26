import React from 'react';
import type { PageId } from '../types/clinic';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const linkClass =
    'text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]';

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)]"
            >
              BEPUL KLINIKA
            </button>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              Sizning sog'lig'ingiz — bizning ustuvor vazifamiz. Zamonaviy diagnostika, tajribali mutaxassislar va g'amxo'r parvarish.
            </p>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              Dush–Yak · 24/7 shoshilinch xizmat
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-semibold text-[var(--text-primary)]">
              Sahifalar
            </h3>
            <ul className="space-y-2.5">
              <li><button type="button" onClick={() => onNavigate('home')} className={linkClass}>Bosh sahifa</button></li>
              <li><button type="button" onClick={() => onNavigate('doctors')} className={linkClass}>Shifokorlar</button></li>
              <li><button type="button" onClick={() => onNavigate('checkup')} className={linkClass}>Check-up dasturlari</button></li>
              <li><button type="button" onClick={() => onNavigate('about')} className={linkClass}>Klinika haqida</button></li>
              <li><button type="button" onClick={() => onNavigate('news')} className={linkClass}>Yangiliklar</button></li>
              <li><button type="button" onClick={() => onNavigate('faq')} className={linkClass}>FAQ</button></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-semibold text-[var(--text-primary)]">
              Bo'limlar
            </h3>
            <ul className="space-y-2.5">
              <li><button type="button" onClick={() => onNavigate('services')} className={linkClass}>Tibbiy xizmatlar</button></li>
              <li><button type="button" onClick={() => onNavigate('surgery')} className={linkClass}>Jarrohlik markazi</button></li>
              <li><button type="button" onClick={() => onNavigate('diagnostics')} className={linkClass}>Diagnostika</button></li>
              <li><button type="button" onClick={() => onNavigate('laboratory')} className={linkClass}>Laboratoriya</button></li>
              <li><button type="button" onClick={() => onNavigate('telemedicine')} className={linkClass}>Telemeditsina</button></li>
              <li><button type="button" onClick={() => onNavigate('calculator')} className={linkClass}>Sog'liq kalkulyatori</button></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-semibold text-[var(--text-primary)]">
              Aloqa va kabinet
            </h3>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <p className="font-mono tabular-nums">+998 (00) 000-00-00 (Demo)</p>
              <p>info@bepulklinika.uz (Demo)</p>
              <p>Toshkent, O'zbekiston (Demo)</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-4 text-sm">
              <button type="button" onClick={() => onNavigate('dashboard')} className="font-medium text-[var(--text-primary)] underline underline-offset-4">
                Bemor kabineti
              </button>
              <button type="button" onClick={() => onNavigate('admin')} className="font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4">
                Admin
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© 2026 BEPUL KLINIKA. Barcha huquqlar himoyalangan. Demo loyiha.</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => onNavigate('emergency')} className="hover:text-[var(--text-primary)]">
              Tez yordam
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onNavigate('pharmacy')} className="hover:text-[var(--text-primary)]">
              Dorixona
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onNavigate('rooms')} className="hover:text-[var(--text-primary)]">
              Palatalar
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
