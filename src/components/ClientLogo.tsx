import { useId } from 'react';
import type { BrandLogoKey } from '../data/content';

interface ClientLogoProps {
  brand: BrandLogoKey;
  tone?: 'dark' | 'light';
  className?: string;
}

const LOGO_ASSETS: Record<BrandLogoKey, { src: string; alt: string }> = {
  clay: {
    src: '/assets/aistudio/image_ace0c58e.png',
    alt: 'Clay Constructions',
  },
  mainworx: {
    src: '/assets/aistudio/image_b30c4d8c.png',
    alt: 'Mainworx — Remedial, Renovations & Repairs',
  },
  patriot: {
    src: '/assets/aistudio/image_91566bbd.png',
    alt: 'Patriot Tiling',
  },
  bruinstone: {
    src: '/assets/aistudio/image_a1e59214.png',
    alt: 'Bruinstone Construction',
  },
};

export function ClientLogo({
  brand,
  tone = 'dark',
  className = '',
}: ClientLogoProps) {
  const uid = useId().replace(/:/g, '');
  const filterId = `client-${brand}-${tone}-${uid}`;
  const asset = LOGO_ASSETS[brand];

  if (brand === 'clay') {
    // Original is white serif wordmark on dark charcoal-brown gradient.
    // Convert luminance to alpha and tint to deep navy (on light) or white (on dark).
    const matrix =
      tone === 'light'
        ? `
          0 0 0 0 1
          0 0 0 0 1
          0 0 0 0 1
          0.73 0.73 0.73 0 -0.68
        `
        : `
          0 0 0 0 0.039
          0 0 0 0 0.133
          0 0 0 0 0.306
          0.73 0.73 0.73 0 -0.68
        `;

    return (
      <span
        className={`relative block overflow-hidden aspect-[4.6/1] shrink-0 ${className}`}
      >
        <svg width="0" height="0" aria-hidden="true" className="absolute pointer-events-none">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values={matrix} />
            </filter>
          </defs>
        </svg>
        <img
          src={asset.src}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          style={{ filter: `url(#${filterId})` }}
          className="absolute left-[-29.8%] top-[-64.1%] w-[205%] max-w-none select-none pointer-events-none"
        />
      </span>
    );
  }

  if (brand === 'mainworx') {
    // Dark circular badge on white square background.
    // Clip cleanly to circle + key out white border fringe.
    return (
      <span
        className={`relative block overflow-hidden rounded-full aspect-square shrink-0 ${className}`}
      >
        <svg width="0" height="0" aria-hidden="true" className="absolute pointer-events-none">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  -1.2 -1.2 -1.2 0 3.35
                "
              />
            </filter>
          </defs>
        </svg>
        <img
          src={asset.src}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          style={{ filter: `url(#${filterId})` }}
          className="absolute left-[-10.9%] top-[-6%] w-[125%] max-w-none select-none pointer-events-none"
        />
      </span>
    );
  }

  if (brand === 'patriot') {
    // Navy & black emblem on off-white rectangle (247-249).
    // Key out near-white background & outer edge seamlessly.
    return (
      <span
        className={`relative block overflow-hidden aspect-[4.3/1] shrink-0 ${className}`}
      >
        <svg width="0" height="0" aria-hidden="true" className="absolute pointer-events-none">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  -1.6 -1.6 -1.6 0 4.25
                "
              />
            </filter>
          </defs>
        </svg>
        <img
          src={asset.src}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          style={{ filter: `url(#${filterId})` }}
          className="absolute left-[-9.1%] top-[-40.9%] w-[125%] max-w-none select-none pointer-events-none"
        />
      </span>
    );
  }

  // bruinstone: fine geometric bear crest & warm taupe typography on pure white.
  return (
    <span
      className={`relative block overflow-hidden aspect-square shrink-0 ${className}`}
    >
      <svg width="0" height="0" aria-hidden="true" className="absolute pointer-events-none">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
                1.05 0 0 0 -0.14
                0 1.05 0 0 -0.14
                0 0 1.05 0 -0.14
                -1.65 -1.65 -1.65 0 4.82
              "
            />
          </filter>
        </defs>
      </svg>
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        style={{ filter: `url(#${filterId})` }}
        className="absolute left-[-14.7%] top-[-7.8%] w-[140%] max-w-none select-none pointer-events-none"
      />
    </span>
  );
}
