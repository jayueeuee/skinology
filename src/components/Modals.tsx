import { useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  LEGAL_CONTENT,
  type AppRoute,
  type BookingRequest,
  type EquipmentItem,
  type TreatmentItem,
} from '../data/clinicData';
import { ImageWithFallback } from './ImageWithFallback';

function useDialogSync(
  ref: React.RefObject<HTMLDialogElement | null>,
  isOpen: boolean,
  onClose: () => void,
) {
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [ref, isOpen]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    const handleBackdropClick = (e: MouseEvent) => {
      if (e.target === dialog) {
        onClose();
      }
    };
    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('click', handleBackdropClick);
    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, [ref, onClose]);
}

export function MobileDrawer({
  isOpen,
  activeRoute,
  onClose,
  onNavigate,
  onOpenAdmin,
}: {
  isOpen: boolean;
  activeRoute: AppRoute;
  onClose: () => void;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenAdmin: () => void;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  useDialogSync(ref, isOpen, onClose);

  return (
    <dialog
      ref={ref}
      id="mobile-drawer"
      aria-labelledby="mobile-drawer-title"
      className="m-0 ml-auto h-full max-h-none max-w-xs w-full bg-warm-ivory text-deep-charcoal p-6 border-l border-outline-variant backdrop:bg-deep-charcoal/50"
    >
      <header className="flex items-center justify-between pb-5 border-b border-outline-variant/50">
        <h2
          id="mobile-drawer-title"
          className="font-display text-title-lg text-deep-charcoal"
        >
          SKINOLOGY
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="w-9 h-9 rounded-full border border-outline-variant inline-flex items-center justify-center text-deep-charcoal cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>
      <nav className="flex flex-col gap-5 py-6">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            onNavigate('home', 'about');
          }}
          className={`font-body text-body-lg ${
            activeRoute === 'home' ? 'text-primary' : 'text-deep-charcoal'
          }`}
        >
          About Skinology
        </a>
        <a
          href="#treatments"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            onNavigate('treatments');
          }}
          className={`font-body text-body-lg ${
            activeRoute === 'treatments' ? 'text-primary' : 'text-deep-charcoal'
          }`}
        >
          Treatments
        </a>
        <a
          href="#womens-gallery"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            onNavigate('home', 'womens-gallery');
          }}
          className="font-body text-body-lg text-deep-charcoal"
        >
          Women&apos;s Gallery
        </a>
        <a
          href="#equipment"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            onNavigate('equipment');
          }}
          className={`font-body text-body-lg ${
            activeRoute === 'equipment' ? 'text-primary' : 'text-deep-charcoal'
          }`}
        >
          Equipment
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            onNavigate('home', 'contact');
          }}
          className="font-body text-body-lg text-deep-charcoal"
        >
          Contact
        </a>
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenAdmin();
          }}
          className="text-left font-body text-body-lg text-primary cursor-pointer"
        >
          Clinic Admin Queue
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            onNavigate('booking');
          }}
          className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg uppercase cursor-pointer"
        >
          Book Appointment
        </button>
      </nav>
    </dialog>
  );
}

export function TreatmentDetailModal({
  treatment,
  onClose,
  onBookTreatment,
}: {
  treatment: TreatmentItem | null;
  onClose: () => void;
  onBookTreatment: (treatmentName: string) => void;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  useDialogSync(ref, Boolean(treatment), onClose);

  return (
    <dialog
      ref={ref}
      id="treatment-modal"
      aria-labelledby="tm-title"
      className="m-auto rounded-xl bg-surface-container-lowest text-deep-charcoal p-6 max-w-lg w-[calc(100%-2rem)] border border-outline-variant shadow-2xl backdrop:bg-deep-charcoal/60"
    >
      <header className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant/40">
        <div>
          <span className="font-label text-label-sm uppercase text-primary">
            SKINOLOGY Protocol
          </span>
          <h2
            id="tm-title"
            className="font-headline text-title-lg text-deep-charcoal mt-1"
          >
            {treatment?.name || 'Treatment Details'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="w-9 h-9 rounded-full border border-outline-variant inline-flex items-center justify-center text-deep-charcoal hover:bg-champagne-beige cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>
      <div className="py-5 flex flex-col gap-4">
        {treatment?.subtitle && (
          <p className="font-label text-label-sm uppercase text-primary">
            {treatment.subtitle}
          </p>
        )}
        <p id="tm-desc" className="font-body text-body-md text-on-surface-variant">
          {treatment?.modalDescription}
        </p>
        {treatment && treatment.highlights.length > 0 && (
          <div className="flex flex-col gap-1.5 border-t border-outline-variant/40 pt-3">
            <span className="font-label text-label-sm uppercase text-deep-charcoal">
              Included Focus Areas
            </span>
            <p className="font-body text-body-md text-on-surface-variant">
              {treatment.highlights.join(' · ')}
            </p>
          </div>
        )}
        <p className="font-body text-body-md text-deep-charcoal bg-champagne-beige/50 p-4 rounded-lg">
          Note: Individual treatment suitability, session count, and
          availability are confirmed by our doctor during your in-clinic
          consultation.
        </p>
      </div>
      <footer className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant/40">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-full border border-outline-variant text-deep-charcoal font-label text-label-sm uppercase hover:bg-champagne-beige/50 cursor-pointer whitespace-nowrap"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            if (treatment) {
              const name = treatment.name;
              onClose();
              onBookTreatment(name);
            }
          }}
          className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-sm uppercase hover:opacity-90 cursor-pointer whitespace-nowrap"
        >
          Book This Treatment
        </button>
      </footer>
    </dialog>
  );
}

export function GalleryLightboxModal({
  index,
  onClose,
  onStep,
}: {
  index: number | null;
  onClose: () => void;
  onStep: (dir: number) => void;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  useDialogSync(ref, index !== null, onClose);

  useEffect(() => {
    if (index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onStep(-1);
      if (e.key === 'ArrowRight') onStep(1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [index, onStep]);

  const item = index !== null ? GALLERY_ITEMS[index] : null;

  return (
    <dialog
      ref={ref}
      id="lightbox-modal"
      aria-label="Gallery Lightbox"
      className="m-auto rounded-xl bg-deep-charcoal text-warm-ivory p-4 md:p-6 max-w-3xl w-[calc(100%-2rem)] border border-warm-ivory/20 shadow-2xl backdrop:bg-deep-charcoal/85"
    >
      <div className="flex items-center justify-between pb-3">
        <span id="lb-caption" className="font-headline text-title-md text-pure-white">
          {item?.caption}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="w-9 h-9 rounded-full border border-warm-ivory/30 inline-flex items-center justify-center text-pure-white hover:bg-warm-ivory/10 cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <div className="rounded-lg overflow-hidden bg-deep-charcoal flex items-center justify-center max-h-[70vh]">
        {item && (
          <ImageWithFallback
            src={item.src}
            alt={item.caption}
            className="max-h-[68vh] w-auto object-contain"
          />
        )}
      </div>
      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={() => onStep(-1)}
          className="px-4 py-2 rounded-full border border-warm-ivory/30 text-warm-ivory font-label text-label-sm uppercase hover:bg-warm-ivory/10 cursor-pointer"
        >
          Previous
        </button>
        <span className="font-mono text-mono-sm text-champagne-beige/75 tabular-nums">
          {index !== null ? `${index + 1} / ${GALLERY_ITEMS.length}` : ''}
        </span>
        <button
          type="button"
          onClick={() => onStep(1)}
          className="px-4 py-2 rounded-full border border-warm-ivory/30 text-warm-ivory font-label text-label-sm uppercase hover:bg-warm-ivory/10 cursor-pointer"
        >
          Next
        </button>
      </div>
    </dialog>
  );
}

export function EquipmentLightboxModal({
  item,
  onClose,
}: {
  item: EquipmentItem | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  useDialogSync(ref, Boolean(item), onClose);

  return (
    <dialog
      ref={ref}
      id="eq-modal"
      aria-labelledby="eq-title"
      className="m-auto rounded-xl bg-deep-charcoal text-warm-ivory p-5 md:p-6 max-w-3xl w-[calc(100%-2rem)] border border-warm-ivory/20 shadow-2xl backdrop:bg-deep-charcoal/85"
    >
      <div className="flex items-center justify-between pb-3 gap-4">
        <h2 id="eq-title" className="font-headline text-title-md text-pure-white">
          {item?.title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close equipment preview"
          className="w-9 h-9 rounded-full border border-warm-ivory/30 inline-flex items-center justify-center text-pure-white hover:bg-warm-ivory/10 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <div className="rounded-lg overflow-hidden bg-deep-charcoal flex items-center justify-center max-h-[68vh]">
        {item && (
          <ImageWithFallback
            src={item.src}
            alt={item.title}
            className="max-h-[64vh] w-auto object-contain"
          />
        )}
      </div>
      <p id="eq-desc" className="font-body text-body-md text-champagne-beige/85 pt-4">
        {item?.description}
      </p>
    </dialog>
  );
}

export function AdminQueueModal({
  isOpen,
  bookings,
  onClose,
  onConfirmBooking,
  onRemoveBooking,
}: {
  isOpen: boolean;
  bookings: BookingRequest[];
  onClose: () => void;
  onConfirmBooking: (id: number) => void;
  onRemoveBooking: (id: number) => void;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  useDialogSync(ref, isOpen, onClose);

  return (
    <dialog
      ref={ref}
      id="admin-modal"
      aria-labelledby="admin-modal-title"
      className="m-auto rounded-xl bg-surface-container-lowest text-deep-charcoal p-6 max-w-2xl w-[calc(100%-2rem)] border border-outline-variant shadow-2xl backdrop:bg-deep-charcoal/60"
    >
      <header className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant/40">
        <div>
          <span className="font-label text-label-sm uppercase text-primary">
            Clinic Administrator
          </span>
          <h2
            id="admin-modal-title"
            className="font-headline text-title-lg text-deep-charcoal mt-1"
          >
            Appointment Requests Queue
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close admin queue"
          className="w-9 h-9 rounded-full border border-outline-variant inline-flex items-center justify-center text-deep-charcoal hover:bg-champagne-beige cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>
      <div
        id="admin-list"
        className="py-5 flex flex-col gap-3 max-h-[55vh] overflow-y-auto"
      >
        {bookings.length === 0 ? (
          <p className="font-body text-body-md text-on-surface-variant">
            No appointment requests submitted in this session yet.
          </p>
        ) : (
          bookings.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-lg bg-warm-ivory border border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-headline text-title-md text-deep-charcoal">
                  {item.name} ·{' '}
                  <span className="text-primary">{item.treatment}</span>
                </p>
                <p className="font-body text-body-md text-on-surface-variant">
                  <span className="tabular-nums">{item.date}</span> at{' '}
                  <span className="tabular-nums">{item.time}</span> ·{' '}
                  {item.phone} · {item.email}
                </p>
                {item.message && (
                  <p className="font-body text-body-md text-on-surface-variant/85 mt-1 italic">
                    &ldquo;{item.message}&rdquo;
                  </p>
                )}
                <p
                  className={`font-label text-label-sm uppercase mt-1 ${
                    item.status === 'Confirmed by Clinic'
                      ? 'text-success'
                      : 'text-primary'
                  }`}
                >
                  Status: {item.status} · Ref {item.ref}
                </p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                {item.status !== 'Confirmed by Clinic' && (
                  <button
                    type="button"
                    onClick={() => onConfirmBooking(item.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-success text-on-success font-label text-label-sm uppercase hover:opacity-90 cursor-pointer whitespace-nowrap"
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Confirm</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onRemoveBooking(item.id)}
                  className="px-3 py-1.5 rounded-full border border-outline-variant text-deep-charcoal font-label text-label-sm uppercase hover:bg-error-container cursor-pointer whitespace-nowrap"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <footer className="flex items-center justify-between pt-4 border-t border-outline-variant/40">
        <span className="font-body text-body-md text-on-surface-variant">
          Stored locally in this browser session.
        </span>
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-full bg-deep-charcoal text-warm-ivory font-label text-label-sm uppercase cursor-pointer"
        >
          Done
        </button>
      </footer>
    </dialog>
  );
}

export function LegalModal({
  title,
  onClose,
}: {
  title: 'Privacy Policy' | 'Terms and Conditions' | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  useDialogSync(ref, Boolean(title), onClose);

  const policy = title ? LEGAL_CONTENT[title] : null;

  return (
    <dialog
      ref={ref}
      id="legal-modal"
      aria-labelledby="legal-title"
      className="m-auto rounded-xl bg-surface-container-lowest text-deep-charcoal p-6 md:p-7 max-w-2xl w-[calc(100%-2rem)] border border-outline-variant shadow-2xl backdrop:bg-deep-charcoal/60"
    >
      <header className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant/40">
        <div>
          <span className="font-label text-label-sm uppercase text-primary">
            SKINOLOGY Clinical Policy {policy ? `· ${policy.lastUpdated}` : ''}
          </span>
          <h2
            id="legal-title"
            className="font-headline text-title-lg text-deep-charcoal mt-1"
          >
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close legal dialog"
          className="w-9 h-9 rounded-full border border-outline-variant inline-flex items-center justify-center text-deep-charcoal hover:bg-champagne-beige cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>

      <div
        id="legal-body"
        className="py-5 flex flex-col gap-5 max-h-[62vh] overflow-y-auto pr-1"
      >
        {policy && (
          <>
            <p className="font-body text-body-md text-deep-charcoal leading-relaxed">
              {policy.intro}
            </p>
            <div className="flex flex-col gap-4">
              {policy.sections.map((sec) => (
                <section
                  key={sec.heading}
                  className="pt-3 border-t border-outline-variant/35 flex flex-col gap-1.5"
                >
                  <h3 className="font-headline text-title-md text-deep-charcoal">
                    {sec.heading}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>
          </>
        )}
      </div>

      <footer className="flex items-center justify-end pt-4 border-t border-outline-variant/40">
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-2.5 rounded-full bg-deep-charcoal text-warm-ivory font-label text-label-sm uppercase hover:opacity-90 cursor-pointer"
        >
          Close
        </button>
      </footer>
    </dialog>
  );
}
