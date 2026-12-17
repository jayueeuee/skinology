import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, PhoneCall, Send, X } from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  CLINIC_INFO,
  TREATMENTS,
} from '../data/clinicData';
import { BrandIcon } from './BrandIcon';

export function FloatingContactBalloons() {
  const [composerOpen, setComposerOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [customMessage, setCustomMessage] = useState(
    'Hello SKINOLOGY, I would like to book an appointment.',
  );
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (composerOpen) {
      const timer = setTimeout(() => {
        textareaRef.current?.focus();
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [composerOpen]);

  useEffect(() => {
    if (!composerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setComposerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [composerOpen]);

  const finalWhatsAppUrl = `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(
    [
      customMessage.trim() ||
        'Hello SKINOLOGY Advanced Aesthetics & Cosmetology Centre, I would like to book an appointment.',
      selectedService ? `Service: ${selectedService}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  )}`;

  const dialerHref = `tel:+${CLINIC_INFO.whatsappRaw}`;

  return (
    <div
      id="floating-contact-balloons"
      aria-label="Quick Contact Actions"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none"
    >
      {/* WhatsApp Appointment Message Pop-Up Card */}
      {composerOpen && (
        <div
          role="dialog"
          aria-label="Write a WhatsApp Appointment Message"
          className="pointer-events-auto w-[min(calc(100vw-2rem),21.5rem)] rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-2xl overflow-hidden origin-bottom-right"
        >
          <div className="bg-deep-charcoal text-warm-ivory px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandIcon size="sm" alt="SKINOLOGY icon" />
              <div className="min-w-0">
                <p className="font-display text-title-md text-pure-white leading-tight truncate">
                  SKINOLOGY Desk
                </p>
                <p className="font-mono text-mono-sm text-elegant-gold tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              aria-label="Close WhatsApp message pop-up"
              className="w-8 h-8 rounded-full border border-warm-ivory/25 inline-flex items-center justify-center text-warm-ivory hover:bg-warm-ivory/10 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 flex flex-col gap-3 bg-warm-ivory/40">
            <div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-1.5">
                Select Service (Optional)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {TREATMENTS.map((item) => {
                  const active = selectedService === item.name;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setSelectedService((prev) =>
                          prev === item.name ? '' : item.name,
                        )
                      }
                      className={`px-2.5 py-1 rounded-full font-label text-[11px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'bg-champagne-beige/80 text-deep-charcoal hover:bg-soft-nude'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase text-deep-charcoal">
                Appointment Message
              </span>
              <textarea
                ref={textareaRef}
                rows={3}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Write your appointment message, preferred date, or skincare query..."
                className="w-full rounded-xl px-3.5 py-2.5 bg-surface-container-lowest border border-outline-variant text-base md:text-body-md text-deep-charcoal focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none resize-none"
              />
            </label>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={finalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#1B8A4B] text-pure-white font-label text-label-sm uppercase hover:opacity-95 transition-opacity shadow-md whitespace-nowrap"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send WhatsApp</span>
              </a>
              <a
                href={dialerHref}
                aria-label={`Call ${CLINIC_INFO.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-deep-charcoal text-warm-ivory font-label text-label-sm uppercase hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Balloon 1: WhatsApp Pop-Up Trigger */}
      <div className="pointer-events-auto flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setComposerOpen((prev) => !prev)}
          aria-expanded={composerOpen}
          aria-label="Open WhatsApp appointment message pop-up"
          className="group relative flex items-center gap-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-full"
        >
          <span className="px-3 py-1 rounded-full bg-deep-charcoal/90 text-warm-ivory font-label text-[11px] uppercase tracking-wider shadow-md backdrop-blur-sm">
            WhatsApp
          </span>
          <span className="relative flex flex-col items-center animate-balloon-a">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-balloon-halo"
            />
            <span className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#2EE372] via-[#22B95A] to-[#137C3C] text-pure-white shadow-xl border-2 border-pure-white/80 flex items-center justify-center transition-transform duration-state-change group-hover:scale-105">
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-2.5 w-3.5 h-2 rounded-full bg-pure-white/40 -rotate-25 blur-[0.5px]"
              />
              {composerOpen ? (
                <X className="w-6 h-6 relative z-10" aria-hidden="true" />
              ) : (
                <MessageCircle
                  className="w-6 h-6 relative z-10"
                  aria-hidden="true"
                />
              )}
            </span>
            <span
              aria-hidden="true"
              className="-mt-1 w-2.5 h-2 bg-[#137C3C] rounded-b-full shadow-xs"
            />
          </span>
        </button>
      </div>

      {/* Balloon 2: Direct Call Dialer Pop-Up */}
      <div className="pointer-events-auto flex items-center gap-2.5">
        <a
          href={dialerHref}
          aria-label={`Call SKINOLOGY directly on ${CLINIC_INFO.phoneDisplay}`}
          className="group relative flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-full"
        >
          <span className="px-3 py-1 rounded-full bg-deep-charcoal/90 text-warm-ivory font-label text-[11px] uppercase tracking-wider shadow-md backdrop-blur-sm">
            Call Now
          </span>
          <span className="relative flex flex-col items-center animate-balloon-b">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-elegant-gold/45 animate-balloon-halo"
            />
            <span className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#D0B17D] via-[#8E6F3A] to-[#5E4720] text-pure-white shadow-xl border-2 border-pure-white/80 flex items-center justify-center transition-transform duration-state-change group-hover:scale-105">
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-2.5 w-3.5 h-2 rounded-full bg-pure-white/35 -rotate-25 blur-[0.5px]"
              />
              <PhoneCall className="w-6 h-6 relative z-10" aria-hidden="true" />
            </span>
            <span
              aria-hidden="true"
              className="-mt-1 w-2.5 h-2 bg-[#5E4720] rounded-b-full shadow-xs"
            />
          </span>
        </a>
      </div>

      {/* Hidden quick link pre-check accessibility fallback */}
      <a
        href={buildWhatsAppBookingUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
      >
        Direct WhatsApp Booking
      </a>
    </div>
  );
}
