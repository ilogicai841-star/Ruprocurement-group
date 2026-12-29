import { FileText } from 'lucide-react';
import type { SampleDocument } from '../data/content';

interface SampleDocCardProps {
  doc: SampleDocument;
  onOpen: (id: string) => void;
  showClient?: boolean;
  compact?: boolean;
}

export function SampleDocCard({
  doc,
  onOpen,
  showClient = false,
  compact = false,
}: SampleDocCardProps) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => onOpen(doc.id)}
        className="group flex items-center gap-3 rounded-[12px] border hairline-border bg-[#F6F7F9] p-2.5 text-left transition-colors hover:border-[#2E5E8A]/70 hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
      >
        <div className="flex h-[78px] w-[56px] shrink-0 items-center justify-center overflow-hidden rounded border border-[#0A224E]/[0.1] bg-white shadow-[0_6px_14px_-8px_rgba(10,34,78,0.22)]">
          <img
            src={doc.thumbnail}
            alt={`Cover page of ${doc.title} for ${doc.clientName}`}
            loading="lazy"
            className={
              doc.orientation === 'landscape'
                ? 'w-full h-auto object-contain'
                : 'h-full w-full object-cover object-top'
            }
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-semibold leading-[1.3] text-[#0A224E] group-hover:text-[#2E5E8A] transition-colors line-clamp-2">
            {doc.shortTitle}
          </p>
          <p className="mt-1 text-[10.5px] text-[#525866] truncate">
            {doc.categoryLabel}
          </p>
          <p className="mt-0.5 text-[10.5px] text-[#525866]/80 tabular-nums">
            {doc.pages} pp &middot; {doc.dateLabel}
          </p>
        </div>
      </button>
    );
  }

  const isLandscape = doc.orientation === 'landscape';

  return (
    <button
      type="button"
      onClick={() => onOpen(doc.id)}
      aria-label={`Preview ${doc.title} (${doc.clientName})`}
      className="group flex flex-col overflow-hidden rounded-[14px] border hairline-border bg-[#F6F7F9] text-left transition-colors hover:border-[#2E5E8A]/75 hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
    >
      <div
        className={`w-full flex-1 bg-[#ECEEF2] px-4 ${
          isLandscape
            ? 'flex items-center justify-center py-4'
            : 'flex items-end justify-center pt-4 pb-0'
        }`}
      >
        <div
          className={
            isLandscape
              ? 'w-full overflow-hidden rounded border border-[#0A224E]/[0.1] bg-white shadow-[0_10px_24px_-14px_rgba(10,34,78,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1'
              : 'w-full max-w-[220px] overflow-hidden rounded-t border border-b-0 border-[#0A224E]/[0.1] bg-white shadow-[0_10px_24px_-14px_rgba(10,34,78,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1'
          }
        >
          <img
            src={doc.thumbnail}
            alt={`Cover page of ${doc.title} for ${doc.clientName}`}
            loading="lazy"
            className={
              isLandscape
                ? 'block w-full aspect-[16/9] object-contain bg-white'
                : 'block w-full aspect-[1/1.414] object-cover object-top'
            }
          />
        </div>
      </div>

      <div className="flex shrink-0 flex-col justify-between bg-white border-t hairline-border px-4 py-3.5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#2E5E8A] truncate">
            {showClient ? doc.clientName : doc.categoryLabel}
          </p>
          <h4 className="font-display mt-1 text-[13.5px] font-bold leading-[1.28] tracking-[-0.015em] text-[#0A224E] group-hover:text-[#2E5E8A] transition-colors line-clamp-2">
            {doc.shortTitle}
          </h4>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t hairline-border pt-2.5 text-[11px] text-[#525866]">
          <span className="tabular-nums truncate">
            {doc.pages} pp &middot; {doc.dateLabel}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#0A224E] group-hover:text-[#2E5E8A] shrink-0">
            <FileText className="h-3 w-3 text-[#2E5E8A]" aria-hidden="true" />
            <span>PDF</span>
          </span>
        </div>
      </div>
    </button>
  );
}
