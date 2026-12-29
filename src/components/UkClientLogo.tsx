import type { UkBrandLogoKey } from '../data/ukContent';

interface UkClientLogoProps {
  brand: UkBrandLogoKey;
  compact?: boolean;
  className?: string;
}

const UK_LOGO_META: Record<
  UkBrandLogoKey,
  {
    src: string;
    alt: string;
    wrapperClass: string;
    compactSize: string;
    fullSize: string;
    imgClass: string;
  }
> = {
  buildwise: {
    src: '/assets/aistudio/image_5e07f29a.png',
    alt: 'Buildwise UK Construction Ltd',
    wrapperClass: 'aspect-[1.65/1] flex items-center justify-center',
    compactSize: 'h-[66px] sm:h-[74px]',
    fullSize: 'h-[116px] sm:h-[132px]',
    imgClass:
      'h-full w-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.08]',
  },
  rb: {
    src: '/assets/aistudio/image_1bcd6637.png',
    alt: 'RB Installations Ltd',
    wrapperClass: 'aspect-[2.4/1] flex items-center justify-center',
    compactSize: 'h-[54px] sm:h-[60px]',
    fullSize: 'h-[86px] sm:h-[98px]',
    imgClass:
      'h-full w-full object-contain mix-blend-multiply brightness-[1.04] contrast-[1.08]',
  },
  'new-vision': {
    src: '/assets/aistudio/image_4d37fc90.png',
    alt: 'New Vision Windows and Doors',
    wrapperClass: 'aspect-[2.75/1] flex items-center justify-center',
    compactSize: 'h-[50px] sm:h-[58px]',
    fullSize: 'h-[80px] sm:h-[92px]',
    imgClass: 'h-full w-full object-contain mix-blend-multiply',
  },
  'jt-plumbing': {
    src: '/assets/aistudio/image_1abd1bb9.png',
    alt: 'JT Plumbing and Property Services',
    wrapperClass: 'aspect-[2.85/1] flex items-center justify-center',
    compactSize: 'h-[52px] sm:h-[58px]',
    fullSize: 'h-[84px] sm:h-[94px]',
    imgClass:
      'h-full w-full object-contain mix-blend-multiply brightness-[1.05] contrast-[1.12]',
  },
  santoro: {
    src: '/assets/aistudio/image_f9ec4bed.png',
    alt: 'Santoro Property Services',
    wrapperClass: 'aspect-[2.45/1] flex items-center justify-center',
    compactSize: 'h-[56px] sm:h-[64px]',
    fullSize: 'h-[92px] sm:h-[104px]',
    imgClass:
      'h-full w-full object-contain mix-blend-multiply brightness-[1.05] contrast-[1.08]',
  },
  'cm-flooring': {
    src: '/assets/aistudio/image_eaab31d8.png',
    alt: 'C&M Carpets & Flooring',
    wrapperClass:
      'aspect-[1.68/1] flex items-center justify-center overflow-hidden rounded-lg bg-[#420F20] px-2.5 py-2 shadow-sm',
    compactSize: 'h-[62px] sm:h-[68px]',
    fullSize: 'h-[108px] sm:h-[122px]',
    imgClass: 'h-full w-full object-contain',
  },
  rmss: {
    src: '/assets/aistudio/image_28077b4d.png',
    alt: 'RMSS LTD',
    wrapperClass: 'aspect-[2.25/1] flex items-center justify-center',
    compactSize: 'h-[58px] sm:h-[66px]',
    fullSize: 'h-[96px] sm:h-[110px]',
    imgClass:
      'h-full w-full object-contain mix-blend-multiply brightness-[1.05] contrast-[1.1]',
  },
  tch: {
    src: '/assets/aistudio/image_c64c2eb9.png',
    alt: 'The Cleaning Hub (TCH) — Window Cleaning Supplies & Services',
    wrapperClass: 'aspect-square flex items-center justify-center overflow-hidden rounded-full',
    compactSize: 'h-[66px] sm:h-[72px]',
    fullSize: 'h-[118px] sm:h-[132px]',
    imgClass:
      'h-[110%] w-[110%] max-w-none object-contain object-center mix-blend-multiply brightness-[1.05] contrast-[1.06]',
  },
  aiko: {
    src: '/assets/aistudio/image_e83a71fb.png',
    alt: 'Aiko Bespoke Cleaning Company',
    wrapperClass: 'aspect-[2.75/1] flex items-center justify-center',
    compactSize: 'h-[54px] sm:h-[62px]',
    fullSize: 'h-[86px] sm:h-[98px]',
    imgClass:
      'h-full w-full object-contain mix-blend-multiply brightness-[1.05] contrast-[1.08]',
  },
};

export function UkClientLogo({
  brand,
  compact = false,
  className = '',
}: UkClientLogoProps) {
  const meta = UK_LOGO_META[brand];
  const sizeClass = compact ? meta.compactSize : meta.fullSize;

  return (
    <span
      className={`relative block shrink-0 max-w-full ${meta.wrapperClass} ${sizeClass} ${className}`}
    >
      <img
        src={meta.src}
        alt={meta.alt}
        referrerPolicy="no-referrer"
        className={`select-none pointer-events-none ${meta.imgClass}`}
      />
    </span>
  );
}
