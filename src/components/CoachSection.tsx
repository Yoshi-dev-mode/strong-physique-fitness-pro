import { useState } from 'react';
import { Award, ChevronDown, ChevronUp, Quote } from 'lucide-react';
import { COACH_INFO } from '../data/gymData';

export function CoachSection() {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const visibleCerts = showAllCerts
    ? COACH_INFO.certifications
    : COACH_INFO.certifications.slice(0, 6);

  return (
    <section
      id="coach"
      className="py-24 sm:py-28 bg-[#0E0D0B] border-t border-[#D4A843]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Portrait */}
        <div className="lg:col-span-5 relative">
          <div className="rounded-2xl overflow-hidden border border-[#D4A843]/30 bg-[#070707] aspect-square">
            <img
              src="/images/coach-je-portrait.jpg"
              alt="Founder and Head Coach Jerrald Matanguihan at Strong Physique Fitness Gym"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#B5AA96]">
            <span>{COACH_INFO.role}</span>
            <span className="text-[#F2D27A] font-semibold">
              {COACH_INFO.experience}
            </span>
          </div>
        </div>

        {/* Details & Certifications */}
        <div className="lg:col-span-7">
          <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl text-[#F5EFE0] tracking-[-0.02em] leading-[1.08]">
            {COACH_INFO.name}
          </h2>
          <p className="mt-2 font-script text-3xl text-[#D4A843]">
            “{COACH_INFO.nickname}” — Strong Physique Fitness Pro
          </p>

          <blockquote className="mt-6 pl-5 border-l border-[#D4A843] text-lg sm:text-xl text-[#F5EFE0] leading-relaxed italic max-w-[58ch]">
            <Quote className="w-5 h-5 text-[#D4A843] mb-2 not-italic" />
            “{COACH_INFO.quote}”
          </blockquote>

          <p className="mt-6 text-base text-[#B5AA96] leading-relaxed max-w-[60ch]">
            {COACH_INFO.bio}
          </p>

          <div className="mt-9 pt-8 border-t border-[#D4A843]/20">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h3 className="font-display font-bold uppercase text-base sm:text-lg text-[#F2D27A] tracking-[0.06em] flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#D4A843]" />
                10 Verified Coaching Certifications
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {visibleCerts.map((cert) => (
                <div
                  key={cert}
                  className="px-4 py-3 rounded-lg bg-[#15130F] border border-[#D4A843]/20 text-sm text-[#F5EFE0] flex items-start gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843] mt-2 shrink-0" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowAllCerts((prev) => !prev)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2D27A] hover:text-[#F5EFE0] transition-colors cursor-pointer"
            >
              {showAllCerts ? (
                <>
                  Show fewer certifications <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  View all 10 certifications <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
