import { Lock } from 'lucide-react';

export function PreviewExpiredScreen() {
  return (
    <main className="min-h-screen bg-[#070707] text-[#F5EFE0] flex items-center justify-center px-5 py-12">
      <div className="max-w-md w-full text-center bg-[#15130F] border border-[#D4A843]/35 rounded-2xl p-8 sm:p-10">
        <img
          src="/images/spf-logo.jpg"
          alt="Strong Physique Fitness Pro Logo"
          className="w-16 h-16 rounded-lg object-cover border border-[#D4A843]/40 mx-auto"
        />

        <div className="mt-6 w-12 h-12 rounded-full bg-[#D4A843]/15 border border-[#D4A843]/40 flex items-center justify-center mx-auto">
          <Lock className="w-5 h-5 text-[#F2D27A]" />
        </div>

        <h1 className="mt-5 font-display font-bold uppercase text-2xl sm:text-3xl text-[#F2D27A] tracking-[0.02em] leading-snug">
          This Website Preview Has Expired
        </h1>

        <p className="mt-4 text-sm sm:text-base text-[#B5AA96] leading-relaxed">
          The 5-day private preview window for Strong Physique Fitness Pro has
          ended. This link is no longer available until activated.
        </p>

        <p className="mt-6 pt-5 border-t border-[#D4A843]/15 text-xs uppercase tracking-[0.12em] text-[#8E8472]">
          Expired December 29, 2026 • 8:21 AM PHT
        </p>
      </div>
    </main>
  );
}
