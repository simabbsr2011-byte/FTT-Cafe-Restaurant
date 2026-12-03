import { useState } from 'react';
import { ArrowRight, X, Utensils } from 'lucide-react';
import { MENU_CATEGORIES, type MenuCategory } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function MenuSection() {
  const { ref, isVisible } = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState<MenuCategory | null>(null);

  return (
    <section id="menu" className="bg-[#FAF5EE] py-20 text-[#1D140E] lg:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Centered Header matching reference divider style */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-[1px] w-14 bg-[#D8C5AE]" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C96F0E]">
              Culinary Selection
            </span>
            <span className="h-[1px] w-14 bg-[#D8C5AE]" />
          </div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1D140E] sm:text-4xl lg:text-5xl">
            Our Signature Menu
          </h2>
          <p className="mt-3 text-base text-[#5E4C3E] sm:text-lg">
            A delightful journey of flavors, crafted to perfection.
          </p>
        </div>

        {/* 8-Category Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category)}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#160F0A] text-left shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-luxury focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88B1E]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140D09] via-[#140D09]/25 to-transparent" />
              </div>

              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#FBF7F2] transition-colors group-hover:text-[#F5A623]">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#D4C6B6]/75">
                    {category.tagline}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E88B1E] text-[#120B07] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-[#F5A623]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setActiveCategory(MENU_CATEGORIES[0])}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#1D140E] px-8 py-3.5 text-sm font-semibold text-[#FBF7F2] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E88B1E] hover:text-[#120B07]"
          >
            <Utensils className="h-4 w-4" />
            <span>View Full Menu</span>
          </button>
        </div>
      </div>

      {/* Interactive Editable Sample Menu Modal */}
      {activeCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveCategory(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-amber-500/20 bg-[#17100B] text-[#FBF7F2] shadow-luxury"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-400">
                  Editable Sample Menu Preview
                </p>
                <h3 id="menu-modal-title" className="font-serif text-2xl font-bold">
                  {activeCategory.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                aria-label="Close menu preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FBF7F2] transition hover:border-amber-400 hover:text-amber-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Category Switcher */}
            <div className="flex gap-2 overflow-x-auto border-b border-white/10 px-6 py-3">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    cat.id === activeCategory.id
                      ? 'bg-[#E88B1E] text-[#120B07]'
                      : 'bg-white/5 text-[#D8CBB8] hover:bg-white/10'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="max-h-[55vh] space-y-4 overflow-y-auto p-6">
              <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200">
                Sample menu layout shown below. Official dish names, pricing, and seasonal
                availability for FTT Cafe &amp; Restaurants can be updated directly in{' '}
                <code className="font-mono text-amber-300">src/data/siteData.ts</code>.
              </div>

              {activeCategory.sampleItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#20160F] p-4"
                >
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-[#FBF7F2]">
                      {item.name}
                    </h4>
                    <p className="mt-1 text-sm text-[#CFC1B0]">{item.note}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-amber-400/30 px-3 py-1 text-xs font-medium text-amber-300">
                    Editable
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
