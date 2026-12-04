import { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  CLINIC_INFO,
  IMAGES,
  type BookingRequest,
} from '../data/clinicData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BookingForm } from '../components/BookingForm';

interface BookingPageProps {
  initialTreatment: string;
  onSubmitBooking: (req: BookingRequest) => void;
  onOpenAdmin: () => void;
}

export function BookingPage({
  initialTreatment,
  onSubmitBooking,
  onOpenAdmin,
}: BookingPageProps) {
  const [confirmedRequest, setConfirmedRequest] =
    useState<BookingRequest | null>(null);

  const handleBookingSuccess = (req: BookingRequest) => {
    onSubmitBooking(req);
    setConfirmedRequest(req);
  };

  const isConfirmed = Boolean(confirmedRequest);
  const confirmedWhatsAppUrl = confirmedRequest
    ? buildWhatsAppBookingUrl({
        name: confirmedRequest.name,
        treatment: confirmedRequest.treatment,
        date: confirmedRequest.date,
        time: confirmedRequest.time,
        message: confirmedRequest.message,
      })
    : buildWhatsAppBookingUrl({ treatment: initialTreatment });

  return (
    <main
      id="booking-section"
      className="pt-32 pb-24 px-5 md:px-10 max-w-7xl mx-auto w-full relative z-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Editorial Context */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span
              id="step-pill-1"
              className={`px-3.5 py-1 rounded-full font-mono text-mono-sm transition-colors ${
                !isConfirmed
                  ? 'bg-deep-charcoal text-warm-ivory'
                  : 'bg-champagne-beige text-on-surface-variant'
              }`}
            >
              01 · Request
            </span>
            <span
              id="step-pill-2"
              className={`px-3.5 py-1 rounded-full font-mono text-mono-sm transition-colors ${
                isConfirmed
                  ? 'bg-deep-charcoal text-warm-ivory'
                  : 'bg-champagne-beige text-on-surface-variant'
              }`}
            >
              02 · Confirmation
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
            Book an Appointment
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Select your preferred service and schedule below, or book directly
            through WhatsApp. Our clinic desk reviews every request and confirms
            your slot personally.
          </p>

          <div className="rounded-xl overflow-hidden border border-outline-variant/50 shadow-sm bg-surface-container-lowest">
            <div className="w-full h-48 overflow-hidden">
              <ImageWithFallback
                src={IMAGES.consultationLounge}
                alt="SKINOLOGY consultation lounge"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 flex flex-col gap-2">
              <p className="font-body text-body-md text-deep-charcoal">
                WhatsApp:{' '}
                <a
                  href={buildWhatsAppBookingUrl({ treatment: initialTreatment })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-mono-sm text-primary underline underline-offset-4 tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
              <p className="font-body text-body-md text-deep-charcoal">
                Instagram:{' '}
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  {CLINIC_INFO.instagramHandle}
                </a>
              </p>
              <p className="font-body text-body-md text-deep-charcoal">
                Clinic Email:{' '}
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-primary underline underline-offset-4"
                >
                  {CLINIC_INFO.email}
                </a>
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                {CLINIC_INFO.locationFull}
              </p>
              <p className="font-body text-body-md text-on-surface-variant pt-1 border-t border-outline-variant/35">
                {CLINIC_INFO.clienteleNote} · Reopening{' '}
                {CLINIC_INFO.reopeningDate}
              </p>
            </div>
          </div>
        </div>

        {/* Right Interactive Form & Confirmation Card */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 md:p-10 border border-outline-variant/50 shadow-lg">
          {!confirmedRequest ? (
            <BookingForm
              initialTreatment={initialTreatment}
              onSubmitBooking={handleBookingSuccess}
              showInlineStatus={false}
            />
          ) : (
            <div id="confirmation-view" className="flex flex-col gap-6">
              <div className="flex items-center gap-3 text-success">
                <span className="w-11 h-11 rounded-full bg-success-container flex items-center justify-center shrink-0">
                  <CheckCircle2
                    className="w-6 h-6 text-on-success-container"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <span className="font-label text-label-sm uppercase text-primary">
                    Request Submitted
                  </span>
                  <h2 className="font-headline text-headline-md text-deep-charcoal">
                    Pending Clinic Confirmation
                  </h2>
                </div>
              </div>

              <p className="font-body text-body-md text-on-surface-variant">
                Thank you. Your appointment request has been recorded. Our
                clinic coordinator will contact you to confirm your final
                appointment slot, or you can send your reference directly on
                WhatsApp for faster confirmation.
              </p>

              <div className="rounded-lg bg-warm-ivory border border-outline-variant/60 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Reference ID
                  </span>
                  <p
                    id="conf-ref"
                    className="font-mono text-mono-sm text-deep-charcoal mt-0.5 tabular-nums"
                  >
                    {confirmedRequest.ref}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Client Name
                  </span>
                  <p
                    id="conf-name"
                    className="font-body text-body-md text-deep-charcoal mt-0.5"
                  >
                    {confirmedRequest.name}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Service Category
                  </span>
                  <p
                    id="conf-treatment"
                    className="font-body text-body-md text-deep-charcoal mt-0.5"
                  >
                    {confirmedRequest.treatment}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Requested Date &amp; Time
                  </span>
                  <p
                    id="conf-datetime"
                    className="font-body text-body-md text-deep-charcoal mt-0.5 tabular-nums"
                  >
                    {confirmedRequest.date} · {confirmedRequest.time}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={confirmedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-success text-on-success font-label text-label-sm uppercase hover:opacity-90 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmedRequest(null)}
                  className="px-6 py-3 rounded-full border border-deep-charcoal text-deep-charcoal font-label text-label-sm uppercase hover:bg-champagne-beige cursor-pointer whitespace-nowrap"
                >
                  Submit Another Request
                </button>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-sm uppercase hover:opacity-90 cursor-pointer whitespace-nowrap"
                >
                  View Clinic Admin Queue
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
