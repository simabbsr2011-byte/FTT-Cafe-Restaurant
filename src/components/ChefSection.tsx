import { ChefHat, Flame, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ChefSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="chef"
      className="relative overflow-hidden bg-[#160F0A] py-20 text-[#FBF7F2] lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#E88B1E]/10 blur-[140px]"
      />

      <div
        ref={ref}
        className={`reveal-section relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Left: Chef Anand Rashmi Narrative */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-[#241810] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
            <ChefHat className="h-4 w-4 text-[#E88B1E]" />
            <span>Culinary Leadership</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
            Meet Odisha&apos;s Viral Chef{' '}
            <span className="text-[#E88B1E]">Anand Rashmi</span>
          </h2>

          <p className="mt-2 text-sm font-medium uppercase tracking-[0.18em] text-amber-400/90">
            Executive Chef &bull; FTT Cafe &amp; Restaurants
          </p>

          <p className="mt-5 text-base leading-relaxed text-[#E3D7C8]/90 sm:text-lg">
            Celebrated across Odisha for his infectious energy, culinary mastery, and
            heartfelt hospitality, Executive Chef Anand Rashmi leads the kitchen at FTT Cafe
            &amp; Restaurants in Bhubaneswar.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#C7B7A6] sm:text-base">
            From rich Indian classics and aromatic biryanis to contemporary continental plates
            and live-kitchen creations, Chef Anand Rashmi brings passion, precision, and a
            signature personal touch to every dish served at our tables.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#1F150E] p-4">
              <Flame className="mt-0.5 h-5 w-5 shrink-0 text-[#E88B1E]" />
              <div>
                <h3 className="text-sm font-semibold text-[#FBF7F2]">Live Kitchen Craft</h3>
                <p className="mt-1 text-xs text-[#C7B7A6]">
                  Freshly prepared signature plates with vibrant flavors and precision.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#1F150E] p-4">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#E88B1E]" />
              <div>
                <h3 className="text-sm font-semibold text-[#FBF7F2]">Odisha&apos;s Culinary Pride</h3>
                <p className="mt-1 text-xs text-[#C7B7A6]">
                  Blending local warmth with modern café &amp; fine-dining presentation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Uploaded Chef Anand Rashmi Portrait */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-amber-400/25 bg-[#1D140E] shadow-luxury sm:max-w-md lg:max-w-lg">
            <img
              src="/images/chef-anand-rashmi.jpg"
              alt="Executive Chef Anand Rashmi at FTT Cafe & Restaurants"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C0704] via-[#0C0704]/75 to-transparent p-6">
              <p className="font-serif text-2xl font-bold text-[#FBF7F2]">
                Chef Anand Rashmi
              </p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.2em] text-[#E88B1E]">
                Executive Chef &bull; FTT Cafe &amp; Restaurants
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
