import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type {
  Booking,
  BookingPrefill,
  Doctor,
  NewsItem,
  PageId,
  ToastItem,
  UserProfile,
} from './types/clinic';
import { DEMO_DOCTORS, DEMO_ROOMS, DEMO_SERVICES } from './data/clinicData';
import { loadStorage, saveStorage } from './utils/storage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MouseTrail } from './components/MouseTrail';
import {
  ArticleModal,
  BookingSuccessModal,
  DoctorDetailModal,
  LightboxModal,
  QuickSearchModal,
  ToastContainer,
} from './components/Modals';
import { HomePage } from './pages/HomePage';
import {
  DiagnosticsPage,
  DoctorsPage,
  LaboratoryPage,
  PricingPage,
  ServicesPage,
  SurgeryPage,
} from './pages/DirectoryPages';
import {
  AboutPage,
  CheckupPage,
  ContactPage,
  EmergencyPage,
  FaqPage,
  HealthToolsPage,
  NewsPage,
  PharmacyPage,
  RoomsPage,
  TelemedicinePage,
} from './pages/ExtraPages';
import {
  AdminPage,
  BookingPage,
  DashboardPage,
  NotFoundPage,
} from './pages/ActionPages';

const VALID_PAGES = new Set<PageId>([
  'home',
  'doctors',
  'services',
  'surgery',
  'diagnostics',
  'laboratory',
  'pricing',
  'checkup',
  'telemedicine',
  'calculator',
  'emergency',
  'pharmacy',
  'rooms',
  'about',
  'news',
  'contact',
  'booking',
  'faq',
  'dashboard',
  'admin',
]);

function readHashPage(): PageId {
  const raw = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.has(raw) ? raw : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => readHashPage());
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = loadStorage<string>('bk_theme', 'light');
    return saved === 'dark';
  });
  const [bookings, setBookings] = useState<Booking[]>(() =>
    loadStorage<Booking[]>('bk_bookings', [])
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    loadStorage<UserProfile>('bk_profile', {
      name: '',
      phone: '',
      birthYear: '',
      bloodGroup: '',
    })
  );

  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const pushToast = useCallback(
    (message: string, tone: ToastItem['tone'] = 'default') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    },
    []
  );

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    saveStorage('bk_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Persist bookings & profile
  useEffect(() => {
    saveStorage('bk_bookings', bookings);
  }, [bookings]);

  useEffect(() => {
    saveStorage('bk_profile', profile);
  }, [profile]);

  // Hash navigation sync
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readHashPage());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K for quick search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll to top button visibility
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    const target = VALID_PAGES.has(page) ? page : 'notfound';
    window.location.hash = target;
    setCurrentPage(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const startBooking = useCallback(
    (nextPrefill: BookingPrefill) => {
      setPrefill(nextPrefill);
      navigateTo('booking');
    },
    [navigateTo]
  );

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      pushToast(next ? 'Qorong\'u rejim yoqildi' : 'Yorug\' rejim yoqildi');
      return next;
    });
  };

  const handleCreateBooking = (
    input: Omit<Booking, 'id' | 'createdAt' | 'status'>
  ): boolean => {
    if (!input.name || !input.phone || !input.specialty || !input.date || !input.time) {
      pushToast('Barcha majburiy maydonlarni to\'ldiring', 'warning');
      return false;
    }

    const duplicate = bookings.some(
      (b) =>
        b.status !== 'Bekor qilingan' &&
        b.specialty === input.specialty &&
        b.date === input.date &&
        b.time === input.time
    );
    if (duplicate) {
      pushToast('Bu vaqt band. Boshqa vaqt tanlang.', 'warning');
      return false;
    }

    const created: Booking = {
      ...input,
      id: `BK-${Date.now().toString(36).toUpperCase()}`,
      status: 'Tasdiqlangan',
      createdAt: Date.now(),
    };

    setBookings((prev) => [created, ...prev]);
    setConfirmedBooking(created);
    pushToast('Qabul muvaffaqiyatli yaratildi (Demo)', 'success');
    return true;
  };

  const handleUpdateBookingStatus = (id: string, status: Booking['status']) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    pushToast(`Holat yangilandi: ${status}`);
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    pushToast('Qabul yozuvi o\'chirildi');
  };

  const handleSaveProfile = (next: UserProfile) => {
    setProfile(next);
    pushToast('Profil saqlandi (Demo)');
  };

  const handleExport = () => {
    const payload = {
      doctors: DEMO_DOCTORS,
      services: DEMO_SERVICES,
      rooms: DEMO_ROOMS,
      bookings,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bepul-klinika-demo.json';
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Ma\'lumotlar JSON formatida eksport qilindi');
  };

  const handleClearAll = () => {
    setBookings([]);
    pushToast('Barcha demo qabullar tozalandi');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigateTo}
            onBook={startBooking}
            onSelectDoctor={setSelectedDoctor}
            onSelectArticle={setSelectedArticle}
          />
        );
      case 'doctors':
        return (
          <DoctorsPage onViewDoctor={setSelectedDoctor} onBook={startBooking} />
        );
      case 'services':
        return <ServicesPage onBook={startBooking} />;
      case 'surgery':
        return <SurgeryPage onBook={startBooking} />;
      case 'diagnostics':
        return <DiagnosticsPage onBook={startBooking} />;
      case 'laboratory':
        return <LaboratoryPage onNavigate={navigateTo} />;
      case 'pricing':
        return <PricingPage onBook={startBooking} />;
      case 'checkup':
        return <CheckupPage onBook={startBooking} />;
      case 'telemedicine':
        return (
          <TelemedicinePage
            onQuickBookVideo={(doctorName, specialty) =>
              startBooking({
                doctorName,
                specialty,
                type: 'Video maslahat',
                serviceName: 'Onlayn video maslahat',
              })
            }
          />
        );
      case 'calculator':
        return <HealthToolsPage onNavigateBooking={() => navigateTo('booking')} />;
      case 'emergency':
        return <EmergencyPage onBook={startBooking} />;
      case 'pharmacy':
        return <PharmacyPage />;
      case 'rooms':
        return <RoomsPage onBook={startBooking} />;
      case 'about':
        return <AboutPage onOpenLightbox={setLightboxIndex} />;
      case 'news':
        return <NewsPage onSelectArticle={setSelectedArticle} />;
      case 'contact':
        return <ContactPage onSent={() => pushToast('Xabaringiz yuborildi (Demo)')} />;
      case 'faq':
        return <FaqPage />;
      case 'booking':
        return (
          <BookingPage
            bookings={bookings}
            prefill={prefill}
            profile={profile}
            onCreateBooking={handleCreateBooking}
          />
        );
      case 'dashboard':
        return (
          <DashboardPage
            profile={profile}
            bookings={bookings}
            onSaveProfile={handleSaveProfile}
            onCancelBooking={(id) => handleUpdateBookingStatus(id, 'Bekor qilingan')}
            onNavigate={navigateTo}
          />
        );
      case 'admin':
        return (
          <AdminPage
            bookings={bookings}
            onUpdateStatus={handleUpdateBookingStatus}
            onDeleteBooking={handleDeleteBooking}
            onExport={handleExport}
            onClearAll={handleClearAll}
          />
        );
      default:
        return <NotFoundPage onGoHome={() => navigateTo('home')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <MouseTrail isDark={isDark} />
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>{renderPage()}</main>

      <Footer onNavigate={navigateTo} />

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Yuqoriga"
          className="fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] shadow-lg transition-transform hover:-translate-y-0.5"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Global Modals & Toasts */}
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((item) => item.id !== id))}
      />
      <QuickSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateTo}
        onSelectDoctor={setSelectedDoctor}
        onSelectArticle={setSelectedArticle}
      />
      <DoctorDetailModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        onBook={startBooking}
      />
      <BookingSuccessModal
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
        onGoDashboard={() => navigateTo('dashboard')}
      />
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
      <LightboxModal
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
