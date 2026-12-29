import { useId, useState } from 'react';

interface BrandLogoProps {
  className?: string;
  tone?: 'dark' | 'light';
}

export function BrandLogo({
  className = 'w-[186px]',
  tone = 'dark',
}: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const filterId = useId().replace(/:/g, '');
  const activeFilterId =
    tone === 'light' ? `ru-white-${filterId}` : `ru-alpha-${filterId}`;

  if (imageFailed) {
    return (
      <span
        className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M3 6H12C14.8 6 16.5 7.4 16.5 9.8C16.5 11.7 15.3 13 13.5 13.5L17 20H13.6L10.5 14H6.5V20H3V6ZM6.5 11.2H11.4C12.5 11.2 13.1 10.7 13.1 9.8C13.1 8.9 12.5 8.5 11.4 8.5H6.5V11.2Z"
            fill={tone === 'light' ? '#FFFFFF' : '#0A224E'}
          />
          <path
            d="M18.5 6H21.8V14.5C21.8 16.5 22.8 17.5 24.4 17.5C25.2 17.5 25.8 17.2 26.2 16.8V20C25.6 20.3 24.8 20.5 23.8 20.5C20.5 20.5 18.5 18.4 18.5 14.7V6Z"
            fill={tone === 'light' ? '#FFFFFF' : '#0A224E'}
          />
          <path
            d="M2 22.5H11C13.6 24.2 18.6 24.2 22.4 22C24.5 20.8 25.8 19.2 26.4 17.5"
            stroke="#2E5E8A"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
        <span
          className={`font-display text-sm font-bold tracking-tight ${
            tone === 'light' ? 'text-white' : 'text-[#0A224E]'
          }`}
        >
          RU Procurement
        </span>
      </span>
    );
  }

  return (
    <span
      className={`relative block overflow-hidden aspect-[3.42/1] shrink-0 ${className}`}
    >
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="absolute pointer-events-none"
      >
        <defs>
          {tone === 'light' ? (
            <filter id={activeFilterId} colorInterpolationFilters="sRGB">
              {/* Remove white background to transparent alpha and convert ink to crisp white */}
              <feColorMatrix
                type="matrix"
                values="
                  0 0 0 0 1
                  0 0 0 0 1
                  0 0 0 0 1
                  -0.62 -0.62 -0.62 0 1.72
                "
              />
            </filter>
          ) : (
            <filter id={activeFilterId} colorInterpolationFilters="sRGB">
              {/* Preserve exact navy, black, and gold brand colors while keying out white background to transparent */}
              <feColorMatrix
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  -1.35 -1.35 -1.35 0 3.72
                "
              />
            </filter>
          )}
        </defs>
      </svg>
      <img
        src="/assets/aistudio/image_6bfc1365.png"
        alt="RU Procurement & Contract Solutions"
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        style={{ filter: `url(#${activeFilterId})` }}
        className="absolute left-1/2 top-1/2 w-[121%] max-w-none -translate-x-1/2 -translate-y-[49.6%] select-none pointer-events-none"
      />
    </span>
  );
}
