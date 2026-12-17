import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Cpu,
  Globe,
  HeartHandshake,
  Instagram,
  Mail,
  MapPin,
  Maximize2,
  MessageCircle,
  MessageSquareQuote,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
} from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  CLINIC_INFO,
  DOCTOR_PROFILE,
  EQUIPMENT_ITEMS,
  GALLERY_ITEMS,
  IMAGES,
  REVIEW_SLOTS,
  TREATMENTS,
  WHY_CHOOSE_ITEMS,
  type AppRoute,
  type EquipmentItem,
  type TreatmentCategory,
  type TreatmentItem,
} from '../data/clinicData';
import { BrandIcon } from '../components/BrandIcon';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { TiltCard } from '../components/TiltCard';
import { BookingForm } from '../components/BookingForm';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  selectedTreatment: string;
  onSelectTreatmentForBooking: (treatmentName: string) => void;
  onOpenTreatmentModal: (treatment: TreatmentItem) => void;
  onOpenGalleryLightbox: (index: number) => void;
  onOpenEquipmentModal: (item: EquipmentItem) => void;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const whyIcons = {
  'user-check': UserCheck,
  'shield-check': ShieldCheck,
  sun: Sun,
  cpu: Cpu,
  'heart-handshake': HeartHandshake,
};

export function HomePage({
  selectedTreatment,
  onSelectTreatmentForBooking,
  onOpenTreatmentModal,
  onOpenGalleryLightbox,
  onOpenEquipmentModal,
  onNavigate,
}: HomePageProps) {
  const [filter, setFilter] = useState<TreatmentCategory>('all');
  const pageRef = useRef<HTMLDivElement | null>(null);
  const leftCardRef = useRef<HTMLDivElement | null>(null);
  const rightCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    if (prefersReduced || isMobile || !pageRef.current) return;

    const ctx = gsap.context(() => {
      if (leftCardRef.current) {
        gsap.fromTo(
          leftCardRef.current,
          { rotate: -6, y: 40, scale: 0.94 },
          {
            rotate: 0,
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top 85%',
              end: 'center 55%',
              scrub: true,
            },
          },
        );
      }
      if (rightCardRef.current) {
        gsap.fromTo(
          rightCardRef.current,
          { rotate: 6, y: 60, scale: 0.94 },
          {
            rotate: 0,
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top 85%',
              end: 'center 55%',
              scrub: true,
            },
          },
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const visibleTreatments =
    filter === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === filter);

  const featuredEquipment = EQUIPMENT_ITEMS[0];
  const supportingEquipment = EQUIPMENT_ITEMS.slice(1);
  const generalWhatsAppUrl = buildWhatsAppBookingUrl();

  const getTreatmentColSpan = (index: number, total: number) => {
    if (total === 5) {
      return index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
    }
    if (total === 2) return 'lg:col-span-3';
    if (total === 1) return 'lg:col-span-3';
    return 'lg:col-span-2';
  };

  return (
    <div ref={pageRef}>
      {/* SECTION 1: FULL-SCREEN IMMERSIVE HERO */}
      <section
        id="hero"
        className="relative min-h-[88svh] md:min-h-screen flex flex-col justify-end pt-24 md:pt-28 pb-10 md:pb-20 px-4 sm:px-5 md:px-10 overflow-hidden bg-deep-charcoal"
      >
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={IMAGES.heroBg}
            alt="Serene woman receiving a professional facial skincare treatment at SKINOLOGY"
            loading="eager"
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div className="hero-scrim absolute inset-0" />
        </div>

        {/* Floating Editorial Skincare Cards (Desktop & Tablet) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-28 right-10 lg:right-16 z-10 w-44 lg:w-52 rounded-lg overflow-hidden shadow-2xl border border-pure-white/20 animate-float-a"
        >
          <div className="w-full h-56 lg:h-64 overflow-hidden">
            <ImageWithFallback
              src={IMAGES.serumEditorial}
              alt=""
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-warm-ivory/95 px-3.5 py-2.5">
            <p className="font-label text-label-sm uppercase text-primary">
              Clinical Rituals
            </p>
            <p className="font-headline text-body-md text-deep-charcoal">
              Restorative Care
            </p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hidden lg:block absolute bottom-32 right-64 z-10 w-40 rounded-lg overflow-hidden shadow-2xl border border-pure-white/20 animate-float-b"
        >
          <div className="w-full h-48 overflow-hidden">
            <ImageWithFallback
              src={IMAGES.facialCleansing}
              alt=""
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="inline-flex items-center gap-3 self-start px-4 py-1.5 rounded-full bg-deep-charcoal/80 border border-warm-ivory/30 backdrop-blur-md">
              <BrandIcon size="sm" alt="SKINOLOGY icon" className="border-warm-ivory/40" />
              <span className="font-label text-label-sm uppercase text-warm-ivory">
                {CLINIC_INFO.subtitle}
              </span>
            </div>

            <h1 className="hero-reveal font-display text-display-xl-mobile md:text-display-xl text-pure-white tracking-tight text-balance">
              SKINOLOGY
            </h1>

            <p className="hero-reveal font-headline text-headline-md text-warm-ivory italic">
              Your Skin. Your Confidence. Our Care.
            </p>

            <p className="hero-reveal font-body text-body-lg text-warm-ivory max-w-xl text-pretty">
              Discover a more confident version of yourself through medical
              dermatology, cosmetology, laser, and hair restoration treatments
              in a calm and welcoming clinical sanctuary.
            </p>

            <div className="hero-reveal flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#treatments"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('treatments');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-warm-ivory/70 bg-deep-charcoal/60 text-pure-white uppercase transition-colors duration-state-change hover:bg-warm-ivory hover:text-deep-charcoal whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase">
                  Explore Services
                </span>
              </a>

              <a
                href="#booking"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('booking');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary uppercase transition-transform duration-state-change hover:scale-[1.02] shadow-lg whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase">
                  Book an Appointment
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end items-end">
            <a
              href="#about"
              className="inline-flex items-center gap-3 text-warm-ivory/85 hover:text-pure-white transition-colors"
            >
              <span
                className="w-6 h-10 rounded-full border border-warm-ivory/50 flex items-start justify-center p-1.5"
                aria-hidden="true"
              >
                <span className="w-1 h-2 rounded-full bg-elegant-gold animate-scroll-dot" />
              </span>
              <span className="font-label text-label-sm uppercase">
                Scroll to Discover
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT SKINOLOGY + MEET OUR DOCTOR */}
      <section id="about" className="relative -mt-6 md:-mt-12 z-30 px-2 md:px-6">
        <div
          id="rising-about-panel"
          className="bg-warm-ivory rounded-xl shadow-2xl border border-outline-variant/40 max-w-7xl mx-auto px-4 sm:px-6 md:px-14 py-10 md:py-24 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="font-label text-label-lg uppercase text-primary">
                About Skinology
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
                THE ART OF SKINCARE
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                SKINOLOGY Advanced Aesthetics &amp; Cosmetology Centre in Loni
                is built around attentive, doctor-guided clinical care. Every
                visit begins with listening closely to your skin and hair goals
                so you feel informed, comfortable, and confident.
              </p>

              {/* Subtle Clinic Details (Reopening + Ladies-Only + Hygiene) */}
              <div className="bg-surface-container-low rounded-lg p-5 border border-outline-variant/50 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-primary">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span className="font-label text-label-sm uppercase">
                    Clinic Details
                  </span>
                </div>
                <p className="font-body text-body-md text-deep-charcoal">
                  {CLINIC_INFO.clienteleNote} · Reopening{' '}
                  <span className="font-medium">
                    {CLINIC_INFO.reopeningDate}
                  </span>
                </p>
                <p className="font-body text-body-md text-on-surface-variant">
                  {CLINIC_INFO.safetyNote}
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('booking')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 font-label text-label-lg uppercase text-primary border-b border-primary pb-1 hover:opacity-80 transition-opacity"
                >
                  <span>Schedule a Personal Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-6 items-center">
              <div
                ref={leftCardRef}
                id="scroll-card-left"
                className="rounded-lg overflow-hidden shadow-xl border border-outline-variant/40 bg-surface-container-lowest"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <ImageWithFallback
                    src={IMAGES.consultationLounge}
                    alt="Warm luxury interior of the SKINOLOGY consultation lounge"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="font-label text-label-sm uppercase text-primary">
                    01 · Sanctuary
                  </span>
                  <p className="font-body text-body-md text-deep-charcoal mt-1">
                    Calm, private consultation suites
                  </p>
                </div>
              </div>

              <div
                ref={rightCardRef}
                id="scroll-card-right"
                className="rounded-lg overflow-hidden shadow-xl border border-outline-variant/40 bg-surface-container-lowest sm:mt-12"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <ImageWithFallback
                    src={IMAGES.treatmentSuite}
                    alt="SKINOLOGY treatment room with plush bed and modern aesthetic equipment"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="font-label text-label-sm uppercase text-primary">
                    02 · Precision
                  </span>
                  <p className="font-body text-body-md text-deep-charcoal mt-1">
                    Thoughtful clinical environments
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* MEET OUR DOCTOR EDITORIAL PROFILE */}
          <div
            id="doctor"
            className="mt-16 pt-14 border-t border-outline-variant/50 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden shadow-lg border border-outline-variant/50 bg-surface-container-lowest">
                <div className="aspect-[4/5] w-full overflow-hidden bg-champagne-beige">
                  <ImageWithFallback
                    src={DOCTOR_PROFILE.photo}
                    alt={DOCTOR_PROFILE.photoAlt}
                    fallbackLabel={DOCTOR_PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-lg uppercase text-primary">
                  Clinic Specialist
                </span>
                <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-deep-charcoal text-balance">
                  {DOCTOR_PROFILE.name}
                </h3>
                <p className="font-headline text-title-md text-primary">
                  {DOCTOR_PROFILE.role}
                </p>
                <p className="font-mono text-mono-sm text-on-surface-variant">
                  {DOCTOR_PROFILE.qualifications}
                </p>
              </div>

              <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-2xl">
                {DOCTOR_PROFILE.bio}
              </p>

              <div className="pt-2 border-t border-outline-variant/40 flex flex-col gap-1.5">
                <span className="font-label text-label-sm uppercase text-deep-charcoal">
                  Clinical Focus
                </span>
                <p className="font-body text-body-md text-on-surface-variant">
                  {DOCTOR_PROFILE.specialties.join(' · ')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('booking')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-full bg-primary text-on-primary font-label text-label-sm uppercase hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <span>Book Consultation with Doctor</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 rounded-full border border-outline-variant text-deep-charcoal hover:bg-champagne-beige font-label text-label-sm uppercase transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>WhatsApp Clinic Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TREATMENTS AND SERVICES (5 OFFICIAL POSTER SERVICES) */}
      <section
        id="treatments"
        className="py-12 md:py-28 px-4 sm:px-5 md:px-10 max-w-7xl mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-lg uppercase text-primary">
              Our Services
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-deep-charcoal">
              Signature Treatments &amp; Care
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Get ready to rejuvenate with our five specialized dermatology,
              cosmetology, laser, and hair restoration disciplines. Personalized
              suitability is confirmed during your consultation.
            </p>
          </div>

          <div
            id="treatment-filters"
            className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1 sm:pb-0 -mx-1 px-1"
            role="tablist"
            aria-label="Service Categories"
          >
            {(
              [
                { key: 'all', label: 'All (5)' },
                { key: 'dermatology', label: 'Dermatology' },
                { key: 'cosmetology', label: 'Cosmetology' },
                { key: 'aesthetics-laser', label: 'Aesthetics & Laser' },
                { key: 'hair', label: 'Hair Care' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 rounded-full font-label text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.key
                    ? 'bg-deep-charcoal text-warm-ivory'
                    : 'bg-champagne-beige text-deep-charcoal hover:bg-soft-nude'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id="treatments-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch perspective-1000"
        >
          {visibleTreatments.map((item, idx) => (
            <TiltCard
              key={item.id}
              className={`${getTreatmentColSpan(idx, visibleTreatments.length)} group bg-surface-container-lowest rounded-lg border border-outline-variant/50 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-transform duration-card-hover`}
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-champagne-beige">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <span className="font-label text-label-sm uppercase text-primary">
                    {item.subtitle}
                  </span>
                  <h3 className="font-headline text-title-lg text-deep-charcoal">
                    {item.name}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </div>
              <footer className="px-6 pb-5 pt-3 border-t border-outline-variant/30 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenTreatmentModal(item)}
                  className="font-label text-label-sm uppercase text-primary underline underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap"
                >
                  Discover More
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTreatmentForBooking(item.name);
                    document
                      .getElementById('booking')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm uppercase hover:opacity-90 cursor-pointer whitespace-nowrap"
                >
                  Book
                </button>
              </footer>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* SECTION 4: WOMEN'S TREATMENT GALLERY */}
      <section
        id="womens-gallery"
        className="py-12 md:py-28 bg-champagne-beige/60 px-4 sm:px-5 md:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-12">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="font-label text-label-lg uppercase text-primary">
                Women&apos;s Care
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-deep-charcoal">
                Women&apos;s Treatment Gallery
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Moments of calm, professional skincare rituals, and serene clinic
                experiences. Select any photograph to preview in full detail.
              </p>
            </div>
            <span className="font-mono text-mono-sm text-on-surface-variant">
              Tap any image to open lightbox
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">
            <button
              type="button"
              onClick={() => onOpenGalleryLightbox(0)}
              className="lg:col-span-5 group relative rounded-lg overflow-hidden bg-surface-container-lowest shadow-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/10] sm:aspect-[4/5] w-full overflow-hidden flex-1">
                <ImageWithFallback
                  src={GALLERY_ITEMS[0].src}
                  alt={GALLERY_ITEMS[0].alt}
                  className="w-full h-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex items-center justify-between w-full">
                <span className="font-body text-body-md text-deep-charcoal">
                  {GALLERY_ITEMS[0].caption}
                </span>
                <Maximize2
                  className="w-4 h-4 text-primary shrink-0"
                  aria-hidden="true"
                />
              </div>
            </button>

            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-5">
              {GALLERY_ITEMS.slice(1).map((item, idx) => (
                <button
                  key={item.caption}
                  type="button"
                  onClick={() => onOpenGalleryLightbox(idx + 1)}
                  className="group relative rounded-lg overflow-hidden bg-surface-container-lowest shadow-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ImageWithFallback
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between w-full">
                    <span className="font-body text-body-md text-deep-charcoal">
                      {item.caption}
                    </span>
                    <Maximize2
                      className="w-4 h-4 text-primary shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: ADVANCED SKINOLOGY MACHINES GALLERY */}
      <section
        id="machines"
        className="py-12 md:py-28 px-4 sm:px-5 md:px-10 max-w-7xl mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-lg uppercase text-primary">
              Clinic Infrastructure
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-deep-charcoal">
              Advanced Skinology Equipment
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Authentic clinic photography showcasing our treatment suites and
              modern aesthetic equipment. Equipment names below can be updated
              with model-specific details anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('equipment')}
            className="self-start md:self-auto inline-flex items-center gap-2 font-label text-label-sm uppercase text-primary border-b border-primary pb-0.5 hover:opacity-80 cursor-pointer whitespace-nowrap"
          >
            <span>Open Equipment Gallery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch perspective-1000">
          <TiltCard className="lg:col-span-7 group bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/50 shadow-md flex flex-col justify-between">
            <button
              type="button"
              onClick={() => onOpenEquipmentModal(featuredEquipment)}
              className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
            >
              <div className="aspect-[16/11] overflow-hidden bg-champagne-beige">
                <ImageWithFallback
                  src={featuredEquipment.src}
                  alt={featuredEquipment.alt}
                  className="w-full h-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                />
              </div>
            </button>
            <div className="p-6 md:p-8 flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-primary">
                {featuredEquipment.badge}
              </span>
              <h3 className="font-headline text-title-lg text-deep-charcoal">
                {featuredEquipment.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {featuredEquipment.description}
              </p>
            </div>
          </TiltCard>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {supportingEquipment.map((eq) => (
              <TiltCard
                key={eq.id}
                className="group bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/50 shadow-md flex-1 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onOpenEquipmentModal(eq)}
                  className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-champagne-beige">
                    <ImageWithFallback
                      src={eq.src}
                      alt={eq.alt}
                      className="w-full h-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                    />
                  </div>
                </button>
                <div className="p-5 flex flex-col gap-1.5">
                  <h3 className="font-headline text-title-lg text-deep-charcoal">
                    {eq.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {eq.description}
                  </p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE SKINOLOGY */}
      <section
        id="why-us"
        className="py-12 md:py-24 bg-deep-charcoal text-warm-ivory px-4 sm:px-5 md:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-3 max-w-2xl mb-8 md:mb-12">
            <span className="font-label text-label-lg uppercase text-elegant-gold">
              Our Promise
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white">
              Why Choose SKINOLOGY
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const IconComp = whyIcons[item.icon];
              return (
                <div
                  key={item.title}
                  className="why-card bg-warm-ivory/5 border border-warm-ivory/15 rounded-lg p-5 md:p-6 flex flex-col gap-3 md:gap-4 hover:border-elegant-gold/60 transition-colors"
                >
                  <IconComp
                    className="w-6 h-6 text-elegant-gold"
                    aria-hidden="true"
                  />
                  <h3 className="font-headline text-title-md text-pure-white">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-champagne-beige/85">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: APPOINTMENT BOOKING */}
      <section
        id="booking"
        className="py-12 md:py-28 px-4 sm:px-5 md:px-10 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-label text-label-lg uppercase text-primary">
              Reservations
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-deep-charcoal">
              Book an Appointment
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Request your preferred date and service below, or message our
              WhatsApp desk directly. Our clinic team confirms every slot
              personally.
            </p>

            <div className="bg-champagne-beige/60 rounded-lg p-6 border border-outline-variant/50 flex flex-col gap-3.5">
              <div className="flex items-start gap-3">
                <MessageCircle
                  className="w-5 h-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md text-deep-charcoal">
                  WhatsApp Booking:{' '}
                  <a
                    href={generalWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-mono-sm text-primary underline underline-offset-4 tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Instagram
                  className="w-5 h-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md text-deep-charcoal">
                  Instagram:{' '}
                  <a
                    href={CLINIC_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-4"
                  >
                    {CLINIC_INFO.instagramHandle}
                  </a>
                </span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md text-deep-charcoal">
                  {CLINIC_INFO.locationFull}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Mail
                  className="w-5 h-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md text-deep-charcoal">
                  Email:{' '}
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="text-primary underline underline-offset-4"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-5 sm:p-6 md:p-10 border border-outline-variant/50 shadow-lg">
            <BookingForm
              initialTreatment={selectedTreatment}
              showInlineStatus
            />
          </div>
        </div>
      </section>

      {/* SECTION 8: TESTIMONIALS & GOOGLE REVIEWS */}
      <section
        id="reviews"
        className="py-12 md:py-24 bg-champagne-beige/50 px-4 sm:px-5 md:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-label-lg uppercase text-primary">
                Client Experiences
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-deep-charcoal">
                Testimonials &amp; Google Reviews
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Verified client reviews and Google ratings will appear here once
                connected to the clinic&apos;s Google Business Profile in Loni.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-deep-charcoal text-deep-charcoal font-label text-label-sm uppercase hover:bg-champagne-beige transition-colors whitespace-nowrap"
              >
                Google Reviews
              </a>
              <a
                href={CLINIC_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-sm uppercase hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Write a Google Review
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEW_SLOTS.map((review) => (
              <article
                key={review.slot}
                className="bg-surface-container-lowest rounded-lg p-6 border border-outline-variant/50 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="flex items-center gap-2 text-primary">
                  <MessageSquareQuote className="w-5 h-5" aria-hidden="true" />
                  <span className="font-label text-label-sm uppercase">
                    {review.slot}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  {review.quote}
                </p>
                <p className="font-label text-label-sm text-deep-charcoal">
                  {review.author}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CONTACT & GOOGLE MAP LOCATION (LONI, MAHARASHTRA) */}
      <section
        id="contact"
        className="py-12 md:py-28 px-4 sm:px-5 md:px-10 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 md:gap-8 bg-surface-container-lowest rounded-xl p-5 sm:p-6 md:p-8 border border-outline-variant/50 shadow-md">
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-lg uppercase text-primary">
                Visit Us
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-deep-charcoal">
                Contact SKINOLOGY
              </h2>

              <div className="flex flex-col gap-4 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-label-sm uppercase text-on-surface-variant">
                      Clinic Location
                    </p>
                    <a
                      href={CLINIC_INFO.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-body-md text-deep-charcoal underline underline-offset-4 hover:text-primary"
                    >
                      {CLINIC_INFO.locationFull}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-label-sm uppercase text-on-surface-variant">
                      WhatsApp &amp; Phone
                    </p>
                    <a
                      href={generalWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-mono-sm text-deep-charcoal underline underline-offset-4 hover:text-primary tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-label-sm uppercase text-on-surface-variant">
                      Instagram
                    </p>
                    <a
                      href={CLINIC_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-body-md text-deep-charcoal underline underline-offset-4 hover:text-primary"
                    >
                      {CLINIC_INFO.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-label-sm uppercase text-on-surface-variant">
                      Email
                    </p>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="font-body text-body-md text-deep-charcoal underline underline-offset-4 hover:text-primary break-words"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-label-sm uppercase text-on-surface-variant">
                      Hours &amp; Clinic Note
                    </p>
                    <p className="font-body text-body-md text-deep-charcoal">
                      {CLINIC_INFO.hours}
                    </p>
                    <p className="font-body text-body-md text-on-surface-variant mt-0.5">
                      {CLINIC_INFO.clienteleNote} · Reopening{' '}
                      {CLINIC_INFO.reopeningDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-4 border-t border-outline-variant/40">
              <div className="flex items-center gap-3">
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp SKINOLOGY"
                  className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-deep-charcoal hover:bg-champagne-beige transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @_skinologyaesthetics"
                  className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-deep-charcoal hover:bg-champagne-beige transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={CLINIC_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps Location"
                  className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-deep-charcoal hover:bg-champagne-beige transition-colors"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg uppercase hover:opacity-90 cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-outline-variant/50 shadow-md bg-champagne-beige flex flex-col justify-between min-h-[400px]">
            <iframe
              title="SKINOLOGY Clinic Location Map — B.G. Vikhe Patil Plaza"
              src={CLINIC_INFO.mapsEmbedUrl}
              loading="lazy"
              className="w-full flex-1 min-h-[320px] border-0"
            />
            <div className="bg-surface-container-lowest px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant/40">
              <div className="flex items-center gap-3">
                <BrandIcon size="lg" alt="SKINOLOGY icon" />
                <div>
                  <p className="font-headline text-title-md text-deep-charcoal">
                    SKINOLOGY — Advanced Aesthetics &amp; Cosmetology Centre
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {CLINIC_INFO.locationFull}
                  </p>
                </div>
              </div>
              <a
                href={CLINIC_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep-charcoal text-warm-ivory font-label text-label-sm uppercase hover:opacity-90 whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <Navigation className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
