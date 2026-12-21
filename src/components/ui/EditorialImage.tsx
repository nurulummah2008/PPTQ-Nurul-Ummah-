import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  labelFallback?: string;
}

/**
 * Komponen gambar editorial dengan fallback elegan (Zero-Broken-Image Policy).
 */
export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  labelFallback,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-[#F2F6F3] via-[#F8F6F1] to-[#EFEAE0] px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4E0D8] bg-white/80 text-[#0B4631]"
        >
          <BookOpen className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <span className="max-w-[220px] text-xs font-medium text-stone-600">
          {labelFallback || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F1EDE4] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
      />
    </div>
  );
}
