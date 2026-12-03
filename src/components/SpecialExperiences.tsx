import { SPECIAL_EXPERIENCES } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function SpecialExperiences() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experiences" className="bg-[#110B07] py-20 text-[#FBF7F2] lg:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E88B1E]">
            Signature Hospitality
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Five Distinct <span className="text-[#E88B1E]">Experiences</span>
          </h2>
          <p className="mt-4 text-base text-[#D6C7B6] sm:text-lg">
            From candlelit dining rooms to open-air rooftop evenings, every space at FTT is
            curated for memorable hospitality.
          </p>
        </div>

        {/* 5-Card Bento / Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-6">
          {SPECIAL_EXPERIENCES.map((exp, idx) => {
            const colSpan = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <article
                key={exp.id}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#1B120C] ${colSpan} min-h-[260px] shadow-luxury sm:min-h-[300px] lg:min-h-[320px]`}
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0704] via-[#0C0704]/55 to-transparent transition-opacity duration-500 group-hover:via-[#0C0704]/45" />

                <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                    {exp.subtitle}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#FBF7F2] transition-colors group-hover:text-[#F5A623]">
                    {exp.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#E3D7C8]/90">
                    {exp.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
