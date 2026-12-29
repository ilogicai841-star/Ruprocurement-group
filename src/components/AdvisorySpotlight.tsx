import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HOME_PILLARS, type NavRoute } from '../data/content';
import { useRegion } from '../context/RegionContext';
import { UK_HOME_PILLARS } from '../data/ukContent';

interface AdvisorySpotlightProps {
  onNavigate: (route: NavRoute, params?: Record<string, string>) => void;
}

export function AdvisorySpotlight({ onNavigate }: AdvisorySpotlightProps) {
  const { isUK } = useRegion();
  const pillars = isUK ? UK_HOME_PILLARS : HOME_PILLARS;
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = activeIndex < pillars.length ? activeIndex : 0;
  const active = pillars[safeIndex];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((idx + 1) % pillars.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((idx - 1 + pillars.length) % pillars.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(pillars.length - 1);
    }
  };

  return (
    <section
      aria-label="Core advisory pillars"
      className="border-t hairline-border bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Panoramic Architectural Photo Frame */}
        <div className="relative overflow-hidden bg-[#0A224E] aspect-[16/9] md:aspect-[21/9]">
          {pillars.map((pillar, idx) => {
            const isActive = idx === safeIndex;
            return (
              <img
                key={pillar.id}
                src={pillar.image}
                alt={pillar.imageAlt}
                aria-hidden={!isActive}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
                  pillar.id === 'tender-strategy'
                    ? 'object-[50%_72%] grayscale-[35%] contrast-[1.06]'
                    : 'object-center'
                } ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              />
            );
          })}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A224E]/75 via-[#0A224E]/15 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 px-5 pb-5 sm:px-8 sm:pb-7">
            <div>
              <p className="eyebrow-label text-[10px] text-[#7EA8CC]">
                {active.eyebrow}
              </p>
              <p className="font-display mt-1 text-[14.5px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-white">
                {active.imageCaption}
              </p>
            </div>
            <span className="font-display text-[11px] font-medium text-white/75 tabular-nums">
              {active.index} / 0{pillars.length}
            </span>
          </div>
        </div>

        {/* 2-Column Hairline-Topped Interactive Pillar Switcher */}
        <div
          role="tablist"
          aria-label="Advisory focus areas"
          className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12"
        >
          {pillars.map((pillar, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                id={`pillar-tab-${pillar.id}`}
                aria-selected={isSelected}
                aria-controls={`pillar-panel-${pillar.id}`}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`group flex flex-col items-start border-t-2 pt-5 pb-2 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] ${
                  isSelected
                    ? 'border-[#0A224E]'
                    : 'border-[#0A224E]/[0.12] hover:border-[#2E5E8A]'
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className={`font-display text-[11px] font-semibold tabular-nums transition-colors ${
                      isSelected ? 'text-[#2E5E8A]' : 'text-[#525866]/70'
                    }`}
                  >
                    {pillar.index}
                  </span>
                  <span
                    className={`font-display text-[15.5px] sm:text-[17.5px] font-semibold tracking-[-0.02em] transition-colors ${
                      isSelected
                        ? 'text-[#0A224E]'
                        : 'text-[#525866] group-hover:text-[#0A224E]'
                    }`}
                  >
                    {pillar.label}
                  </span>
                </div>
                <p
                  className={`mt-2 text-[12.5px] leading-[1.58] transition-colors ${
                    isSelected ? 'text-[#525866]' : 'text-[#525866]/75'
                  }`}
                >
                  {pillar.headline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Detail Panel */}
        <div
          role="tabpanel"
          id={`pillar-panel-${active.id}`}
          aria-labelledby={`pillar-tab-${active.id}`}
          className="mt-8 border-t hairline-border pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start animate-fade-in"
          key={active.id}
        >
          <div className="lg:col-span-6">
            <p className="text-[13px] sm:text-[13.5px] leading-[1.65] text-[#111317]">
              {active.summary}
            </p>
            <button
              type="button"
              onClick={() => onNavigate(active.targetRoute, active.targetParams)}
              className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
            >
              <span>{active.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <ul className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 lg:gap-3 lg:border-l lg:border-[#0A224E]/[0.08] lg:pl-10">
            {active.highlights.map((item, i) => (
              <li
                key={item}
                className="flex items-baseline gap-2.5 text-[12px] text-[#525866]"
              >
                <span className="font-display text-[10.5px] font-semibold text-[#2E5E8A] tabular-nums shrink-0">
                  0{i + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
