import { useCallback, useEffect, useState } from 'react';
import {
  GALLERY_ITEMS,
  type AppRoute,
  type EquipmentItem,
  type TreatmentItem,
} from './data/clinicData';
import { CinematicIntro, GoldParticlesCanvas } from './components/Effects';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingContactBalloons } from './components/FloatingContactBalloons';
import {
  EquipmentLightboxModal,
  GalleryLightboxModal,
  LegalModal,
  MobileDrawer,
  TreatmentDetailModal,
} from './components/Modals';
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { EquipmentPage } from './pages/EquipmentPage';
import { BookingPage } from './pages/BookingPage';

function getInitialRoute(): { route: AppRoute; treatment: string } {
  if (typeof window === 'undefined') {
    return { route: 'home', treatment: '' };
  }
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view');
  const treatment = params.get('treatment') || '';
  if (
    view === 'treatments' ||
    view === 'equipment' ||
    view === 'booking' ||
    view === 'home'
  ) {
    return { route: view, treatment };
  }
  if (treatment) {
    return { route: 'booking', treatment };
  }
  return { route: 'home', treatment: '' };
}

export default function App() {
  const initial = getInitialRoute();
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [selectedTreatment, setSelectedTreatment] = useState<string>(
    initial.treatment,
  );

  // Modal states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTreatmentModal, setActiveTreatmentModal] =
    useState<TreatmentItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeEquipmentModal, setActiveEquipmentModal] =
    useState<EquipmentItem | null>(null);
  const [legalTitle, setLegalTitle] = useState<
    'Privacy Policy' | 'Terms and Conditions' | null
  >(null);

  useEffect(() => {
    const onPopState = () => {
      const next = getInitialRoute();
      setRoute(next.route);
      if (next.treatment) setSelectedTreatment(next.treatment);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const syncUrl = useCallback(
    (nextRoute: AppRoute, treatmentParam?: string) => {
      try {
        const url = new URL(window.location.href);
        if (nextRoute === 'home') {
          url.searchParams.delete('view');
          url.searchParams.delete('treatment');
        } else {
          url.searchParams.set('view', nextRoute);
          if (nextRoute === 'booking' && treatmentParam) {
            url.searchParams.set('treatment', treatmentParam);
          } else {
            url.searchParams.delete('treatment');
          }
        }
        window.history.pushState({}, '', url.toString());
      } catch {
        // Ignore history pushState errors
      }
    },
    [],
  );

  const handleNavigate = useCallback(
    (nextRoute: AppRoute, sectionId?: string) => {
      setRoute(nextRoute);
      syncUrl(nextRoute);

      if (nextRoute === 'home' && sectionId) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }, 50);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    [syncUrl],
  );

  const handleBookTreatmentFromPage = useCallback(
    (treatmentName: string) => {
      setSelectedTreatment(treatmentName);
      setRoute('booking');
      syncUrl('booking', treatmentName);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [syncUrl],
  );

  const handleStepLightbox = useCallback((dir: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return 0;
      return (prev + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-warm-ivory text-deep-charcoal">
      {route === 'home' && <CinematicIntro />}
      {route === 'home' && <GoldParticlesCanvas />}

      <Header
        activeRoute={route}
        onNavigate={handleNavigate}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {route === 'home' && (
        <main id="main-content" className="relative z-20">
          <HomePage
            selectedTreatment={selectedTreatment}
            onSelectTreatmentForBooking={setSelectedTreatment}
            onOpenTreatmentModal={setActiveTreatmentModal}
            onOpenGalleryLightbox={setLightboxIndex}
            onOpenEquipmentModal={setActiveEquipmentModal}
            onNavigate={handleNavigate}
          />
        </main>
      )}

      {route === 'treatments' && (
        <TreatmentsPage
          onOpenTreatmentModal={setActiveTreatmentModal}
          onBookTreatment={handleBookTreatmentFromPage}
        />
      )}

      {route === 'equipment' && (
        <EquipmentPage onOpenEquipmentModal={setActiveEquipmentModal} />
      )}

      {route === 'booking' && (
        <BookingPage initialTreatment={selectedTreatment} />
      )}

      <Footer onNavigate={handleNavigate} onOpenLegal={setLegalTitle} />

      <FloatingContactBalloons />

      <MobileDrawer
        isOpen={mobileMenuOpen}
        activeRoute={route}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      <TreatmentDetailModal
        treatment={activeTreatmentModal}
        onClose={() => setActiveTreatmentModal(null)}
        onBookTreatment={(treatmentName) => {
          if (route === 'home') {
            setSelectedTreatment(treatmentName);
            document
              .getElementById('booking')
              ?.scrollIntoView({ behavior: 'smooth' });
          } else {
            handleBookTreatmentFromPage(treatmentName);
          }
        }}
      />

      <GalleryLightboxModal
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onStep={handleStepLightbox}
      />

      <EquipmentLightboxModal
        item={activeEquipmentModal}
        onClose={() => setActiveEquipmentModal(null)}
      />

      <LegalModal title={legalTitle} onClose={() => setLegalTitle(null)} />
    </div>
  );
}
