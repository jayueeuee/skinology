import { ClipboardList, Menu } from 'lucide-react';
import type { AppRoute } from '../data/clinicData';

interface HeaderProps {
  activeRoute: AppRoute;
  bookingCount: number;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenAdmin: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({
  activeRoute,
  bookingCount,
  onNavigate,
  onOpenAdmin,
  onOpenMobileMenu,
}: HeaderProps) {
  return (
    <header
      id="site-header"
      className="fixed top-0 inset-x-0 z-40 transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-4">
        <nav
          aria-label="Primary Navigation"
          className="glass-nav rounded-full border border-outline-variant/50 px-5 md:px-7 py-3 flex items-center justify-between gap-4 shadow-sm"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'hero');
            }}
            className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-full shrink-0"
          >
            <span
              className="w-2 h-2 rounded-full bg-elegant-gold shrink-0"
              aria-hidden="true"
            />
            <span className="font-display text-title-lg tracking-wider text-deep-charcoal whitespace-nowrap">
              SKINOLOGY
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'about');
              }}
              className="font-label text-label-lg uppercase text-deep-charcoal hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('treatments');
              }}
              aria-current={activeRoute === 'treatments' ? 'page' : undefined}
              className={`font-label text-label-lg uppercase transition-colors whitespace-nowrap shrink-0 ${
                activeRoute === 'treatments'
                  ? 'text-primary border-b border-primary pb-0.5'
                  : 'text-deep-charcoal hover:text-primary'
              }`}
            >
              Treatments
            </a>
            <a
              href="#womens-gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'womens-gallery');
              }}
              className="font-label text-label-lg uppercase text-deep-charcoal hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              Gallery
            </a>
            <a
              href="#machines"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('equipment');
              }}
              aria-current={activeRoute === 'equipment' ? 'page' : undefined}
              className={`font-label text-label-lg uppercase transition-colors whitespace-nowrap shrink-0 ${
                activeRoute === 'equipment'
                  ? 'text-primary border-b border-primary pb-0.5'
                  : 'text-deep-charcoal hover:text-primary'
              }`}
            >
              Equipment
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'contact');
              }}
              className="font-label text-label-lg uppercase text-deep-charcoal hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              id="open-admin-btn"
              type="button"
              onClick={onOpenAdmin}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-outline-variant text-deep-charcoal hover:bg-champagne-beige transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Clinic Administrator Booking Queue"
            >
              <ClipboardList
                className="w-4 h-4 text-primary"
                aria-hidden="true"
              />
              <span className="font-label text-label-sm uppercase">Admin</span>
              <span
                id="admin-count-badge"
                className="font-mono text-mono-sm text-primary tabular-nums"
              >
                {bookingCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="hidden md:inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary uppercase transition-transform duration-state-change ease-state-change hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase">
                Book Appointment
              </span>
            </button>

            <button
              id="mobile-menu-open"
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-deep-charcoal cursor-pointer"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
