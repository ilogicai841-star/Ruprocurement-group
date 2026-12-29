import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useRegion } from '../context/RegionContext';
import { UK_HERO_COPY } from '../data/ukContent';

interface HeroProps {
  onOpenBrief: () => void;
  onViewProof?: () => void;
}

export function Hero({ onOpenBrief, onViewProof }: HeroProps) {
  const { isUK } = useRegion();

  const handleViewProof = () => {
    if (onViewProof) {
      onViewProof();
      return;
    }
    document
      .getElementById('official-proofs')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      aria-label={
        isUK
          ? 'RU Procurement & Contract Solutions UK'
          : 'RU Procurement & Contract Solutions'
      }
      className="relative flex min-h-[92svh] sm:min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#16191F]"
    >
      {/* Full-bleed monochrome skyline background using attached image */}
      <img
        src="/assets/aistudio/image_2b7ad715.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center grayscale contrast-[1.12] brightness-[0.66] scale-[1.01] select-none"
      />

      {/* Measured editorial dark scrim for razor-sharp contrast top, center, and bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0E17]/70 via-[#0A0E17]/44 to-[#0A0E17]/84"
      />

      {/* Top spacer matching fixed navbar height */}
      <div aria-hidden="true" className="h-20 sm:h-24 shrink-0" />

      {/* Center focal anchor: crisp white RU lockup + clear conversion actions */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-6 text-center">
        <h1 className="sr-only">
          {isUK
            ? 'RU Procurement & Contract Solutions UK'
            : 'RU Procurement & Contract Solutions'}
        </h1>
        <BrandLogo
          tone="light"
          className="w-[min(74vw,320px)] sm:w-[min(50vw,375px)]"
        />

        <p
          className="mt-6 max-w-xl text-[13.5px] sm:text-[15px] font-normal leading-[1.6] text-white/90"
          style={{ textWrap: 'balance' }}
        >
          {isUK
            ? UK_HERO_COPY.subline
            : 'Tenders, NSW government panels, and commercial contracts built for construction, remedial, and specialist trade teams.'}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onOpenBrief}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-7 py-2.5 text-[13px] font-semibold text-[#0A224E] shadow-[0_14px_30px_-12px_rgba(4,14,34,0.5)] hover:bg-[#F2F4F8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA8CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0E17]"
          >
            <span>Submit a Brief</span>
            <ArrowUpRight className="h-4 w-4 text-[#2E5E8A]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleViewProof}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-2.5 text-[13px] font-semibold text-white backdrop-blur-sm hover:bg-white/18 hover:border-white/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA8CC]"
          >
            <span>{isUK ? UK_HERO_COPY.proofCta : 'View Official Proof'}</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Minimal single-line bottom tagline */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-9 sm:pb-12 text-center">
        <p className="text-[12px] sm:text-[13px] font-normal leading-[1.6] tracking-[0.012em] text-white/78 sm:whitespace-nowrap">
          {isUK
            ? UK_HERO_COPY.tagline
            : 'Strategic procurement, competitive tendering, and contract solutions—from brief to execution.'}
        </p>
      </div>
    </section>
  );
}
