import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { SampleDocument } from '../data/content';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface SamplePdfModalProps {
  sample: SampleDocument | null;
  onClose: () => void;
}

export function SamplePdfModal({ sample, onClose }: SamplePdfModalProps) {
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sample) return;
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
  }, [sample, onClose]);

  useEffect(() => {
    if (!sample) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setPageNumber(1);
    setNumPages(sample.pages);
    setZoom(1);

    const loadingTask = pdfjsLib.getDocument({ url: sample.pdfUrl });
    loadingTask.promise
      .then((pdf) => {
        if (cancelled) {
          void loadingTask.destroy();
          return;
        }
        pdfDocRef.current = pdf;
        setNumPages(pdf.numPages);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setError('Preview unavailable in this browser. Use Open PDF or Download PDF.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
      renderTaskRef.current = null;
      pdfDocRef.current = null;
      void loadingTask.destroy();
    };
  }, [sample]);

  useEffect(() => {
    const pdf = pdfDocRef.current;
    const canvas = canvasRef.current;
    if (!sample || !pdf || !canvas || loading || error) return;

    let cancelled = false;
    renderTaskRef.current?.cancel();

    pdf
      .getPage(pageNumber)
      .then((page) => {
        if (cancelled) return;
        const containerWidth = scrollContainerRef.current
          ? Math.max(320, scrollContainerRef.current.clientWidth - 48)
          : 820;
        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min(containerWidth / baseViewport.width, 1.45);
        const scale = fitScale * zoom;
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });

        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.setTransform(outputScale, 0, 0, outputScale, 0, 0);

        const task = page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        });
        renderTaskRef.current = task;
        return task.promise;
      })
      .catch(() => {
        // Ignore cancelled renders when paging or zooming quickly
      });

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
    };
  }, [sample, pageNumber, zoom, loading, error]);

  if (!sample) return null;

  const totalPages = numPages || sample.pages;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-pdf-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#07193B]/78 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border hairline-border bg-white shadow-[0_32px_64px_-24px_rgba(7,25,59,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b hairline-border bg-[#F9F9FB] px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2E5E8A]">
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {sample.clientName} &middot; {sample.categoryLabel}
              </span>
            </p>
            <h2
              id="sample-pdf-modal-title"
              className="font-display mt-0.5 text-[15.5px] sm:text-[17px] font-bold tracking-[-0.015em] leading-[1.25] text-[#0A224E] truncate"
            >
              {sample.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={sample.pdfUrl}
              download
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0A224E] px-4 text-[12px] font-semibold text-white hover:bg-[#0D2B61] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
            >
              <Download className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <a
              href={sample.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border hairline-border bg-white px-3.5 text-[12px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] hover:text-[#2E5E8A] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Open PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close sample PDF viewer"
              className="flex h-9 w-9 items-center justify-center rounded-full border hairline-border bg-white text-[#0A224E] hover:border-[#2E5E8A] hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Viewer Canvas Area */}
        <div
          ref={scrollContainerRef}
          className="relative flex-1 overflow-auto bg-[#E2E5EB] p-4 sm:p-6"
        >
          {loading && (
            <div className="flex flex-col items-center justify-center py-12 text-[#525866]">
              <img
                src={sample.thumbnail}
                alt={`Cover preview of ${sample.title}`}
                className="max-w-[420px] w-full rounded border border-[#0A224E]/[0.1] bg-white shadow-md"
              />
              <p className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-medium text-[#0A224E]">
                <Loader2 className="h-4 w-4 animate-spin text-[#2E5E8A]" aria-hidden="true" />
                <span>Loading full PDF pages…</span>
              </p>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <img
                src={sample.thumbnail}
                alt={`Cover preview of ${sample.title}`}
                className="max-w-[420px] w-full rounded border border-[#0A224E]/[0.1] bg-white shadow-md"
              />
              <p className="mt-4 text-[13px] text-[#525866]">{error}</p>
            </div>
          )}

          {!loading && !error && (
            <div className="flex justify-center">
              <canvas
                ref={canvasRef}
                className="block rounded-sm border border-[#0A224E]/[0.12] bg-white shadow-[0_14px_34px_-16px_rgba(10,34,78,0.3)]"
              />
            </div>
          )}
        </div>

        {/* Bottom Page & Zoom Controls */}
        <div className="flex items-center justify-between gap-3 border-t hairline-border bg-[#F9F9FB] px-4 py-2.5 sm:px-6 text-[12px] text-[#525866]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={pageNumber <= 1 || loading || Boolean(error)}
              onClick={() => {
                setPageNumber((p) => Math.max(1, p - 1));
                scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Previous page"
              className="flex h-8 w-8 items-center justify-center rounded border hairline-border bg-white text-[#0A224E] hover:border-[#2E5E8A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[92px] text-center font-medium text-[#111317] tabular-nums">
              Page {pageNumber} of {totalPages}
            </span>
            <button
              type="button"
              disabled={pageNumber >= totalPages || loading || Boolean(error)}
              onClick={() => {
                setPageNumber((p) => Math.min(totalPages, p + 1));
                scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Next page"
              className="flex h-8 w-8 items-center justify-center rounded border hairline-border bg-white text-[#0A224E] hover:border-[#2E5E8A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <span className="hidden md:inline text-[11.5px] text-[#525866]">
            {sample.dateLabel}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={zoom <= 0.75 || loading || Boolean(error)}
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
              aria-label="Zoom out"
              className="flex h-8 w-8 items-center justify-center rounded border hairline-border bg-white text-[#0A224E] hover:border-[#2E5E8A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[44px] text-center text-[11.5px] font-medium text-[#111317] tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              disabled={zoom >= 1.6 || loading || Boolean(error)}
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
              aria-label="Zoom in"
              className="flex h-8 w-8 items-center justify-center rounded border hairline-border bg-white text-[#0A224E] hover:border-[#2E5E8A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
