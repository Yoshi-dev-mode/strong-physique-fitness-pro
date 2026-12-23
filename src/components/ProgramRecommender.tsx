import { useState } from 'react';
import { ArrowRight, Check, Dumbbell, Flame, HeartHandshake, Shield } from 'lucide-react';
import {
  PRICING_PLANS,
  RECOMMENDER_GOALS,
  RECOMMENDER_STYLES,
  getRecommendation,
  type RecommenderGoalId,
  type RecommenderStyleId,
} from '../data/gymData';

interface ProgramRecommenderProps {
  onSelectPlanAndScroll: (planId: string, goalLabel?: string) => void;
}

const GOAL_ICONS: Record<RecommenderGoalId, typeof Flame> = {
  'fat-loss': Flame,
  muscle: Dumbbell,
  beginner: Shield,
  senior: HeartHandshake,
};

export function ProgramRecommender({ onSelectPlanAndScroll }: ProgramRecommenderProps) {
  const [selectedGoal, setSelectedGoal] = useState<RecommenderGoalId>('fat-loss');
  const [selectedStyle, setSelectedStyle] = useState<RecommenderStyleId>('self-guided');

  const rec = getRecommendation(selectedGoal, selectedStyle);
  const recommendedPlan =
    PRICING_PLANS.find((plan) => plan.id === rec.planId) ?? PRICING_PLANS[3];
  const goalObj = RECOMMENDER_GOALS.find((g) => g.id === selectedGoal);

  return (
    <section
      id="recommender"
      className="py-24 sm:py-28 bg-[#0E0D0B] border-t border-[#D4A843]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl text-[#F5EFE0] tracking-[-0.02em] leading-[1.08] [text-wrap:balance]">
            Find Your Best Training Plan
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#B5AA96] leading-relaxed">
            Tell us your goal and how you like to train. We’ll match you with the exact Strong Physique Fitness Pro plan and pre-fill your Messenger inquiry.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Interactive selectors */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#F2D27A] mb-4">
                Step 1 — Pick Your Primary Goal
              </h3>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {RECOMMENDER_GOALS.map((goal) => {
                  const Icon = GOAL_ICONS[goal.id];
                  const active = selectedGoal === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoal(goal.id)}
                      aria-pressed={active}
                      className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1B1813] border-[#F2D27A] text-[#F5EFE0]'
                          : 'bg-[#15130F] border-[#D4A843]/20 text-[#B5AA96] hover:border-[#D4A843]/50 hover:text-[#F5EFE0]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Icon
                          className={`w-5 h-5 ${
                            active ? 'text-[#F2D27A]' : 'text-[#8E8472]'
                          }`}
                        />
                        {active && (
                          <span className="w-5 h-5 rounded-full bg-[#D4A843] text-[#070707] inline-flex items-center justify-center">
                            <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                          </span>
                        )}
                      </div>
                      <div className="mt-3.5 font-semibold text-base text-[#F5EFE0]">
                        {goal.label}
                      </div>
                      <p className="mt-1.5 text-sm text-[#B5AA96] leading-snug">
                        {goal.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#F2D27A] mb-4">
                Step 2 — Choose Your Coaching Style
              </h3>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {RECOMMENDER_STYLES.map((style) => {
                  const active = selectedStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setSelectedStyle(style.id)}
                      aria-pressed={active}
                      className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1B1813] border-[#F2D27A] text-[#F5EFE0]'
                          : 'bg-[#15130F] border-[#D4A843]/20 text-[#B5AA96] hover:border-[#D4A843]/50 hover:text-[#F5EFE0]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-base text-[#F5EFE0]">
                          {style.label}
                        </span>
                        {active && (
                          <span className="w-5 h-5 rounded-full bg-[#D4A843] text-[#070707] inline-flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-[#B5AA96] leading-snug">
                        {style.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live matched plan output */}
          <div className="lg:col-span-5 bg-[#15130F] border border-[#D4A843]/45 rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-[0.1em] bg-[#D4A843]/15 text-[#F2D27A] border border-[#D4A843]/35">
                  Recommended Match
                </span>
                {recommendedPlan.savings && (
                  <span className="text-xs font-semibold text-[#D4A843]">
                    {recommendedPlan.savings}
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-display font-bold text-2xl sm:text-[1.7rem] text-[#F5EFE0] leading-tight">
                {recommendedPlan.name}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#F2D27A]">
                {rec.programTitle}
              </p>

              <div className="mt-6 flex items-baseline gap-2.5 pb-6 border-b border-[#D4A843]/18">
                <span className="font-condensed font-bold text-5xl text-[#F2D27A] tabular-nums leading-none">
                  {recommendedPlan.priceFormatted}
                </span>
                <span className="text-sm text-[#B5AA96] uppercase tracking-[0.06em]">
                  / {recommendedPlan.period}
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#D8D0C0] leading-relaxed">
                {rec.whyItFits}
              </p>

              <ul className="mt-5 space-y-2.5">
                {recommendedPlan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#F5EFE0]">
                    <Check className="w-4 h-4 text-[#D4A843] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-xs text-[#B5AA96] italic">
                {rec.bonusNote}
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() =>
                  onSelectPlanAndScroll(recommendedPlan.id, goalObj?.label)
                }
                className="w-full btn-gold py-3.5 px-6 rounded-full text-sm font-bold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Lock This Plan & Message Us
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectPlanAndScroll('walk-in', goalObj?.label)
                }
                className="w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#B5AA96] hover:text-[#F2D27A] transition-colors cursor-pointer"
              >
                Or start with a ₱100 walk-in trial first
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
