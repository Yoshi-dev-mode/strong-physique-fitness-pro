import { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { GYM_INFO, PRICING_PLANS } from '../data/gymData';

interface InquiryAndLocationSectionProps {
  selectedPlanId: string;
  onPlanChange: (planId: string) => void;
  selectedGoal: string;
  onGoalChange: (goal: string) => void;
}

const GOAL_OPTIONS = [
  'Walk-in Trial Session',
  'Fat Loss & Recomp',
  'Muscle & Strength',
  'Beginner Foundation',
  'Senior / Functional',
  '1-on-1 Personal Training',
  '1-on-1 Personal Training (3 Months)',
  'Body Transformation / 1-on-1 Coaching',
];

const TIME_SLOTS = [
  'Morning (6:30 AM – 10:30 AM)',
  'Midday (11:00 AM – 3:00 PM)',
  'Afternoon / Peak (3:30 PM – 6:30 PM)',
  'Evening (7:00 PM – 9:30 PM)',
  'Flexible / Any Mon–Sat slot',
];

export function InquiryAndLocationSection({
  selectedPlanId,
  onPlanChange,
  selectedGoal,
  onGoalChange,
}: InquiryAndLocationSectionProps) {
  const [name, setName] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [copied, setCopied] = useState(false);

  const activePlan =
    PRICING_PLANS.find((plan) => plan.id === selectedPlanId) ?? PRICING_PLANS[0];

  const generatedMessage = useMemo(() => {
    const cleanName = name.trim() || 'a future SPF member';
    const promoBonus =
      activePlan.badge && activePlan.badge.toLowerCase().includes('free')
        ? ` [${activePlan.badge}]`
        : '';
    return `Hi Strong Physique Fitness Pro! I'm ${cleanName}. I'd like to inquire about the ${activePlan.name} (${activePlan.priceFormatted} / ${activePlan.period}${promoBonus}). My goal is ${selectedGoal}, and my preferred training time is ${preferredTime}. Are you available to confirm my visit at Illustre Ave., Lemery?`;
  }, [name, activePlan, selectedGoal, preferredTime]);

  const messengerHref = `${GYM_INFO.messengerBaseUrl}?text=${encodeURIComponent(
    generatedMessage
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const mapEmbedUrl =
    'https://maps.google.com/maps?q=Strong+Physique+Fitness+Gym,+Lemery,+Batangas&t=&z=18&ie=UTF8&iwloc=B&output=embed';
  const mapDirectionsUrl =
    'https://www.google.com/maps/search/?api=1&query=Strong+Physique+Fitness+Gym,+Lemery,+Batangas';

  return (
    <section
      id="visit"
      className="py-24 sm:py-28 bg-[#070707] border-t border-[#D4A843]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Hybrid Quick-Inquiry Messenger Form */}
        <div
          id="inquiry"
          className="lg:col-span-6 scroll-mt-28 bg-[#15130F] border border-[#D4A843]/35 rounded-2xl p-6 sm:p-9"
        >
          <h2 className="font-display font-bold uppercase text-2xl sm:text-4xl text-[#F5EFE0] tracking-[-0.02em] leading-[1.1]">
            Start Your First Session
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B5AA96] leading-relaxed">
            Pick your plan and preferred schedule. We’ll prepare your message so you can send it straight to Coach Jerrald on Facebook Messenger — or call us directly.
          </p>

          <form
            className="mt-7 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(messengerHref, '_blank', 'noopener,noreferrer');
            }}
          >
            <div>
              <label
                htmlFor="spf-name"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2D27A] mb-2"
              >
                Your Name
              </label>
              <input
                id="spf-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Juan Dela Cruz"
                className="w-full px-4 py-3 rounded-lg bg-[#0E0D0B] border border-[#D4A843]/28 text-[#F5EFE0] placeholder:text-[#7D7463] focus:border-[#F2D27A] focus:outline-none text-sm sm:text-base"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="spf-plan"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2D27A] mb-2"
                >
                  Selected Plan
                </label>
                <select
                  id="spf-plan"
                  value={selectedPlanId}
                  onChange={(e) => onPlanChange(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[#0E0D0B] border border-[#D4A843]/28 text-[#F5EFE0] focus:border-[#F2D27A] focus:outline-none text-sm"
                >
                  {PRICING_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} — {plan.priceFormatted}
                      {plan.badge && plan.badge.toLowerCase().includes('free')
                        ? ` (${plan.badge})`
                        : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="spf-goal"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2D27A] mb-2"
                >
                  Primary Goal
                </label>
                <select
                  id="spf-goal"
                  value={selectedGoal}
                  onChange={(e) => onGoalChange(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[#0E0D0B] border border-[#D4A843]/28 text-[#F5EFE0] focus:border-[#F2D27A] focus:outline-none text-sm"
                >
                  {GOAL_OPTIONS.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="spf-time"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#F2D27A] mb-2"
              >
                Preferred Training Time (Mon–Sat)
              </label>
              <select
                id="spf-time"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-[#0E0D0B] border border-[#D4A843]/28 text-[#F5EFE0] focus:border-[#F2D27A] focus:outline-none text-sm"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {/* Live Message Preview */}
            <div className="p-4 rounded-xl bg-[#070707] border border-[#D4A843]/20">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B5AA96]">
                  Pre-filled Messenger Preview
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2D27A] hover:text-[#F5EFE0] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy Message
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs sm:text-sm text-[#D8D0C0] leading-relaxed">
                {generatedMessage}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="submit"
                className="flex-1 btn-gold py-4 px-6 rounded-full text-sm font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Send via Messenger
              </button>
              <a
                href={GYM_INFO.phoneHref}
                className="px-6 py-4 rounded-full text-sm font-bold uppercase tracking-[0.06em] border border-[#D4A843]/45 text-[#F5EFE0] hover:bg-[#1B1813] hover:border-[#F2D27A] transition-colors inline-flex items-center justify-center gap-2 shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D4A843]" />
                {GYM_INFO.phoneDisplay}
              </a>
            </div>
          </form>
        </div>

        {/* Location & Visit Card */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h2 className="font-display font-bold uppercase text-2xl sm:text-4xl text-[#F5EFE0] tracking-[-0.02em] leading-[1.1]">
              Visit Downtown Lemery
            </h2>
            <p className="mt-3 text-base text-[#B5AA96] leading-relaxed">
              Easy to spot right above Asia United Bank (AUB) and Watsons along Illustre Avenue.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#D4A843]/30 bg-[#0E0D0B] aspect-[16/10]">
            <iframe
              title="Strong Physique Fitness Pro Location Map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[0.35] contrast-[1.08]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-[#0E0D0B] border border-[#D4A843]/22">
              <div className="flex items-center gap-2 text-[#F2D27A] font-semibold text-sm">
                <MapPin className="w-4 h-4" />
                Address
              </div>
              <p className="mt-2 text-sm text-[#F5EFE0] leading-relaxed">
                {GYM_INFO.addressLine1}
                <br />
                {GYM_INFO.addressLine2}
              </p>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#D4A843] hover:text-[#F2D27A]"
              >
                Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-5 rounded-xl bg-[#0E0D0B] border border-[#D4A843]/22">
              <div className="flex items-center gap-2 text-[#F2D27A] font-semibold text-sm">
                <Clock className="w-4 h-4" />
                Operating Hours
              </div>
              <p className="mt-2 text-sm text-[#F5EFE0] leading-relaxed tabular-nums">
                {GYM_INFO.hours.weekdays}
                <br />
                <span className="text-[#B5AA96]">{GYM_INFO.hours.sunday}</span>
              </p>
              <p className="mt-2 text-xs text-[#8E8472]">
                {GYM_INFO.hours.note}
              </p>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#0E0D0B] border border-[#D4A843]/22 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <a
                href={GYM_INFO.emailHref}
                className="inline-flex items-center gap-2 text-sm text-[#F5EFE0] hover:text-[#F2D27A] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4A843]" />
                {GYM_INFO.email}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.1em]">
              <a
                href={GYM_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-[#B5AA96] hover:text-[#F2D27A] transition-colors"
              >
                <svg
                  className="w-4 h-4 text-[#D4A843] group-hover:text-[#F2D27A] transition-colors shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94z" />
                </svg>
                Facebook
              </a>
              <a
                href={GYM_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-[#B5AA96] hover:text-[#F2D27A] transition-colors"
              >
                <svg
                  className="w-4 h-4 text-[#D4A843] group-hover:text-[#F2D27A] transition-colors shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                Instagram
              </a>
              <a
                href={GYM_INFO.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-[#B5AA96] hover:text-[#F2D27A] transition-colors"
              >
                <svg
                  className="w-4 h-4 text-[#D4A843] group-hover:text-[#F2D27A] transition-colors shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3 6.34 6.34 0 0 0 9.49 21.64a6.34 6.34 0 0 0 6.34-6.34V8.81a8.27 8.27 0 0 0 4.76 1.51V6.87a4.85 4.85 0 0 1-1-.18z" />
                </svg>
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
