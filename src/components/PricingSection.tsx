import { ArrowRight, Calendar, Check, ShieldCheck } from 'lucide-react';
import { GYM_INFO, PRICING_PLANS } from '../data/gymData';

interface PricingSectionProps {
  onSelectPlanAndScroll: (planId: string, goalLabel?: string) => void;
}

export function PricingSection({ onSelectPlanAndScroll }: PricingSectionProps) {
  const shortPasses = PRICING_PLANS.filter((p) => p.tier === 'pass');
  const memberships = PRICING_PLANS.filter((p) => p.tier === 'membership');
  const coachingPlans = PRICING_PLANS.filter((p) => p.tier === 'coaching');

  return (
    <section
      id="rates"
      className="py-24 sm:py-28 bg-[#070707] border-t border-[#D4A843]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl text-[#F5EFE0] tracking-[-0.02em] leading-[1.08] [text-wrap:balance]">
              Honest Rates. Zero Price Hike.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#B5AA96] leading-relaxed">
              “{GYM_INFO.priceHoldPromise}”
            </p>
          </div>
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#D4A843]/14 border border-[#F2D27A]/55 text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-[#F2D27A] shrink-0 self-start lg:self-auto">
            <Calendar className="w-4 h-4 shrink-0" />
            Promo Valid Until {GYM_INFO.promoValidUntil} Only
          </div>
        </div>

        {/* Short Passes Strip */}
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {shortPasses.map((plan) => (
            <div
              key={plan.id}
              className="flex items-center justify-between gap-4 p-5 rounded-xl bg-[#0E0D0B] border border-[#D4A843]/20 hover:border-[#D4A843]/50 transition-colors"
            >
              <div>
                <h3 className="font-semibold text-base text-[#F5EFE0]">
                  {plan.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#B5AA96]">{plan.period}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="font-condensed font-bold text-3xl text-[#F2D27A] tabular-nums leading-none">
                  {plan.priceFormatted}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectPlanAndScroll(plan.id)}
                  className="px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.06em] border border-[#D4A843]/40 text-[#F5EFE0] hover:bg-[#D4A843] hover:text-[#070707] hover:border-[#D4A843] transition-colors cursor-pointer"
                >
                  Select
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Core Memberships Grid (4 cards: Monthly, 3 Months, 6 Months, 1 Year) */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {memberships.map((plan) => {
            const isPopular = plan.id === 'monthly';
            const isBestValue = plan.id === 'one-year';
            const isPromo = plan.id === 'six-months';
            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-6 flex flex-col justify-between border transition-colors ${
                  isBestValue
                    ? 'bg-[#15130F] border-[#F2D27A]/70'
                    : isPopular || isPromo
                      ? 'bg-[#15130F] border-[#D4A843]/45'
                      : 'bg-[#0E0D0B] border-[#D4A843]/22 hover:border-[#D4A843]/45'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[26px]">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B5AA96]">
                      {plan.period}
                    </span>
                    {plan.badge && (
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.08em] whitespace-nowrap ${
                          isBestValue
                            ? 'bg-[#F2D27A] text-[#070707]'
                            : 'bg-[#D4A843]/15 text-[#F2D27A] border border-[#D4A843]/40'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display font-bold text-xl text-[#F5EFE0] leading-snug">
                    {plan.name}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-condensed font-bold text-5xl text-[#F2D27A] tabular-nums leading-none">
                      {plan.priceFormatted}
                    </span>
                  </div>

                  {plan.savings && (
                    <p className="mt-2 text-xs font-semibold text-[#D4A843]">
                      {plan.savings}
                    </p>
                  )}

                  <p className="mt-3.5 text-sm text-[#B5AA96] leading-relaxed">
                    {plan.shortDesc}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-[#D4A843]/15 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#F5EFE0]"
                      >
                        <Check className="w-4 h-4 text-[#D4A843] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlanAndScroll(plan.id)}
                  className={`mt-7 w-full py-3.5 px-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                    isBestValue || isPopular
                      ? 'btn-gold'
                      : 'border border-[#D4A843]/45 text-[#F5EFE0] hover:bg-[#D4A843] hover:text-[#070707] hover:border-[#D4A843]'
                  }`}
                >
                  Choose {plan.id === 'monthly' ? 'Monthly' : plan.name}
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Consistency Lang! — Personal Training Packages */}
        <div className="mt-16 pt-12 border-t border-[#D4A843]/20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="font-display font-bold uppercase text-2xl sm:text-4xl text-[#F5EFE0] tracking-[-0.02em] leading-[1.1]">
                Consistency Lang! — Personal Training Packages
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#B5AA96] max-w-[60ch]">
                Direct 1-on-1 coaching with Coach Jerrald Matanguihan. Promo valid until{' '}
                <span className="text-[#F2D27A] font-semibold">
                  {GYM_INFO.promoValidUntil}
                </span>{' '}
                only.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#B5AA96] shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#D4A843]" />
              Payment-first, no hidden fees
            </div>
          </div>

          <div className="mt-8 grid lg:grid-cols-3 gap-6">
            {coachingPlans.map((plan) => {
              const isHighlighted = Boolean(plan.highlighted);
              const isFreeBonus =
                plan.badge?.includes('Free') || plan.badge?.includes('FREE');
              return (
                <div
                  key={plan.id}
                  className={`rounded-2xl p-7 flex flex-col justify-between border transition-colors ${
                    isHighlighted
                      ? 'bg-[#1B1813] border-[#F2D27A]/75'
                      : 'bg-[#15130F] border-[#D4A843]/40 hover:border-[#F2D27A]/65'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 min-h-[28px]">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B5AA96]">
                        1-on-1 Coaching
                      </span>
                      {plan.badge && (
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.08em] whitespace-nowrap ${
                            isFreeBonus
                              ? 'bg-[#F2D27A] text-[#070707]'
                              : 'bg-[#D4A843]/15 text-[#F2D27A] border border-[#D4A843]/40'
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-4 font-display font-bold text-2xl text-[#F5EFE0] leading-snug">
                      {plan.name}
                    </h4>

                    <div className="mt-4 flex items-baseline gap-2.5">
                      <span className="font-condensed font-bold text-5xl text-[#F2D27A] tabular-nums leading-none">
                        {plan.priceFormatted}
                      </span>
                      <span className="text-xs uppercase tracking-[0.08em] text-[#B5AA96]">
                        / {plan.period}
                      </span>
                    </div>

                    {plan.savings && (
                      <p className="mt-2 text-xs font-semibold text-[#D4A843]">
                        {plan.savings}
                      </p>
                    )}

                    <p className="mt-4 text-sm text-[#D8D0C0] leading-relaxed">
                      {plan.shortDesc}
                    </p>

                    <ul className="mt-6 pt-5 border-t border-[#D4A843]/18 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#F5EFE0]"
                        >
                          <Check className="w-4 h-4 text-[#F2D27A] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectPlanAndScroll(plan.id, '1-on-1 Personal Training')
                    }
                    className={`mt-8 w-full py-3.5 px-5 rounded-full text-sm font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                      isHighlighted || isFreeBonus
                        ? 'btn-gold'
                        : 'border border-[#D4A843]/50 text-[#F5EFE0] hover:bg-[#D4A843] hover:text-[#070707] hover:border-[#D4A843]'
                    }`}
                  >
                    Inquire {plan.period} PT
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
