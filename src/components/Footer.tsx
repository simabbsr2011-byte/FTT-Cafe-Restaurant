import { useState, type FormEvent } from 'react';
import { Facebook, Instagram, Send, Youtube } from 'lucide-react';
import { BRAND_CONFIG, NAV_LINKS } from '../data/siteData';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer className="border-t border-amber-500/15 bg-[#0C0704] text-[#E6DACB]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block focus:outline-none">
              <img
                src={BRAND_CONFIG.logoPath}
                alt={BRAND_CONFIG.name}
                className="h-20 w-auto object-contain drop-shadow-[0_4px_16px_rgba(232,139,30,0.25)] sm:h-24"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C7B7A6]">
              Bhubaneswar&apos;s premier destination for fine dining, café culture, rooftop
              evenings, signature mocktails, VIP lounge hospitality, and live kitchen theatre.
            </p>
            <p className="mt-4 text-xs text-[#A59382]">{BRAND_CONFIG.contact.address}</p>
            <p className="mt-1 text-xs text-[#A59382]">{BRAND_CONFIG.contact.phoneDisplay}</p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FBF7F2]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#C7B7A6] transition-colors hover:text-[#F5A623]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FBF7F2]">
              Follow Us
            </h3>
            <div className="mt-4 flex items-center gap-3">
              {[
                { label: 'Instagram', icon: Instagram, href: '#contact' },
                { label: 'Facebook', icon: Facebook, href: '#contact' },
                { label: 'YouTube', icon: Youtube, href: '#contact' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#E6DACB] transition hover:border-[#E88B1E] hover:bg-[#E88B1E] hover:text-[#120B07]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FBF7F2]">
              Subscribe to Our Newsletter
            </h3>
            <p className="mt-2 text-xs text-[#B6A593]">
              Receive seasonal menu previews and private dining invitations.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-4">
              <div className="flex overflow-hidden rounded-full border border-white/15 bg-[#19110C] p-1 focus-within:border-[#E88B1E]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Your Email Address"
                  aria-label="Newsletter email address"
                  className="w-full bg-transparent px-4 py-2 text-sm text-[#FBF7F2] placeholder:text-[#8E7D6D] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E88B1E] text-[#120B07] transition hover:bg-[#F5A623]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              {status === 'error' && (
                <p className="mt-2 text-xs text-amber-400">Please enter a valid email address.</p>
              )}
              {status === 'subscribed' && (
                <p className="mt-2 text-xs text-emerald-400">
                  Thank you! Your email has been noted for future updates.
                </p>
              )}
            </form>

            <p className="mt-6 font-script text-2xl italic text-[#F5A623]">
              Experience More Than Just Dining.
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9C8B7A] sm:flex-row">
          <p>&copy; 2026 FTT Cafe &amp; Restaurants. All Rights Reserved.</p>
          <p>Bhubaneswar, Odisha, India</p>
        </div>
      </div>
    </footer>
  );
}
