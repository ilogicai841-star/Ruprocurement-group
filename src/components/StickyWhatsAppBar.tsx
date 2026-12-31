import { CalendarCheck, MessageCircle } from 'lucide-react';
import {
  BOOK_CALL_SHORT_LABEL,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_URL,
} from '../data/packages';

interface StickyWhatsAppBarProps {
  onBookCall: () => void;
}

export function StickyWhatsAppBar({ onBookCall }: StickyWhatsAppBarProps) {
  return (
    <>
      {/* Mobile sticky bottom action bar (52px tall — well under 15% cap with 56px navbar) */}
      <div
        aria-label="Quick contact actions"
        className="print:hidden fixed inset-x-0 bottom-0 z-30 flex sm:hidden items-center gap-2 border-t border-white/[0.14] bg-[#0A224E]/[0.97] px-3 py-2 backdrop-blur-md shadow-[0_-10px_28px_-14px_rgba(4,14,34,0.45)]"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      >
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1F9D55] px-3.5 text-[12.5px] font-semibold text-white hover:bg-[#1A8849] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>WhatsApp us</span>
        </a>
        <button
          type="button"
          onClick={onBookCall}
          className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-3.5 text-[12.5px] font-semibold text-[#0A224E] hover:bg-[#F2F4F8] transition-colors whitespace-nowrap cursor-pointer"
        >
          <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-[#2E5E8A]" aria-hidden="true" />
          <span>{BOOK_CALL_SHORT_LABEL}</span>
        </button>
      </div>

      {/* Desktop floating bottom-right WhatsApp button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${CONTACT_PHONE_DISPLAY})`}
        className="print:hidden fixed bottom-5 right-5 z-30 hidden sm:inline-flex h-11 items-center gap-2 rounded-full bg-[#0A224E] px-4 text-[12.5px] font-semibold text-white border border-white/15 shadow-[0_14px_30px_-14px_rgba(4,14,34,0.5)] hover:bg-[#12306A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-4 w-4 text-[#7EE2A8]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
