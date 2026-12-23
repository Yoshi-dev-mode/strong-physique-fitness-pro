import { MessageCircle, Phone } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface FloatingMobileCTAProps {
  onSelectPlanAndScroll: (planId: string, goalLabel?: string) => void;
}

export function FloatingMobileCTA({
  onSelectPlanAndScroll,
}: FloatingMobileCTAProps) {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#070707]/95 backdrop-blur-md border-t border-[#D4A843]/30 px-4 py-3 flex items-center gap-3">
      <a
        href={GYM_INFO.phoneHref}
        className="flex-1 py-3 px-4 rounded-full border border-[#D4A843]/45 text-[#F5EFE0] text-xs font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2"
      >
        <Phone className="w-4 h-4 text-[#D4A843]" />
        Call Now
      </a>
      <button
        type="button"
        onClick={() => onSelectPlanAndScroll('walk-in', 'Walk-in Trial Session')}
        className="flex-[1.35] btn-gold py-3 px-4 rounded-full text-xs font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        ₱100 Trial / Inquire
      </button>
    </div>
  );
}
