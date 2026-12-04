import { ArrowUp } from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  CLINIC_INFO,
  IMAGES,
  type AppRoute,
} from '../data/clinicData';

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenLegal: (title: 'Privacy Policy' | 'Terms and Conditions') => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const handleBackToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-deep-charcoal text-warm-ivory pt-16 pb-10 px-5 md:px-10 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-warm-ivory/15">
          <div className="md:col-span-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img
                src={IMAGES.logo}
                alt="SKINOLOGY logo"
                className="w-11 h-11 rounded-full bg-pure-white p-1.5 object-contain shadow-sm shrink-0"
              />
              <span className="font-display text-headline-md tracking-wider text-pure-white">
                SKINOLOGY
              </span>
            </div>
            <p className="font-label text-label-sm uppercase text-elegant-gold">
              {CLINIC_INFO.subtitle}
            </p>
            <p className="font-body text-body-md text-champagne-beige/80 max-w-xs">
              {CLINIC_INFO.locationFull}. {CLINIC_INFO.clienteleNote}.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className="font-label text-label-sm uppercase text-elegant-gold mb-1">
              Navigation
            </span>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'about');
              }}
              className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
            >
              About &amp; Doctor
            </a>
            <a
              href="#womens-gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'womens-gallery');
              }}
              className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
            >
              Women&apos;s Gallery
            </a>
            <a
              href="#equipment"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('equipment');
              }}
              className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
            >
              Equipment
            </a>
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('booking');
              }}
              className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
            >
              Book Appointment
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className="font-label text-label-sm uppercase text-elegant-gold mb-1">
              Our Services
            </span>
            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('treatments');
              }}
              className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
            >
              Medical Dermatology
            </a>
            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('treatments');
              }}
              className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
            >
              Cosmetology &amp; Medi-Facials
            </a>
            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('treatments');
              }}
              className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
            >
              Advanced Aesthetics &amp; Laser
            </a>
            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('treatments');
              }}
              className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
            >
              Hair Restoration (PRP)
            </a>
          </div>

          <div className="md:col-span-2 flex flex-col items-start md:items-end justify-between gap-4">
            <button
              id="back-to-top"
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-warm-ivory/30 text-warm-ivory hover:bg-warm-ivory hover:text-deep-charcoal transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="font-label text-label-sm uppercase">Top</span>
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="flex flex-col items-start md:items-end gap-1">
              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-mono-sm text-champagne-beige/85 hover:text-pure-white transition-colors tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
              >
                {CLINIC_INFO.instagramHandle}
              </a>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="font-body text-body-md text-champagne-beige/85 hover:text-pure-white transition-colors"
              >
                {CLINIC_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-champagne-beige/75">
          <p className="font-body text-body-md">
            Designed &amp; Developed by Jay Rahane.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('Privacy Policy')}
              className="font-body text-body-md hover:text-pure-white underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('Terms and Conditions')}
              className="font-body text-body-md hover:text-pure-white underline underline-offset-4 cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
