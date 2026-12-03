import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ContactSection() {
  const { ref, isVisible } = useScrollReveal();
  const { contact } = BRAND_CONFIG;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    contact.mapsQuery,
  )}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    contact.mapsQuery,
  )}&output=embed`;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}`;

  return (
    <section id="contact" className="bg-[#FAF5EE] py-20 text-[#1D140E] lg:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C96F0E]">
            Location &amp; Hours
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Visit FTT Cafe &amp; Restaurants
          </h2>
          <p className="mt-3 text-base text-[#5E4C3E] sm:text-lg">
            Bhubaneswar&apos;s destination for elevated dining, rooftop evenings, and café culture.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6D8C6] bg-white p-7 shadow-card sm:p-9 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF5EE] text-[#C96F0E]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6B5748]">
                    Address
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#1D140E]">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF5EE] text-[#C96F0E]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6B5748]">
                    Contact Number
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#1D140E]">
                    {contact.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF5EE] text-[#C96F0E]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6B5748]">
                    Email Address
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#1D140E]">{contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF5EE] text-[#C96F0E]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6B5748]">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#1D140E]">{contact.hours}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#C96F0E] bg-[#FAF5EE] px-5 py-3 text-sm font-semibold text-[#1D140E] transition hover:bg-[#E88B1E] hover:text-[#120B07]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E88B1E] px-5 py-3 text-sm font-semibold text-[#120B07] transition hover:bg-[#F5A623]"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Google Maps Embed for Neeladri Vihar, Chandrasekharpur, Bhubaneswar */}
          <div className="overflow-hidden rounded-3xl border border-[#E6D8C6] bg-[#EFE5D6] shadow-card lg:col-span-7">
            <iframe
              title="FTT Cafe & Restaurants — Neeladri Vihar, Chandrasekharpur, Bhubaneswar Location Map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[280px] w-full border-0 sm:min-h-[360px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
