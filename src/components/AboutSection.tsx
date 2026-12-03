import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ABOUT_FEATURES = [
  'Premium Dining Ambience',
  'Rooftop Experience',
  'Exclusive VIP Lounge',
  'Signature Mocktail Bar',
  'Live Kitchen Experience',
];

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F5EDE1] py-20 text-[#1D140E] lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Left: Cinematic Interior Photograph with Reference-inspired Organic Frame */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl rounded-tr-[5rem] shadow-luxury">
            <img
              src="/images/raw/ftt-interior.png"
              alt="Luxurious modern dining interior at FTT Cafe & Restaurants"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140D09]/50 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 rounded-2xl border border-amber-400/30 bg-[#140D09]/85 px-4 py-2.5 text-xs font-medium tracking-wide text-[#FBF7F2] backdrop-blur-md">
              Neeladri Vihar, Bhubaneswar &bull; Fine Dining &amp; Café Culture
            </div>
          </div>
        </div>

        {/* Right: Narrative & Features */}
        <div className="lg:col-span-6">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C96F0E]">
            About FTT Cafe &amp; Restaurants
          </span>

          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#1D140E] sm:text-4xl lg:text-[2.75rem]">
            More Than Just A Restaurant —{' '}
            <span className="text-[#D97706]">A Place To Experience</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#4F3F33] sm:text-lg">
            FTT Cafe &amp; Restaurants brings together exceptional dining, contemporary café
            culture, rooftop experiences, signature mocktails, and exclusive VIP lounge
            experiences. Every visit is designed to create unforgettable memories.
          </p>

          <ul className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {ABOUT_FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm font-medium text-[#2A1D15]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E88B1E]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <a
              href="#experiences"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#C96F0E] bg-white px-7 py-3.5 text-sm font-semibold text-[#1D140E] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E88B1E] hover:text-[#120B07]"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
