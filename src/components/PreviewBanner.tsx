import { Clock } from 'lucide-react';
import { pad2, type RemainingTime } from '../config/previewExpiry';

interface PreviewBannerProps {
  remaining: RemainingTime;
}

export function PreviewBanner({ remaining }: PreviewBannerProps) {
  const isUrgent = remaining.days === 0;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-0 inset-x-0 z-[60] h-10 bg-[#15130F]/95 backdrop-blur-md border-b border-[#D4A843]/45 px-3 sm:px-6 flex items-center justify-center gap-2.5 sm:gap-4"
    >
      <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-[#F5EFE0] truncate">
        <Clock
          className={`w-3.5 h-3.5 shrink-0 ${
            isUrgent ? 'text-[#F2D27A]' : 'text-[#D4A843]'
          }`}
        />
        <span className="hidden sm:inline">
          Private Preview for Strong Physique Fitness Pro — Expires in
        </span>
        <span className="sm:hidden">Preview Expires In</span>
      </div>

      <div
        className={`px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-condensed font-bold tracking-[0.06em] tabular-nums shrink-0 border ${
          isUrgent
            ? 'bg-[#D4A843] text-[#070707] border-[#F2D27A]'
            : 'bg-[#070707] text-[#F2D27A] border-[#D4A843]/50'
        }`}
      >
        {pad2(remaining.days)}d {pad2(remaining.hours)}h{' '}
        {pad2(remaining.minutes)}m {pad2(remaining.seconds)}s
      </div>
    </div>
  );
}
