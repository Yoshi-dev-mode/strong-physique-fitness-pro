import { motion } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface HeroSectionProps {
  onSelectPlanAndScroll: (planId: string, goalLabel?: string) => void;
}

const STATS = [
  { value: GYM_INFO.yearsStrong, label: 'Years Strong in Lemery' },
  { value: GYM_INFO.coachYears, label: 'Years Coaching Experience' },
  { value: GYM_INFO.certCount, label: 'Verified Certifications' },
  { value: '₱100', label: 'Walk-in Trial Session' },
];

export function HeroSection({ onSelectPlanAndScroll }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 sm:pt-32 bg-[#070707] overflow-hidden"
    >
      {/* Full-bleed real Strong Physique Fitness Gym interior photograph */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/hero-real.png"
          alt="Inside Strong Physique Fitness Gym in Downtown Lemery with black rubber floor mats, dumbbells, cables, and power rack"
          className="w-full h-full object-cover object-center sm:object-[62%_56%] brightness-[0.72] contrast-[1.12] saturate-[0.78]"
        />
        {/* Warm obsidian-and-bronze tint to harmonize daylight ceiling with the gold brand palette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(16,12,6,0.42) 0%, rgba(212,168,67,0.10) 60%, rgba(7,7,7,0.48) 100%)',
          }}
        />
        {/* Directional obsidian scrim preserving clear view of the real gym floor on the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(7,7,7,0.96) 0%, rgba(7,7,7,0.88) 40%, rgba(7,7,7,0.56) 72%, rgba(7,7,7,0.48) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,7,7,0.72) 0%, rgba(7,7,7,0.22) 34%, rgba(7,7,7,0.34) 74%, rgba(7,7,7,0.98) 100%)',
          }}
        />
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0.01, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-display font-bold uppercase text-[#F5EFE0] text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] tracking-[-0.02em] [text-wrap:balance]">
            Earned, Not Given.
            <span className="block text-[#F2D27A] mt-2">
              Stronger Than Yesterday.
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#D8D0C0] font-normal max-w-[56ch] leading-relaxed">
            {GYM_INFO.tagline}.{' '}
            <span className="text-[#F5EFE0] font-medium">
              {GYM_INFO.motto}
            </span>
          </p>

          <p className="mt-3 text-sm sm:text-base text-[#B5AA96] max-w-[54ch] italic">
            “{GYM_INFO.priceHoldPromise}”
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectPlanAndScroll('walk-in', 'Walk-in Trial Session')}
              className="btn-gold px-7 py-4 rounded-full text-sm sm:text-base font-bold tracking-[0.06em] uppercase inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              Book ₱100 Trial Session
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#recommender"
              className="px-7 py-4 rounded-full text-sm sm:text-base font-semibold tracking-[0.06em] uppercase text-[#F5EFE0] border border-[#D4A843]/45 bg-[#0E0D0B]/70 hover:bg-[#15130F] hover:border-[#F2D27A] transition-colors inline-flex items-center justify-center gap-2"
            >
              Find Your Plan
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#B5AA96]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4A843] shrink-0" />
              2nd Level, AUB & Watsons — Illustre Ave., Lemery
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4A843] shrink-0" />
              Mon–Sat, 6:30 AM – 9:30 PM
            </span>
          </div>
        </motion.div>
      </div>

      {/* Architectural Stats Rail */}
      <div className="relative z-10 border-t border-[#D4A843]/22 bg-[#070707]/88 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#D4A843]/16">
          {STATS.map((item) => (
            <div key={item.label} className="py-5 sm:py-6 px-4 sm:px-6 first:pl-0 sm:first:pl-0">
              <div className="font-condensed font-bold text-3xl sm:text-4xl text-[#F2D27A] tabular-nums tracking-tight leading-none">
                {item.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm text-[#B5AA96] tracking-[0.04em]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
