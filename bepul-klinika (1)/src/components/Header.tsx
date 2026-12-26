import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { PageId } from '../types/clinic';
import { cn } from '../utils/storage';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const DEPARTMENT_GROUPS: Array<{
  title: string;
  items: Array<{ id: PageId; label: string; desc: string }>;
}> = [
  {
    title: 'Tibbiy bo\'limlar',
    items: [
      { id: 'surgery', label: 'Jarrohlik', desc: 'Laparoskopiya va mikrojarrohlik' },
      { id: 'diagnostics', label: 'Diagnostika', desc: 'MRT 3.0T, KT, UTT va EKG' },
      { id: 'laboratory', label: 'Laboratoriya', desc: 'Tezkor tahlillar va namunalar' },
      { id: 'emergency', label: 'Tez yordam 24/7', desc: 'Shoshilinch triaj va monitoring' },
    ],
  },
  {
    title: 'Yangi xizmatlar',
    items: [
      { id: 'checkup', label: 'Check-up dasturlari', desc: 'Asosiy, kardiologik va VIP' },
      { id: 'telemedicine', label: 'Telemeditsina', desc: 'Onlayn video maslahat' },
      { id: 'calculator', label: 'Sog\'liq kalkulyatori', desc: 'BMI va suv me\'yori' },
      { id: 'pharmacy', label: 'Dorixona', desc: 'Axborot katalogi' },
    ],
  },
  {
    title: 'Klinika va kabinet',
    items: [
      { id: 'rooms', label: 'Palatalar', desc: 'Standartdan VIP xonalargacha' },
      { id: 'about', label: 'Klinika haqida', desc: 'Tarix, missiya va galereya' },
      { id: 'news', label: 'Yangiliklar', desc: 'Maqolalar va e\'lonlar' },
      { id: 'contact', label: 'Aloqa', desc: 'Manzil va murojaat formasi' },
      { id: 'faq', label: 'FAQ', desc: 'Ko\'p beriladigan savollar' },
      { id: 'dashboard', label: 'Bemor kabineti', desc: 'Profil va qabullarim' },
      { id: 'admin', label: 'Admin panel', desc: 'Statistika va eksport' },
    ],
  },
];

const DEPARTMENT_IDS: PageId[] = DEPARTMENT_GROUPS.flatMap((g) => g.items.map((i) => i.id));

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  isDark,
  onToggleTheme,
  onOpenSearch,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(1, y / total) : 0);
      setScrolled(y > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  const isDepartmentActive = DEPARTMENT_IDS.includes(currentPage);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-200',
        scrolled
          ? 'glass-header border-b border-[var(--border-subtle)]'
          : 'border-b border-transparent bg-[var(--bg-canvas)]/70 backdrop-blur-md'
      )}
    >
      {/* Compositor-only scroll progress bar */}
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="h-[2px] w-full origin-left bg-[var(--accent)] transition-transform duration-75"
      />

      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="shrink-0 whitespace-nowrap font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          BEPUL KLINIKA
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Asosiy navigatsiya">
          {(
            [
              { id: 'home', label: 'Bosh sahifa' },
              { id: 'doctors', label: 'Shifokorlar' },
              { id: 'services', label: 'Xizmatlar' },
              { id: 'pricing', label: 'Narxlar' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={cn(
                'relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors',
                currentPage === item.id
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {item.label}
              {currentPage === item.id && (
                <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[var(--accent)]" />
              )}
            </button>
          ))}

          {/* Bo'limlar dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className={cn(
                'relative flex shrink-0 items-center gap-1 whitespace-nowrap py-1 text-sm font-medium transition-colors',
                isDepartmentActive || dropdownOpen
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              Bo'limlar
              <ChevronDown
                className={cn('h-3.5 w-3.5 transition-transform duration-200', dropdownOpen && 'rotate-180')}
              />
              {isDepartmentActive && (
                <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[var(--accent)]" />
              )}
            </button>

            {dropdownOpen && (
              <div className="absolute left-1/2 top-full mt-4 w-[680px] -translate-x-1/2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-xl">
                <div className="grid grid-cols-3 gap-6">
                  {DEPARTMENT_GROUPS.map((group) => (
                    <div key={group.title}>
                      <p className="mb-3 text-xs font-semibold text-[var(--text-muted)]">
                        {group.title}
                      </p>
                      <div className="space-y-1">
                        {group.items.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNav(item.id)}
                            className={cn(
                              'block w-full rounded-lg px-2.5 py-2 text-left transition-colors',
                              currentPage === item.id
                                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                            )}
                          >
                            <div className="text-sm font-medium leading-tight">{item.label}</div>
                            <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                              {item.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Primary action + compact utilities */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Tezkor qidiruv"
            title="Tezkor qidiruv (Ctrl+K)"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Mavzuni o'zgartirish"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} />
            ) : (
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('booking')}
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] lg:inline-flex"
          >
            Qabulga yozilish
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menyu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-70px)] overflow-y-auto border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 pb-8 pt-4 lg:hidden">
          <div className="mb-4 grid grid-cols-2 gap-2">
            {(
              [
                { id: 'home', label: 'Bosh sahifa' },
                { id: 'doctors', label: 'Shifokorlar' },
                { id: 'services', label: 'Xizmatlar' },
                { id: 'pricing', label: 'Narxlar' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={cn(
                  'rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors',
                  currentPage === item.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {DEPARTMENT_GROUPS.map((group) => (
            <div key={group.title} className="mt-5">
              <p className="mb-2 text-xs font-semibold text-[var(--text-muted)]">{group.title}</p>
              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-[var(--text-primary)]"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-[var(--text-muted)]">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() => handleNav('booking')}
            className="mt-6 w-full rounded-full bg-[var(--accent)] py-3 text-sm font-semibold text-[var(--accent-contrast)]"
          >
            Qabulga yozilish
          </button>
        </div>
      )}
    </header>
  );
};
