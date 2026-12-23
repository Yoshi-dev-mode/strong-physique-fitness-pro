import { GYM_INFO } from '../data/gymData';

export function Footer() {
  return (
    <footer className="bg-[#070707] border-t border-[#D4A843]/20 py-12 pb-28 sm:pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <img
            src="/images/spf-logo.jpg"
            alt="Strong Physique Fitness Pro Logo"
            className="w-12 h-12 rounded-md object-cover border border-[#D4A843]/35"
          />
          <div>
            <div className="font-display font-bold tracking-[0.08em] text-[#F2D27A] uppercase text-sm sm:text-base">
              {GYM_INFO.brandName}{' '}
              <span className="font-script text-lg text-[#D4A843] tracking-normal lowercase first-letter:uppercase ml-0.5">
                {GYM_INFO.brandSuffix}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#8E8472]">
              {GYM_INFO.addressLine1} • {GYM_INFO.addressLine2}
            </p>
          </div>
        </div>

        <div className="text-xs text-[#8E8472] space-y-1 md:text-right">
          <p className="text-[#B5AA96]">
            {GYM_INFO.hashtag} • {GYM_INFO.yearsStrong} Years Strong in Downtown Lemery
          </p>
          <p>
            © {new Date().getFullYear()} {GYM_INFO.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
