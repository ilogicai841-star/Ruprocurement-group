import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="print:hidden fixed bottom-[62px] right-4 sm:bottom-[72px] sm:right-5 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border hairline-border bg-white/95 text-[#0A224E] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2E5E8A] hover:text-[#2E5E8A] shadow-[0_8px_24px_-12px_rgba(10,34,78,0.22)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
    >
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
