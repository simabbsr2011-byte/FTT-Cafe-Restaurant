import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Users } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  preference: 'Dining' | 'Rooftop' | 'VIP Lounge';
  specialRequests: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  phone: '',
  email: '',
  date: '',
  time: '19:30',
  guests: '2 Guests',
  preference: 'Dining',
  specialRequests: '',
};

export function ReservationSection() {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRequest, setSubmittedRequest] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.date) nextErrors.date = 'Please select a preferred date.';
    if (!form.time) nextErrors.time = 'Please select a preferred time.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Front-end request state ready for future backend API integration
    setSubmittedRequest(form);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section
      id="reservations"
      className="relative overflow-hidden bg-[#120B07] py-20 text-[#FBF7F2] lg:py-28"
    >
      {/* Background Dining Table Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/reservation-table.jpg"
          alt="Set dining table at FTT Cafe & Restaurants"
          loading="lazy"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0805] via-[#120B07]/90 to-[#0D0805]/85" />
      </div>

      <div
        ref={ref}
        className={`reveal-section relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Banner Copy */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E88B1E]">
              Table Reservations
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Reserve Your <span className="text-[#E88B1E]">Experience</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#E3D7C8]/90 sm:text-lg">
              Good food, great company, unforgettable moments.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#C7B7A6]">
              Choose your preferred setting — our intimate indoor dining room, open-air
              rooftop, or exclusive VIP lounge — and let our hospitality team prepare your
              table.
            </p>
          </div>

          {/* Right Reservation Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-amber-500/20 bg-[#1A110C]/92 p-6 shadow-luxury backdrop-blur-md sm:p-8">
              {submittedRequest ? (
                <div className="space-y-4 py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E88B1E]/20 text-[#F5A623]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#FBF7F2]">
                    Reservation Request Received
                  </h3>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-[#D8CBB8]">
                    Thank you, <strong className="text-[#FBF7F2]">{submittedRequest.fullName}</strong>.
                    Your request for <strong className="text-amber-300">{submittedRequest.guests}</strong>{' '}
                    ({submittedRequest.preference}) on{' '}
                    <strong className="text-[#FBF7F2]">{submittedRequest.date}</strong> at{' '}
                    <strong className="text-[#FBF7F2]">{submittedRequest.time}</strong> has been
                    recorded on this preview form and is pending restaurant confirmation once
                    backend booking is connected.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRequest(null)}
                    className="mt-2 inline-flex items-center rounded-full bg-[#E88B1E] px-6 py-2.5 text-sm font-semibold text-[#120B07] transition hover:bg-[#F5A623]"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-name" className="mb-1.5 block text-xs font-medium text-[#D8CBB8]">
                        Full Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#1D140E] placeholder:text-[#7E6E60] focus:border-[#E88B1E] focus:outline-none focus:ring-2 focus:ring-[#E88B1E]/30"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-amber-400">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-phone" className="mb-1.5 block text-xs font-medium text-[#D8CBB8]">
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#1D140E] placeholder:text-[#7E6E60] focus:border-[#E88B1E] focus:outline-none focus:ring-2 focus:ring-[#E88B1E]/30"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-amber-400">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-email" className="mb-1.5 block text-xs font-medium text-[#D8CBB8]">
                        Email Address *
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#1D140E] placeholder:text-[#7E6E60] focus:border-[#E88B1E] focus:outline-none focus:ring-2 focus:ring-[#E88B1E]/30"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-amber-400">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-pref" className="mb-1.5 block text-xs font-medium text-[#D8CBB8]">
                        Experience Preference
                      </label>
                      <select
                        id="res-pref"
                        value={form.preference}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            preference: e.target.value as FormState['preference'],
                          })
                        }
                        className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#1D140E] focus:border-[#E88B1E] focus:outline-none focus:ring-2 focus:ring-[#E88B1E]/30"
                      >
                        <option value="Dining">Dining</option>
                        <option value="Rooftop">Rooftop</option>
                        <option value="VIP Lounge">VIP Lounge</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                      <label htmlFor="res-date" className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#D8CBB8]">
                        <Calendar className="h-3.5 w-3.5 text-[#E88B1E]" />
                        <span>Select Date *</span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-base text-[#1D140E] focus:border-[#E88B1E] focus:outline-none focus:ring-2 focus:ring-[#E88B1E]/30 sm:text-sm"
                      />
                      {errors.date && (
                        <p className="mt-1 text-xs text-amber-400">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-time" className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#D8CBB8]">
                        <Clock className="h-3.5 w-3.5 text-[#E88B1E]" />
                        <span>Select Time *</span>
                      </label>
                      <input
                        id="res-time"
                        type="time"
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-base text-[#1D140E] focus:border-[#E88B1E] focus:outline-none focus:ring-2 focus:ring-[#E88B1E]/30 sm:text-sm"
                      />
                      {errors.time && (
                        <p className="mt-1 text-xs text-amber-400">{errors.time}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-guests" className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#D8CBB8]">
                        <Users className="h-3.5 w-3.5 text-[#E88B1E]" />
                        <span>Number of Guests</span>
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-base text-[#1D140E] focus:border-[#E88B1E] focus:outline-none focus:ring-2 focus:ring-[#E88B1E]/30 sm:text-sm"
                      >
                        <option>1 Guest</option>
                        <option>2 Guests</option>
                        <option>4 Guests</option>
                        <option>6 Guests</option>
                        <option>8+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-notes" className="mb-1.5 block text-xs font-medium text-[#D8CBB8]">
                      Special Requests
                    </label>
                    <textarea
                      id="res-notes"
                      rows={2}
                      value={form.specialRequests}
                      onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                      placeholder="Celebration notes, seating preference, or dietary requirements..."
                      className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#1D140E] placeholder:text-[#7E6E60] focus:border-[#E88B1E] focus:outline-none focus:ring-2 focus:ring-[#E88B1E]/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#E88B1E] px-8 py-3.5 text-sm font-semibold text-[#120B07] shadow-lg transition-all duration-300 hover:bg-[#F5A623]"
                  >
                    Book Your Table
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
