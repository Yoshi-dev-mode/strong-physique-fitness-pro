import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { TRANSFORMATIONS } from '../data/gymData';

interface TransformationsSectionProps {
  onSelectPlanAndScroll: (planId: string, goalLabel?: string) => void;
}

export function TransformationsSection({
  onSelectPlanAndScroll,
}: TransformationsSectionProps) {
  const [activeId, setActiveId] = useState(TRANSFORMATIONS[0].id);
  const current =
    TRANSFORMATIONS.find((story) => story.id === activeId) ?? TRANSFORMATIONS[0];

  return (
    <section
      id="transformations"
      className="py-24 sm:py-28 bg-[#070707] border-t border-[#D4A843]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl text-[#F5EFE0] tracking-[-0.02em] leading-[1.08] [text-wrap:balance]">
              Real Lemery Transformations
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#B5AA96] leading-relaxed">
              No fat burners. No magic pills. Just properly monitored macros, disciplined strength training, and a coach who shows up for you.
            </p>
          </div>

          {/* Story switcher tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Member transformation stories"
          >
            {TRANSFORMATIONS.map((story) => {
              const active = story.id === activeId;
              return (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(story.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-[0.04em] transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#D4A843] text-[#070707] border-[#D4A843]'
                      : 'bg-[#15130F] text-[#B5AA96] border-[#D4A843]/22 hover:text-[#F5EFE0] hover:border-[#D4A843]/50'
                  }`}
                >
                  {story.name.split(' ')[0] === 'Ate'
                    ? 'Ate Edelyn'
                    : story.name.split(' ')[0] === 'Coach'
                      ? 'Coach Jerrald'
                      : story.name.split(' ')[0] === 'Nanay'
                        ? 'Nanay Fe'
                        : 'Carla Joan'}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.01, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#D4A843]/28 bg-[#0E0D0B] aspect-[4/5] sm:aspect-[5/6] max-h-[560px] w-full flex items-center justify-center p-2">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F2D27A]">
                    {current.tag}
                  </span>
                  <div className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#F5EFE0]">
                    {current.name}
                  </div>
                  {current.photoNote && (
                    <p className="mt-1 text-xs text-[#8E8472] leading-snug">
                      {current.photoNote}
                    </p>
                  )}
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#15130F] border border-[#D4A843]/45 font-condensed font-bold text-base text-[#F2D27A] tabular-nums shrink-0">
                  {current.duration}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              {/* Big tabular transformation metrics */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 pb-7 border-b border-[#D4A843]/20">
                <div>
                  <div className="text-xs uppercase tracking-[0.12em] text-[#8E8472]">
                    Start
                  </div>
                  <div className="mt-1 font-condensed font-bold text-4xl sm:text-5xl text-[#B5AA96] tabular-nums leading-none">
                    {current.beforeMetric}
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-[#D4A843] shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-[0.12em] text-[#8E8472]">
                    Result
                  </div>
                  <div className="mt-1 font-condensed font-bold text-4xl sm:text-5xl text-[#F2D27A] tabular-nums leading-none">
                    {current.afterMetric}
                  </div>
                </div>
                <div className="sm:ml-auto">
                  <span className="inline-flex px-4 py-1.5 rounded-full bg-[#D4A843]/14 border border-[#D4A843]/40 text-sm font-bold text-[#F2D27A] tabular-nums">
                    {current.deltaLabel}
                  </span>
                </div>
              </div>

              <h3 className="mt-7 font-display font-bold text-2xl sm:text-3xl text-[#F5EFE0] leading-snug">
                {current.headline}
              </h3>

              <p className="mt-4 text-base text-[#D8D0C0] leading-relaxed max-w-[60ch]">
                {current.summary}
              </p>

              <ul className="mt-6 space-y-2.5">
                {current.methodPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-sm sm:text-base text-[#F5EFE0]"
                  >
                    <Check className="w-4 h-4 text-[#D4A843] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onSelectPlanAndScroll('pt-3-months', 'Body Transformation / 1-on-1 Coaching')
                  }
                  className="btn-gold px-7 py-3.5 rounded-full text-sm font-bold uppercase tracking-[0.06em] inline-flex items-center gap-2 cursor-pointer"
                >
                  Start Your Transformation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
