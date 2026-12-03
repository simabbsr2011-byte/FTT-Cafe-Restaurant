import { ArrowRight, CalendarCheck } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[82vh] overflow-hidden bg-[#0D0805] pt-20 sm:min-h-[86vh] sm:pt-24 lg:min-h-[92vh] lg:pt-28"
    >
      {/* Background Hero Photography on Right with Cinematic Blend */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-dish.jpg"
          alt="Signature plated gourmet pasta at FTT Cafe & Restaurants"
          className="animate-hero-zoom h-full w-full object-cover object-center lg:object-right"
        />
        {/* Moody gradient overlays matching reference dark chocolate aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0704]/95 via-[#120B07]/85 to-[#120B07]/45 lg:from-[#0C0704] lg:via-[#120B07]/90 lg:to-[#120B07]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0704] via-transparent to-[#0C0704]/65" />
      </div>

      {/* Warm Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#E88B1E]/15 blur-[120px]"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(88vh-6rem)] max-w-7xl items-center px-4 py-14 sm:px-6 lg:min-h-[calc(92vh-7rem)] lg:px-8">
        <div className="max-w-2xl">
          <div className="animate-fade-up mb-5 inline-flex items-center gap-2.5 rounded-full border border-amber-400/25 bg-[#1D130C]/80 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#E88B1E]" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-amber-300">
              Bhubaneswar&apos;s Premier Dining Destination
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#FBF7F2] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Discover The Art
            <span className="mt-1 block">
              Of <span className="text-[#E88B1E]">Great Dining</span>
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-base leading-relaxed text-[#E7DDD0]/90 sm:text-lg">
            Where exceptional flavors meet unforgettable experiences. Discover premium dining,
            rooftop vibes, signature mocktails, and more at FTT Cafe &amp; Restaurants.
          </p>

          <div className="animate-fade-up-delay-3 mt-8 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#menu"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#E88B1E] px-7 py-3.5 text-sm font-semibold text-[#120B07] shadow-lg shadow-amber-900/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5A623] sm:w-auto"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#reservations"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-amber-400/40 bg-[#1B120C]/70 px-7 py-3.5 text-sm font-semibold text-[#FBF7F2] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400 hover:bg-[#2A1C12] sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4 text-[#E88B1E]" />
              <span>Reserve Your Table</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
