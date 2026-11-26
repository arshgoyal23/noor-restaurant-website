import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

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

const TIME_SLOTS = [
  '12:30 (Lunch)',
  '13:30 (Lunch)',
  '14:15 (Lunch)',
  '18:30 (Dinner)',
  '19:30 (Dinner)',
  '20:30 (Dinner)',
  '21:30 (Dinner)',
];

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '10', '12+'];

const SEATING_OPTIONS = [
  'Main Dining Hall',
  'Window Arch Table',
  'Sandstone Courtyard',
  'The Monolith Private Salon',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function Reservations({ prefillGuests, prefillNote }: ReservationsProps) {
  const todayIso = getTodayIso();

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    date: '',
    time: '19:30 (Dinner)',
    guests: '2',
    seating: 'Main Dining Hall',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBooking, setSubmittedBooking] = useState<FormValues | null>(null);

  useEffect(() => {
    if (prefillGuests || prefillNote) {
      setValues((prev) => ({
        ...prev,
        guests: prefillGuests || prev.guests,
        specialRequests: prefillNote || prev.specialRequests,
        seating:
          prefillNote?.includes('Monolith')
            ? 'The Monolith Private Salon'
            : prefillNote?.includes('Courtyard')
              ? 'Sandstone Courtyard'
              : prefillNote?.includes('window')
                ? 'Window Arch Table'
                : prev.seating,
      }));
      setSubmittedBooking(null);
    }
  }, [prefillGuests, prefillNote]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const digits = data.phone.replace(/[^\d]/g, '');
    if (!data.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.';
    } else if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Enter a valid 10 to 15 digit phone number.';
    }

    if (!data.date) {
      nextErrors.date = 'Please select your preferred dining date.';
    } else if (data.date < todayIso) {
      nextErrors.date = 'Please choose today or an upcoming date.';
    } else {
      const [year, month, day] = data.date.split('-').map(Number);
      const localDate = new Date(year, month - 1, day);
      if (localDate.getDay() === 1) {
        nextErrors.date = 'NOOR is closed on Mondays. Please select Tuesday through Sunday.';
      }
    }

    if (!data.time) {
      nextErrors.time = 'Please choose a seating time.';
    }

    if (!data.guests) {
      nextErrors.guests = 'Please indicate party size.';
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedBooking(values);
  };

  const handleReset = () => {
    setSubmittedBooking(null);
    setValues({
      name: '',
      phone: '',
      date: '',
      time: '19:30 (Dinner)',
      guests: '2',
      seating: 'Main Dining Hall',
      specialRequests: '',
    });
    setErrors({});
  };

  return (
    <section
      id="reservations"
      className="bg-[#F2ECE1] py-24 text-[#191715] lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Guidance & Demo Disclosure */}
          <div className="lg:col-span-5">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#555D45]">
              Table Reservations
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.1rem,3.6vw,3.15rem)] font-normal leading-[1.12] text-[#191715]">
              Reserve your evening.
            </h2>

            <p className="mt-5 text-[15px] leading-[1.75] text-[#635D56]">
              We open our dining room Tuesday through Sunday for midday lunch and evening
              service. For tables exceeding eight guests, we invite you to consider The Monolith
              Private Salon.
            </p>

            {/* Dining Schedule */}
            <dl className="mt-10 divide-y divide-[#191715]/12 border-y border-[#191715]/12 text-sm">
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-[#635D56]">Lunch Service</dt>
                <dd className="tabular-nums font-medium text-[#191715]">
                  Tue – Sun · 12:30 – 15:30
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-[#635D56]">Dinner Service</dt>
                <dd className="tabular-nums font-medium text-[#191715]">
                  Tue – Sun · 18:30 – 23:30
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-[#635D56]">Closed</dt>
                <dd className="font-medium text-[#191715]">Mondays</dd>
              </div>
            </dl>

            {/* Explicit Portfolio Demo Disclosure */}
            <div
              role="note"
              className="mt-8 border border-[#191715]/15 bg-[#FAF7F2] p-5 text-sm leading-relaxed text-[#191715]/85"
            >
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B0673E]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-[#191715]">
                    Portfolio Demo Notice (No Backend Connected)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#635D56]">
                    This reservation interface validates input and previews a confirmation locally
                    for portfolio demonstration. Submissions are not transmitted to an external
                    booking engine or live restaurant desk.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form or Demo Confirmation State */}
          <div className="lg:col-span-7">
            <div className="border border-[#191715]/12 bg-[#FAF7F2] p-7 sm:p-10 lg:p-12">
              {submittedBooking ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3 border-b border-[#191715]/12 pb-6">
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-[#555D45]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium tracking-[0.12em] text-[#555D45]">
                        Demo Reservation Previewed
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-normal text-[#191715]">
                        Thank you, {submittedBooking.name}.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#635D56]">
                        Your sample reservation request has been validated locally. In a live
                        deployment, this payload would connect to a hospitality booking API.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div className="border-b border-[#191715]/10 pb-3">
                      <dt className="text-xs tracking-[0.06em] text-[#635D56]">Guest Name</dt>
                      <dd className="mt-1 font-medium text-[#191715]">{submittedBooking.name}</dd>
                    </div>
                    <div className="border-b border-[#191715]/10 pb-3">
                      <dt className="text-xs tracking-[0.06em] text-[#635D56]">Contact Phone</dt>
                      <dd className="mt-1 tabular-nums font-medium text-[#191715]">
                        {submittedBooking.phone}
                      </dd>
                    </div>
                    <div className="border-b border-[#191715]/10 pb-3">
                      <dt className="text-xs tracking-[0.06em] text-[#635D56]">Date & Seating</dt>
                      <dd className="mt-1 tabular-nums font-medium text-[#191715]">
                        {submittedBooking.date} · {submittedBooking.time}
                      </dd>
                    </div>
                    <div className="border-b border-[#191715]/10 pb-3">
                      <dt className="text-xs tracking-[0.06em] text-[#635D56]">
                        Party & Room Preference
                      </dt>
                      <dd className="mt-1 tabular-nums font-medium text-[#191715]">
                        {submittedBooking.guests}{' '}
                        {submittedBooking.guests === '1' ? 'Guest' : 'Guests'} ·{' '}
                        {submittedBooking.seating}
                      </dd>
                    </div>
                    {submittedBooking.specialRequests && (
                      <div className="border-b border-[#191715]/10 pb-3 sm:col-span-2">
                        <dt className="text-xs tracking-[0.06em] text-[#635D56]">
                          Special Requests
                        </dt>
                        <dd className="mt-1 text-[#191715]">
                          {submittedBooking.specialRequests}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#635D56]">
                      Demo confirmation only — no table has been booked.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[44px] border border-[#191715] px-6 py-2.5 text-xs font-medium tracking-[0.06em] text-[#191715] transition-colors hover:bg-[#191715] hover:text-[#FAF7F2]"
                    >
                      Make Another Demo Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-[#191715]/12 pb-5">
                    <h3 className="font-editorial text-2xl font-normal text-[#191715]">
                      Reservation Request
                    </h3>
                    <p className="mt-1 text-xs text-[#635D56]">
                      Fields marked with * are required. Demo validation runs client-side.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-xs font-medium tracking-[0.06em] text-[#191715]"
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
                        className={`mt-2 block w-full border bg-transparent px-4 py-3 text-sm text-[#191715] placeholder:text-[#635D56]/60 focus:border-[#B0673E] focus:outline-none ${
                          errors.name ? 'border-[#9A3412]' : 'border-[#191715]/20'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="res-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9A3412]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs font-medium tracking-[0.06em] text-[#191715]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+91 98765 00000"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'res-phone-error' : undefined}
                        className={`mt-2 block w-full border bg-transparent px-4 py-3 text-sm tabular-nums text-[#191715] placeholder:text-[#635D56]/60 focus:border-[#B0673E] focus:outline-none ${
                          errors.phone ? 'border-[#9A3412]' : 'border-[#191715]/20'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="res-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9A3412]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Date */}
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-xs font-medium tracking-[0.06em] text-[#191715]"
                      >
                        Date *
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
                        className={`mt-2 block w-full border bg-transparent px-4 py-3 text-sm tabular-nums text-[#191715] focus:border-[#B0673E] focus:outline-none ${
                          errors.date ? 'border-[#9A3412]' : 'border-[#191715]/20'
                        }`}
                      />
                      {errors.date && (
                        <p
                          id="res-date-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9A3412]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    {/* Time */}
                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-xs font-medium tracking-[0.06em] text-[#191715]"
                      >
                        Seating Time *
                      </label>
                      <select
                        id="res-time"
                        name="time"
                        required
                        value={values.time}
                        onChange={(e) => handleChange('time', e.target.value)}
                        aria-invalid={Boolean(errors.time)}
                        className="mt-2 block w-full border border-[#191715]/20 bg-[#FAF7F2] px-4 py-3 text-sm tabular-nums text-[#191715] focus:border-[#B0673E] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Number of Guests */}
                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-xs font-medium tracking-[0.06em] text-[#191715]"
                      >
                        Number of Guests *
                      </label>
                      <select
                        id="res-guests"
                        name="guests"
                        required
                        value={values.guests}
                        onChange={(e) => handleChange('guests', e.target.value)}
                        className="mt-2 block w-full border border-[#191715]/20 bg-[#FAF7F2] px-4 py-3 text-sm tabular-nums text-[#191715] focus:border-[#B0673E] focus:outline-none"
                      >
                        {GUEST_OPTIONS.map((num) => (
                          <option key={num} value={num}>
                            {num} {num === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Seating Preference */}
                    <div>
                      <label
                        htmlFor="res-seating"
                        className="block text-xs font-medium tracking-[0.06em] text-[#191715]"
                      >
                        Seating Preference
                      </label>
                      <select
                        id="res-seating"
                        name="seating"
                        value={values.seating}
                        onChange={(e) => handleChange('seating', e.target.value)}
                        className="mt-2 block w-full border border-[#191715]/20 bg-[#FAF7F2] px-4 py-3 text-sm text-[#191715] focus:border-[#B0673E] focus:outline-none"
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
                      className="block text-xs font-medium tracking-[0.06em] text-[#191715]"
                    >
                      Special Requests & Dietary Notes
                    </label>
                    <textarea
                      id="res-requests"
                      name="specialRequests"
                      rows={3}
                      placeholder="Allergies, celebration details, or private salon inquiry..."
                      value={values.specialRequests}
                      onChange={(e) => handleChange('specialRequests', e.target.value)}
                      className="mt-2 block w-full border border-[#191715]/20 bg-transparent px-4 py-3 text-sm text-[#191715] placeholder:text-[#635D56]/60 focus:border-[#B0673E] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <span className="text-xs text-[#635D56]">
                      Demo-only reservation preview · No live booking sent
                    </span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center bg-[#191715] px-8 py-3 text-[13px] font-medium tracking-[0.06em] text-[#FAF7F2] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#B0673E]"
                    >
                      Confirm Demo Request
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
