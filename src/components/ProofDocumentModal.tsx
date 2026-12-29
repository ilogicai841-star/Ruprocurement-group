import { useEffect } from 'react';
import { FileCheck2, X } from 'lucide-react';
import type { OfficialProofDoc } from '../data/content';

interface ProofDocumentModalProps {
  proof: OfficialProofDoc | null;
  onClose: () => void;
}

export function ProofDocumentModal({ proof, onClose }: ProofDocumentModalProps) {
  useEffect(() => {
    if (!proof) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [proof, onClose]);

  if (!proof) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="proof-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07193B]/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border hairline-border bg-white shadow-[0_32px_64px_-24px_rgba(7,25,59,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 border-b hairline-border bg-[#F9F9FB] px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <p className="eyebrow-label flex items-center gap-1.5 text-[10px] text-[#2E5E8A]">
              <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{proof.authority}</span>
            </p>
            <h2
              id="proof-modal-title"
              className="font-display mt-1.5 text-[17px] sm:text-[20px] font-bold tracking-[-0.02em] leading-[1.25] text-[#0A224E]"
            >
              {proof.title}
            </h2>
            <p className="mt-1 text-[12.5px] text-[#525866]">
              <span className="font-medium text-[#111317]">{proof.client}</span>
              <span aria-hidden="true" className="mx-2 text-[#2E5E8A]">
                &middot;
              </span>
              <span>{proof.reference}</span>
              <span aria-hidden="true" className="mx-2 text-[#2E5E8A]">
                &middot;
              </span>
              <span>{proof.dateLabel}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close official document viewer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border hairline-border bg-white text-[#0A224E] hover:border-[#2E5E8A] hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Document Canvas */}
        <div className="overflow-y-auto bg-[#ECEDF0] p-4 sm:p-7">
          <div className="mx-auto max-w-[600px] overflow-hidden rounded-lg border border-[#0A224E]/[0.1] bg-white shadow-[0_16px_40px_-20px_rgba(10,34,78,0.22)]">
            <img
              src={proof.image}
              alt={proof.alt}
              className="block h-auto w-full"
            />
          </div>
          <p className="mx-auto mt-4 max-w-[600px] text-center text-[12.5px] leading-[1.6] text-[#525866]">
            {proof.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
