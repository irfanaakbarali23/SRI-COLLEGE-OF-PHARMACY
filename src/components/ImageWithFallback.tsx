import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  illustrativeLabel?: string;
  showCaptionBadge?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  className = 'w-full h-full object-cover',
  illustrativeLabel,
  showCaptionBadge = false,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full min-h-[180px] bg-gradient-to-br from-[#102B50] via-[#173b6c] to-[#16845B] flex flex-col items-center justify-center p-6 text-center text-white">
        <Building2 className="w-9 h-9 text-[#E5B54A] mb-2" aria-hidden="true" />
        <p className="text-xs font-medium tracking-wide text-white/90 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
      {showCaptionBadge && illustrativeLabel && (
        <span className="absolute bottom-2 right-2 bg-[#102B50]/85 text-white text-[11px] px-2.5 py-1 rounded">
          {illustrativeLabel}
        </span>
      )}
    </div>
  );
}
