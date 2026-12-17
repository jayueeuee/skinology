import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Check,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  buildEmailBookingUrl,
  buildWhatsAppBookingUrl,
  CLINIC_INFO,
  formatBookingEmailText,
  TIME_SLOTS,
  TREATMENTS,
  type BookingRequest,
} from '../data/clinicData';

interface BookingFormProps {
  initialTreatment?: string;
  onSubmitBooking?: (req: BookingRequest) => void;
  showInlineStatus?: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  treatment?: string;
  date?: string;
  time?: string;
}

export function BookingForm({
  initialTreatment = '',
  onSubmitBooking,
  showInlineStatus = true,
}: BookingFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(initialTreatment);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [lastSubmitted, setLastSubmitted] = useState<BookingRequest | null>(
    null,
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialTreatment) {
      setTreatment(initialTreatment);
    }
  }, [initialTreatment]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (
      !email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) nextErrors.phone = 'Please enter a contact number.';
    if (!treatment) nextErrors.treatment = 'Please select a treatment category.';
    if (!date) nextErrors.date = 'Please choose a preferred date.';
    if (!time) nextErrors.time = 'Please choose a preferred time slot.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const now = Date.now();
    const request: BookingRequest = {
      id: now,
      ref: `SKN-${String(now).slice(-6)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      treatment,
      date,
      time,
      message: message.trim(),
      status: 'Pending Clinic Confirmation',
    };

    // Launch the visitor's default email client pre-addressed to the clinic email
    const emailUrl = buildEmailBookingUrl(request);
    const link = document.createElement('a');
    link.href = emailUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onSubmitBooking?.(request);
    setLastSubmitted(request);
    setCopied(false);
    setName('');
    setEmail('');
    setPhone('');
    setTreatment('');
    setDate('');
    setTime('');
    setMessage('');
    setErrors({});
  };

  const handleCopySummary = async () => {
    if (!lastSubmitted) return;
    try {
      await navigator.clipboard.writeText(
        formatBookingEmailText(lastSubmitted),
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const whatsappHref = buildWhatsAppBookingUrl({
    name,
    treatment,
    date,
    time,
    message,
  });

  return (
    <form
      id="booking-form"
      noValidate
      onSubmit={handleSubmit}
      className="grid grid-cols-1 sm:grid-cols-2 gap-5"
    >
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-lg text-deep-charcoal">
          Full Name *
        </span>
        <input
          id="book-name"
          name="fullName"
          type="text"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          aria-invalid={errors.name ? 'true' : undefined}
          placeholder="Your full name"
          className="w-full rounded px-4 py-3 bg-warm-ivory/60 border border-outline-variant text-base md:text-body-md text-deep-charcoal focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        {errors.name && (
          <span role="alert" className="font-body text-body-md text-error">
            {errors.name}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-lg text-deep-charcoal">
          Email Address *
        </span>
        <input
          id="book-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          aria-invalid={errors.email ? 'true' : undefined}
          placeholder="you@example.com"
          className="w-full rounded px-4 py-3 bg-warm-ivory/60 border border-outline-variant text-base md:text-body-md text-deep-charcoal focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        {errors.email && (
          <span role="alert" className="font-body text-body-md text-error">
            {errors.email}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-lg text-deep-charcoal">
          Contact Number *
        </span>
        <input
          id="book-phone"
          name="phone"
          type="tel"
          required
          inputMode="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
          }}
          aria-invalid={errors.phone ? 'true' : undefined}
          placeholder="+91 80551 95567"
          className="w-full rounded px-4 py-3 bg-warm-ivory/60 border border-outline-variant text-base md:text-body-md text-deep-charcoal focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        {errors.phone && (
          <span role="alert" className="font-body text-body-md text-error">
            {errors.phone}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-lg text-deep-charcoal">
          Preferred Service *
        </span>
        <select
          id="book-treatment"
          name="treatment"
          required
          value={treatment}
          onChange={(e) => {
            setTreatment(e.target.value);
            if (errors.treatment)
              setErrors((prev) => ({ ...prev, treatment: undefined }));
          }}
          aria-invalid={errors.treatment ? 'true' : undefined}
          className="w-full rounded px-4 py-3 bg-warm-ivory/60 border border-outline-variant text-base md:text-body-md text-deep-charcoal focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        >
          <option value="">Select a clinic service</option>
          {TREATMENTS.map((t) => (
            <option key={t.id} value={t.name}>
              {t.name} — {t.subtitle}
            </option>
          ))}
        </select>
        {errors.treatment && (
          <span role="alert" className="font-body text-body-md text-error">
            {errors.treatment}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-lg text-deep-charcoal">
          Preferred Date *
        </span>
        <input
          id="book-date"
          name="date"
          type="date"
          required
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
          }}
          aria-invalid={errors.date ? 'true' : undefined}
          className="w-full rounded px-4 py-3 bg-warm-ivory/60 border border-outline-variant text-base md:text-body-md text-deep-charcoal focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        {errors.date && (
          <span role="alert" className="font-body text-body-md text-error">
            {errors.date}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-lg text-deep-charcoal">
          Preferred Time *
        </span>
        <select
          id="book-time"
          name="time"
          required
          value={time}
          onChange={(e) => {
            setTime(e.target.value);
            if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
          }}
          aria-invalid={errors.time ? 'true' : undefined}
          className="w-full rounded px-4 py-3 bg-warm-ivory/60 border border-outline-variant text-base md:text-body-md text-deep-charcoal focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        >
          <option value="">Select preferred slot</option>
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {errors.time && (
          <span role="alert" className="font-body text-body-md text-error">
            {errors.time}
          </span>
        )}
      </label>

      <label className="sm:col-span-2 flex flex-col gap-1.5">
        <span className="font-label text-label-lg text-deep-charcoal">
          Additional Message
        </span>
        <textarea
          id="book-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share any skin or hair concerns, or preferred callback notes..."
          className="w-full rounded px-4 py-3 bg-warm-ivory/60 border border-outline-variant text-base md:text-body-md text-deep-charcoal focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
      </label>

      <div className="sm:col-span-2 flex flex-col gap-4 pt-2">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary uppercase transition-transform duration-state-change hover:scale-[1.01] cursor-pointer whitespace-nowrap"
          >
            <span className="font-label text-label-lg uppercase">
              Request Appointment
            </span>
            <CalendarCheck className="w-4 h-4" aria-hidden="true" />
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-success text-success bg-success-container/50 hover:bg-success hover:text-on-success uppercase transition-colors duration-state-change whitespace-nowrap"
            aria-label={`Book via WhatsApp on ${CLINIC_INFO.phoneDisplay}`}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-label-lg uppercase">
              Book via WhatsApp
            </span>
          </a>
        </div>

        <p className="font-body text-body-md text-on-surface-variant">
          Direct WhatsApp desk:{' '}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-mono-sm text-primary underline underline-offset-4 tabular-nums"
          >
            {CLINIC_INFO.phoneDisplay}
          </a>
        </p>

        {showInlineStatus && lastSubmitted && (
          <div
            id="booking-status"
            className="rounded-lg p-5 bg-success-container text-on-success-container border border-success/30 flex flex-col gap-3"
          >
            <div>
              <p className="font-headline text-title-md">
                Appointment Request Prepared for Email ({lastSubmitted.ref})
              </p>
              <p className="font-body text-body-md mt-1">
                Thank you, {lastSubmitted.name}. Your request for{' '}
                {lastSubmitted.treatment} on {lastSubmitted.date} at{' '}
                {lastSubmitted.time} is ready to send to{' '}
                <span className="font-medium">{CLINIC_INFO.email}</span>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={buildEmailBookingUrl(lastSubmitted)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-success text-on-success font-label text-label-sm uppercase hover:opacity-90 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Email App</span>
              </a>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-success/40 bg-pure-white/70 text-on-success-container font-label text-label-sm uppercase hover:bg-pure-white cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Details</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
