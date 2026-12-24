import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { PREVIEW_EXPIRY_ENABLED } from '../config/previewExpiry';

interface NavbarProps {
  onSelectPlanAndScroll: (planId: string, goalLabel?: string) => void;
}

const NAV_LINKS = [
  { label: 'Programs', href: '#recommender' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Coach Jerrald', href: '#coach' },
  { label: 'Rates', href: '#rates' },
  { label: 'Location', href: '#visit' },
];

export function Navbar({ onSelectPlanAndScroll }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed ${PREVIEW_EXPIRY_ENABLED ? 'top-10' : 'top-0'} inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#070707]/95 backdrop-blur-md border-b border-[#D4A843]/25'
          : 'bg-gradient-to-b from-[#070707]/90 via-[#070707]/55 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-2"
          aria-label="Strong Physique Fitness Pro Home"
        >
          <img
            src="/images/spf-logo.jpg"
            alt="Strong Physique Fitness Pro Emblem"
            className="w-11 h-11 rounded-md object-cover border border-[#D4A843]/40 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold tracking-[0.08em] text-[15px] sm:text-base text-[#F2D27A] uppercase">
              Strong Physique
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-[#B5AA96] uppercase">
              Fitness
              <span className="font-script text-[16px] tracking-normal text-[#D4A843] lowercase first-letter:uppercase -mt-0.5">
                {GYM_INFO.brandSuffix}
              </span>
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-[0.08em] uppercase text-[#B5AA96] hover:text-[#F2D27A] transition-colors underline-offset-8 hover:underline decoration-[#D4A843]/60"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onSelectPlanAndScroll('walk-in', 'Walk-in Trial Session')}
            className="btn-gold px-5 py-2.5 rounded-full text-sm font-bold tracking-[0.06em] uppercase cursor-pointer"
          >
            Claim ₱100 Trial
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg text-[#F2D27A] border border-[#D4A843]/30 hover:bg-[#15130F] cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0E0D0B] border-b border-[#D4A843]/25 px-5 pt-3 pb-6">
          <nav className="flex flex-col divide-y divide-[#D4A843]/12" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-sm font-semibold tracking-[0.12em] uppercase text-[#F5EFE0] hover:text-[#F2D27A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onSelectPlanAndScroll('walk-in', 'Walk-in Trial Session');
            }}
            className="mt-4 w-full btn-gold py-3 rounded-full text-sm font-bold tracking-[0.08em] uppercase cursor-pointer"
          >
            Claim ₱100 Trial
          </button>
        </div>
      )}
    </header>
  );
}
