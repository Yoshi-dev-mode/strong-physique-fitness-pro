import { CheckCircle2, Quote } from 'lucide-react';
import {
  FACILITY_HIGHLIGHTS,
  GYM_INFO,
  MEMBER_REVIEWS,
} from '../data/gymData';

export function CommunityAndReviews() {
  return (
    <section
      id="community"
      className="py-24 sm:py-28 bg-[#0E0D0B] border-t border-[#D4A843]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Studio floor visual split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-[#D4A843]/25 aspect-[4/3] bg-[#070707]">
              <img
                src="/images/gym-floor-real.png"
                alt="Coach Jerrald and the real #SPFFamily community inside Strong Physique Fitness Gym in Downtown Lemery"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl text-[#F5EFE0] tracking-[-0.02em] leading-[1.1]">
              Train With The {GYM_INFO.hashtag}
            </h2>
            <p className="mt-4 text-base text-[#B5AA96] leading-relaxed">
              More than iron and plates — a spotless, uncrowded 2nd-floor studio in Downtown Lemery where students, professionals, bodybuilders, and seniors push each other forward.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {FACILITY_HIGHLIGHTS.slice(0, 4).map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A843] shrink-0 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-[#F5EFE0]">
                      {item.title}
                    </div>
                    <p className="text-xs sm:text-sm text-[#B5AA96] leading-snug mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional studio details strip */}
        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          {FACILITY_HIGHLIGHTS.slice(4).map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-xl bg-[#15130F] border border-[#D4A843]/18 flex items-start gap-3.5"
            >
              <CheckCircle2 className="w-5 h-5 text-[#D4A843] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-[#F5EFE0]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#B5AA96] leading-snug">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Verbatim Member Reviews */}
        <div className="mt-20 pt-16 border-t border-[#D4A843]/18">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display font-bold uppercase text-2xl sm:text-4xl text-[#F5EFE0] tracking-[-0.02em]">
              What Members Say
            </h2>
            <a
              href={GYM_INFO.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-[#F2D27A] hover:underline underline-offset-4"
            >
              Read recommendations on Facebook →
            </a>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {MEMBER_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="p-7 rounded-2xl bg-[#15130F] border border-[#D4A843]/22 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-[#D4A843]/70" />
                  <p className="mt-4 text-base text-[#F5EFE0] leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>
                <figcaption className="mt-6 pt-5 border-t border-[#D4A843]/15">
                  <div className="font-semibold text-sm text-[#F2D27A]">
                    {review.author}
                  </div>
                  <div className="mt-0.5 text-xs text-[#8E8472]">
                    {review.date} • {review.highlight}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
