import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Info,
  MessageCircle,
} from 'lucide-react';
import { RESTAURANT_WHATSAPP_NUMBER } from '../data/restaurantData';

interface ReservationsProps {
  prefillGuests?: string;
  prefillNote?: string;
}

interface FormValues {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  specialRequests: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface PreparedRequest {
  booking: FormValues;
  message: string;
  whatsappUrl: string;
}

const TIME_SLOTS = [
  '11:30 (Afternoon Café)',
  '13:00 (Lunch)',
  '15:30 (Afternoon Café)',
  '17:45 (Sunset Golden Hour)',
  '19:30 (Dinner)',
  '20:30 (Dinner)',
  '21:30 (Dinner)',
];

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '10', '12+'];

const SEATING_OPTIONS = [
  'Open-Air Rooftop Terrace',
  'Pergola Greenery Table',
  'Evening Garden Lounge',
  'The Garden Salon (Indoor)',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatReadableDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [year, month, day] = parts;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function buildReservationMessage(data: FormValues): string {
  const customNote = data.specialRequests.trim();
  const seatingNote =
    data.seating && data.seating !== 'Open-Air Rooftop Terrace'
      ? `Preferred seating: ${data.seating}`
      : '';
  const combinedRequests = [customNote, seatingNote].filter(Boolean).join(' · ') || 'None';

  const lines = [
    'Hello NOOR, I would like to request a table reservation.',
    '',
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Date: ${formatReadableDate(data.date)}`,
    `Time: ${data.time}`,
    `Guests: ${data.guests}`,
    `Special requests: ${combinedRequests}`,
    '',
    'Please confirm availability. Thank you.',
  ];

  return lines.join('\n');
}

function buildWhatsAppUrl(message: string): string {
  const cleanNumber = RESTAURANT_WHATSAPP_NUMBER.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function Reservations({ prefillGuests, prefillNote }: ReservationsProps) {
  const todayIso = getTodayIso();

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    date: '',
    time: '19:30 (Dinner)',
    guests: '2',
    seating: 'Open-Air Rooftop Terrace',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedRequest, setPreparedRequest] = useState<PreparedRequest | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  useEffect(() => {
    if (prefillGuests || prefillNote) {
      setValues((prev) => ({
        ...prev,
        guests: prefillGuests || prev.guests,
        specialRequests: prefillNote || prev.specialRequests,
        seating:
          prefillNote?.includes('Salon')
            ? 'The Garden Salon (Indoor)'
            : prefillNote?.includes('Pergola')
              ? 'Pergola Greenery Table'
              : prefillNote?.includes('garden terrace')
                ? 'Evening Garden Lounge'
                : 'Open-Air Rooftop Terrace',
      }));
      setPreparedRequest(null);
      setCopiedMessage(false);
    }
  }, [prefillGuests, prefillNote]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    const trimmedName = data.name.trim();
    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const digits = data.phone.replace(/[^\d]/g, '');
    const allSameDigit = /^(\d)\1+$/.test(digits);
    if (!data.phone.trim()) {
      nextErrors.phone = 'Please enter your mobile number so our host desk can confirm.';
    } else if (digits.length < 10 || digits.length > 15 || allSameDigit) {
      nextErrors.phone = 'Please enter a valid 10 to 15 digit mobile number.';
    }

    if (!data.date) {
      nextErrors.date = 'Please choose your preferred reservation date.';
    } else {
      const [year, month, day] = data.date.split('-').map(Number);
      const localDate = new Date(year, month - 1, day);
      const isValidCalendarDate =
        !Number.isNaN(localDate.getTime()) &&
        localDate.getFullYear() === year &&
        localDate.getMonth() === month - 1 &&
        localDate.getDate() === day;

      if (!isValidCalendarDate) {
        nextErrors.date = 'Please enter a valid calendar date.';
      } else if (data.date < todayIso) {
        nextErrors.date = 'Past dates cannot be requested. Please pick today or a future date.';
      } else if (localDate.getDay() === 1) {
        nextErrors.date =
          'NOOR is closed on Mondays. Please select Tuesday through Sunday.';
      }
    }

    if (!data.time) {
      nextErrors.time = 'Please choose a preferred time.';
    }

    if (!data.guests) {
      nextErrors.guests = 'Please choose the number of guests.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const triggerWhatsAppLaunch = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = buildReservationMessage(values);
    const whatsappUrl = buildWhatsAppUrl(message);

    setErrors({});
    setCopiedMessage(false);
    setPreparedRequest({
      booking: { ...values },
      message,
      whatsappUrl,
    });

    triggerWhatsAppLaunch(whatsappUrl);
  };

  const handleCopyMessage = async () => {
    if (!preparedRequest) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(preparedRequest.message);
      } else {
        const helper = document.createElement('textarea');
        helper.value = preparedRequest.message;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleEditRequest = () => {
    setPreparedRequest(null);
    setCopiedMessage(false);
  };

  const handleReset = () => {
    setPreparedRequest(null);
    setCopiedMessage(false);
    setValues({
      name: '',
      phone: '',
      date: '',
      time: '19:30 (Dinner)',
      guests: '2',
      seating: 'Open-Air Rooftop Terrace',
      specialRequests: '',
    });
    setErrors({});
  };

  return (
    <section
      id="reservations"
      className="scroll-mt-20 border-t border-[#344B3C]/14 bg-[#D5AAA5]/16 py-24 text-[#332E2B] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Schedule & WhatsApp Guidance */}
          <div className="lg:col-span-5">
            <p className="mb-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#344B3C]">
              Reservations
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.5rem,4.6vw,4.2rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#332E2B]">
              Save a table <span className="italic text-[#344B3C]">under the sky.</span>
            </h2>

            <p className="mt-6 max-w-md text-[15px] leading-[1.78] text-[#665E59]">
              Join us Tuesday through Sunday for sunlit afternoon café hours, sunset drinks on
              the terrace, or unhurried evening dining. Walk-ins are always welcome for coffee
              and small plates.
            </p>

            {/* Hours Ledger */}
            <dl className="mt-10 divide-y divide-[#344B3C]/16 border-y border-[#344B3C]/16 text-sm">
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-xs uppercase tracking-[0.08em] text-[#665E59]">
                  Afternoon Café
                </dt>
                <dd className="tabular-nums font-medium text-[#332E2B]">
                  Tue – Sun · 11:30 – 16:30
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-xs uppercase tracking-[0.08em] text-[#665E59]">
                  Sunset &amp; Dinner
                </dt>
                <dd className="tabular-nums font-medium text-[#332E2B]">
                  Tue – Sun · 18:00 – 23:30
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-xs uppercase tracking-[0.08em] text-[#665E59]">Closed</dt>
                <dd className="font-medium text-[#332E2B]">Mondays</dd>
              </div>
            </dl>

            {/* Explicit WhatsApp Policy Note */}
            <div
              role="note"
              className="mt-8 border border-[#344B3C]/18 bg-[#F8F3EC] p-5 text-sm leading-relaxed text-[#332E2B]"
            >
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C17A60]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#344B3C]">
                    Confirmed via WhatsApp Host Desk
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#665E59]">
                    Submitting opens WhatsApp with your booking details prefilled. Please press{' '}
                    <strong className="font-medium text-[#332E2B]">Send</strong> manually to
                    submit your inquiry—tables are{' '}
                    <strong className="font-medium text-[#332E2B]">
                      not automatically confirmed
                    </strong>{' '}
                    until NOOR replies.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Reservation Form / Confirmation Preview */}
          <div className="lg:col-span-7">
            <div className="border border-[#344B3C]/18 bg-[#F8F3EC] p-7 sm:p-10 lg:p-12">
              {preparedRequest ? (
                <div role="status" aria-live="polite" className="space-y-7">
                  <div className="flex items-start justify-between gap-4 border-b border-[#344B3C]/18 pb-6">
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#C17A60]">
                        WhatsApp Request Prepared · Pending Confirmation
                      </p>
                      <h3 className="mt-2 font-editorial text-3xl font-normal text-[#332E2B] lg:text-4xl">
                        Almost there, {preparedRequest.booking.name}.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#665E59]">
                        Please press <strong className="font-medium text-[#332E2B]">Send</strong> in
                        WhatsApp to complete your reservation request. Your table is{' '}
                        <strong className="font-medium text-[#332E2B]">
                          not automatically confirmed
                        </strong>{' '}
                        until NOOR replies confirming availability.
                      </p>
                    </div>
                    <MessageCircle
                      className="mt-1 h-5 w-5 shrink-0 text-[#344B3C]"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Summary Details */}
                  <dl className="grid grid-cols-1 gap-5 text-sm sm:grid-cols-2">
                    <div className="border-b border-[#344B3C]/14 pb-3">
                      <dt className="text-[11px] tracking-[0.08em] uppercase text-[#665E59]">
                        Full Name
                      </dt>
                      <dd className="mt-1 font-medium text-[#332E2B]">
                        {preparedRequest.booking.name}
                      </dd>
                    </div>
                    <div className="border-b border-[#344B3C]/14 pb-3">
                      <dt className="text-[11px] tracking-[0.08em] uppercase text-[#665E59]">
                        Mobile Number
                      </dt>
                      <dd className="mt-1 tabular-nums font-medium text-[#332E2B]">
                        {preparedRequest.booking.phone}
                      </dd>
                    </div>
                    <div className="border-b border-[#344B3C]/14 pb-3">
                      <dt className="text-[11px] tracking-[0.08em] uppercase text-[#665E59]">
                        Date &amp; Time
                      </dt>
                      <dd className="mt-1 tabular-nums font-medium text-[#332E2B]">
                        {formatReadableDate(preparedRequest.booking.date)} ·{' '}
                        {preparedRequest.booking.time}
                      </dd>
                    </div>
                    <div className="border-b border-[#344B3C]/14 pb-3">
                      <dt className="text-[11px] tracking-[0.08em] uppercase text-[#665E59]">
                        Guests &amp; Seating
                      </dt>
                      <dd className="mt-1 tabular-nums font-medium text-[#332E2B]">
                        {preparedRequest.booking.guests}{' '}
                        {preparedRequest.booking.guests === '1' ? 'Guest' : 'Guests'} ·{' '}
                        {preparedRequest.booking.seating}
                      </dd>
                    </div>
                    {preparedRequest.booking.specialRequests && (
                      <div className="border-b border-[#344B3C]/14 pb-3 sm:col-span-2">
                        <dt className="text-[11px] tracking-[0.08em] uppercase text-[#665E59]">
                          Special Requests
                        </dt>
                        <dd className="mt-1 text-[#332E2B]">
                          {preparedRequest.booking.specialRequests}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* Message Preview + Copy Fallback */}
                  <div className="border border-[#344B3C]/16 bg-[#A8B5A0]/18 p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#344B3C]">
                        Formatted WhatsApp Message
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] uppercase text-[#332E2B] underline decoration-[#C17A60] underline-offset-4 transition-colors hover:text-[#344B3C]"
                      >
                        {copiedMessage ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#344B3C]" aria-hidden="true" />
                            <span>Copied to Clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#332E2B]/85">
                      {preparedRequest.message}
                    </pre>
                  </div>

                  {/* Primary WhatsApp CTA & Fallback Controls */}
                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                    <a
                      href={preparedRequest.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#344B3C] px-7 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#F8F3EC] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#C17A60] hover:text-[#332E2B]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={handleEditRequest}
                        className="min-h-[40px] text-xs font-medium tracking-[0.08em] uppercase text-[#332E2B] underline decoration-[#344B3C]/35 underline-offset-4 hover:text-[#344B3C]"
                      >
                        Edit Details
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="min-h-[44px] border border-[#344B3C] px-5 py-2 text-xs font-medium tracking-[0.1em] uppercase text-[#344B3C] transition-colors hover:bg-[#344B3C] hover:text-[#F8F3EC]"
                      >
                        New Request
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  <div className="flex items-baseline justify-between border-b border-[#344B3C]/16 pb-5">
                    <h3 className="font-editorial text-2xl font-normal text-[#332E2B]">
                      Request a Table
                    </h3>
                    <span className="text-[11px] tracking-[0.08em] uppercase text-[#665E59]">
                      * Required
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#332E2B]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="res-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Aarav Mehta"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'res-name-error' : undefined}
                        className={`mt-1 block w-full border-b bg-transparent py-3 text-sm text-[#332E2B] placeholder:text-[#665E59]/60 focus:border-[#C17A60] focus:outline-none ${
                          errors.name ? 'border-[#C17A60]' : 'border-[#344B3C]/28'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="res-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4F38]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#332E2B]"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="res-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+91 90419 47768"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'res-phone-error' : undefined}
                        className={`mt-1 block w-full border-b bg-transparent py-3 text-sm tabular-nums text-[#332E2B] placeholder:text-[#665E59]/60 focus:border-[#C17A60] focus:outline-none ${
                          errors.phone ? 'border-[#C17A60]' : 'border-[#344B3C]/28'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="res-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4F38]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Reservation Date */}
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#332E2B]"
                      >
                        Reservation Date *
                      </label>
                      <input
                        id="res-date"
                        name="date"
                        type="date"
                        required
                        min={todayIso}
                        value={values.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'res-date-error' : undefined}
                        className={`mt-1 block w-full border-b bg-transparent py-3 text-sm tabular-nums text-[#332E2B] focus:border-[#C17A60] focus:outline-none ${
                          errors.date ? 'border-[#C17A60]' : 'border-[#344B3C]/28'
                        }`}
                      />
                      {errors.date && (
                        <p
                          id="res-date-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4F38]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#332E2B]"
                      >
                        Preferred Time *
                      </label>
                      <select
                        id="res-time"
                        name="time"
                        required
                        value={values.time}
                        onChange={(e) => handleChange('time', e.target.value)}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'res-time-error' : undefined}
                        className={`mt-1 block w-full border-b bg-[#F8F3EC] py-3 text-sm tabular-nums text-[#332E2B] focus:border-[#C17A60] focus:outline-none ${
                          errors.time ? 'border-[#C17A60]' : 'border-[#344B3C]/28'
                        }`}
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p
                          id="res-time-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4F38]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.time}</span>
                        </p>
                      )}
                    </div>

                    {/* Number of Guests */}
                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#332E2B]"
                      >
                        Number of Guests *
                      </label>
                      <select
                        id="res-guests"
                        name="guests"
                        required
                        value={values.guests}
                        onChange={(e) => handleChange('guests', e.target.value)}
                        aria-invalid={Boolean(errors.guests)}
                        aria-describedby={errors.guests ? 'res-guests-error' : undefined}
                        className={`mt-1 block w-full border-b bg-[#F8F3EC] py-3 text-sm tabular-nums text-[#332E2B] focus:border-[#C17A60] focus:outline-none ${
                          errors.guests ? 'border-[#C17A60]' : 'border-[#344B3C]/28'
                        }`}
                      >
                        {GUEST_OPTIONS.map((num) => (
                          <option key={num} value={num}>
                            {num} {num === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                      {errors.guests && (
                        <p
                          id="res-guests-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4F38]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.guests}</span>
                        </p>
                      )}
                    </div>

                    {/* Seating Preference */}
                    <div>
                      <label
                        htmlFor="res-seating"
                        className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#332E2B]"
                      >
                        Seating Preference
                      </label>
                      <select
                        id="res-seating"
                        name="seating"
                        value={values.seating}
                        onChange={(e) => handleChange('seating', e.target.value)}
                        className="mt-1 block w-full border-b border-[#344B3C]/28 bg-[#F8F3EC] py-3 text-sm text-[#332E2B] focus:border-[#C17A60] focus:outline-none"
                      >
                        {SEATING_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label
                      htmlFor="res-requests"
                      className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#332E2B]"
                    >
                      Optional Special Requests
                    </label>
                    <textarea
                      id="res-requests"
                      name="specialRequests"
                      rows={2}
                      placeholder="Dietary notes, sunset table preference, or celebration details..."
                      value={values.specialRequests}
                      onChange={(e) => handleChange('specialRequests', e.target.value)}
                      className="mt-1 block w-full border-b border-[#344B3C]/28 bg-transparent py-3 text-sm text-[#332E2B] placeholder:text-[#665E59]/60 focus:border-[#C17A60] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-3 sm:flex-row sm:items-center">
                    <span className="text-[11px] tracking-[0.06em] uppercase text-[#665E59]">
                      Request confirmed on WhatsApp reply
                    </span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#344B3C] px-8 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#F8F3EC] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#C17A60] hover:text-[#332E2B]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Request via WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
