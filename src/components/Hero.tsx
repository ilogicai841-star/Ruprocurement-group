import { ArrowDown, ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { useRegion } from '../context/RegionContext';
import { CONTACT_EMAIL } from '../data/content';
import {
  AU_HERO_BENEFIT_COPY,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  UK_HERO_BENEFIT_COPY,
  WHATSAPP_URL,
} from '../data/packages';

interface HeroProps {
  onOpenBrief: () => void;
  onViewProof?: () => void;
}

export function Hero({ onOpenBrief, onViewProof }: HeroProps) {
  const { isUK } = useRegion();
  const copy = isUK ? UK_HERO_BENEFIT_COPY : AU_HERO_BENEFIT_COPY;

  const handleSecondaryScroll = () => {
    if (isUK) {
      document
        .getElementById('packages')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (onViewProof) {
      onViewProof();
      return;
    }
    document
      .getElementById('packages')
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
      className="relative flex min-h-[92svh] sm:min-h-[96svh] w-full flex-col justify-between gap-10 sm:gap-14 overflow-hidden bg-[#16191F]"
    >
      {/* Full-bleed monochrome architectural skyline background */}
      <img
        src="/assets/aistudio/image_2b7ad715.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center grayscale contrast-[1.12] brightness-[0.58] scale-[1.01] select-none"
      />

      {/* Dark scrim for strong foreground contrast across viewport sizes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0E17]/78 via-[#0A0E17]/58 to-[#0A0E17]/88"
      />

      {/* Generous top spacer giving clear separation below the fixed header/menu */}
      <div aria-hidden="true" className="h-[88px] sm:h-[112px] lg:h-[124px] shrink-0" />

      {/* Center focal anchor: Benefit headline + sub-headline + 15-min call & WhatsApp */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-5 sm:px-6 text-center">
        <p className="eyebrow-label text-[#9FC2E0] text-[10.5px] sm:text-[11px]">
          {isUK
            ? 'RU Procurement & Contract Solutions · UK'
            : 'RU Procurement & Contract Solutions · NSW'}
        </p>

        <h1
          className="font-display mt-4 max-w-3xl text-[clamp(2rem,4.6vw,3.55rem)] font-bold leading-[1.09] tracking-[-0.032em] text-white"
          style={{ textWrap: 'balance' }}
        >
          {copy.headline}
        </h1>

        <p
          className="mt-5 max-w-2xl text-[14.5px] sm:text-[16.5px] font-normal leading-[1.6] text-white/90"
          style={{ textWrap: 'balance' }}
        >
          {copy.subheadline}
        </p>

        {/* Primary conversion row: Book 15-min call + WhatsApp */}
        <div className="mt-8 flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenBrief}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 sm:px-7 py-2.5 text-[13px] sm:text-[13.5px] font-semibold text-[#0A224E] shadow-[0_14px_30px_-12px_rgba(4,14,34,0.5)] hover:bg-[#F2F4F8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA8CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0E17]"
          >
            <span>{copy.bookCallLabel}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2E5E8A]" aria-hidden="true" />
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-6 py-2.5 text-[13px] sm:text-[13.5px] font-semibold text-white hover:bg-[#1A8849] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EE2A8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0E17]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp us</span>
          </a>
        </div>

        {/* Direct phone, email, and scroll cue */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-[12.5px] text-white/85">
          <a
            href={CONTACT_PHONE_TEL}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[#9FC2E0]" aria-hidden="true" />
            <span>{CONTACT_PHONE_DISPLAY}</span>
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-white/30">
            &middot;
          </span>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
              isUK ? 'UK Tender Enquiry' : 'Australian Tender Enquiry'
            )}`}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-[#9FC2E0]" aria-hidden="true" />
            <span>{CONTACT_EMAIL}</span>
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-white/30">
            &middot;
          </span>
          <button
            type="button"
            onClick={handleSecondaryScroll}
            className="inline-flex items-center gap-1.5 font-medium text-[#CFE3F5] hover:text-white transition-colors cursor-pointer"
          >
            <span>{copy.proofCta}</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom calm positioning line */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-12 sm:pb-12 text-center">
        <p className="text-[12px] sm:text-[13px] font-normal leading-[1.6] tracking-[0.01em] text-white/75">
          {copy.tagline}
        </p>
      </div>
    </section>
  );
}
