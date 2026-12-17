import { useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MessageCircle } from 'lucide-react';
import {
  buildEmailBookingUrl,
  buildWhatsAppBookingUrl,
  CLINIC_INFO,
  formatBookingEmailText,
  IMAGES,
  type BookingRequest,
} from '../data/clinicData';
import { BrandIcon } from '../components/BrandIcon';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BookingForm } from '../components/BookingForm';

interface BookingPageProps {
  initialTreatment: string;
}

export function BookingPage({ initialTreatment }: BookingPageProps) {
  const [confirmedRequest, setConfirmedRequest] =
    useState<BookingRequest | null>(null);
  const [copied, setCopied] = useState(false);

  const handleBookingSuccess = (req: BookingRequest) => {
    setConfirmedRequest(req);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!confirmedRequest) return;
    try {
      await navigator.clipboard.writeText(
        formatBookingEmailText(confirmedRequest),
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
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

  const confirmedEmailUrl = confirmedRequest
    ? buildEmailBookingUrl(confirmedRequest)
    : `mailto:${CLINIC_INFO.email}`;

  return (
    <main
      id="booking-section"
      className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 sm:px-5 md:px-10 max-w-7xl mx-auto w-full relative z-20"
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
              02 · Email Confirmation
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
            Book an Appointment
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Select your preferred service and schedule below. Submitting opens a
            pre-filled email directly to our clinic inbox, or you can message us
            on WhatsApp for immediate confirmation.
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
              <div className="flex items-center gap-3 pb-2 mb-1 border-b border-outline-variant/35">
                <BrandIcon size="sm" alt="SKINOLOGY icon" />
                <div>
                  <p className="font-display text-title-md text-deep-charcoal leading-tight">
                    SKINOLOGY
                  </p>
                  <p className="font-label text-label-sm uppercase text-primary">
                    {CLINIC_INFO.subtitle}
                  </p>
                </div>
              </div>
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
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-5 sm:p-6 md:p-10 border border-outline-variant/50 shadow-lg">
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
                    Ready to Send via Email
                  </span>
                  <h2 className="font-headline text-headline-md text-deep-charcoal">
                    Appointment Request Prepared
                  </h2>
                </div>
              </div>

              <p className="font-body text-body-md text-on-surface-variant">
                Thank you. Your appointment details have been prepared to send
                to{' '}
                <a
                  href={confirmedEmailUrl}
                  className="text-primary underline underline-offset-4 font-medium"
                >
                  {CLINIC_INFO.email}
                </a>
                . If your email app did not open automatically, use the button
                below or send directly via WhatsApp.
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
                  href={confirmedEmailUrl}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-sm uppercase hover:opacity-90 whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email App</span>
                </a>
                <a
                  href={confirmedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-success text-on-success font-label text-label-sm uppercase hover:opacity-90 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-outline-variant text-deep-charcoal font-label text-label-sm uppercase hover:bg-champagne-beige cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-success" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Details</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmedRequest(null)}
                  className="px-5 py-3 rounded-full border border-deep-charcoal text-deep-charcoal font-label text-label-sm uppercase hover:bg-champagne-beige cursor-pointer whitespace-nowrap"
                >
                  New Request
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
