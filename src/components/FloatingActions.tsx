import { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { CAMPUS_CONTACT } from '../data/institutionsData.ts';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="w-11 h-11 rounded-full bg-[#102B50] text-white shadow-lg border border-white/20 flex items-center justify-center hover:bg-[#193d70] transition-colors focus-visible:outline-2 focus-visible:outline-[#E5B54A]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
      <a
        href={CAMPUS_CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact S.R.I. Educational Institutions on WhatsApp"
        className="w-11 h-11 rounded-full bg-[#16845B] text-white shadow-lg flex items-center justify-center hover:bg-[#126c4b] transition-colors focus-visible:outline-2 focus-visible:outline-[#102B50]"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}
