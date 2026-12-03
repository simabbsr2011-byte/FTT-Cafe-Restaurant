import { Flame, GlassWater, Sparkles, UtensilsCrossed } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: UtensilsCrossed,
    title: 'Premium Dining',
    subtitle: 'Curated culinary craft',
  },
  {
    icon: Sparkles,
    title: 'Rooftop Vibes',
    subtitle: 'Open-air evening charm',
  },
  {
    icon: GlassWater,
    title: 'Signature Mocktails',
    subtitle: 'Botanical bar artistry',
  },
  {
    icon: Flame,
    title: 'Live Kitchen Experience',
    subtitle: 'Fresh from the flame',
  },
];

export function ExperienceStrip() {
  return (
    <section
      aria-label="Experience Highlights"
      className="border-b border-[#E7DAC8] bg-[#FAF5EE] text-[#1D140E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-[#E7DAC8]/80 md:grid-cols-4 md:divide-x md:divide-y-0">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex flex-col items-center justify-center px-4 py-7 text-center transition-colors duration-300 hover:bg-[#F3EADF]/60 sm:py-8"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#E88B1E]/30 bg-white text-[#C96F0E] shadow-sm transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h2 className="text-sm font-semibold tracking-wide text-[#1D140E] sm:text-base">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs text-[#6B5748]">{item.subtitle}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
