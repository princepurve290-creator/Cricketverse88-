import { useState, useEffect } from 'react';
import { Film } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackVariant?: 'banner' | 'avatar' | 'thumb' | 'portrait';
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'CricketVerse88',
  fallbackVariant = 'thumb',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    if (fallbackVariant === 'avatar') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex items-center justify-center bg-primary text-on-primary font-headline font-extrabold select-none ${className}`}
        >
          <span className="text-sm tracking-tight">CV</span>
        </div>
      );
    }

    if (fallbackVariant === 'banner') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary via-primary-container to-secondary text-on-primary px-6 text-center ${className}`}
        >
          <span className="font-headline text-3xl sm:text-5xl font-extrabold tracking-tight">
            CricketVerse88
          </span>
          <span className="font-mono text-xs sm:text-sm text-on-primary-container">
            Multi-Genre Content Hub
          </span>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-surface-container-high text-on-surface-variant px-4 text-center ${className}`}
      >
        <Film className="w-6 h-6 text-primary/70" aria-hidden="true" />
        <span className="font-label text-xs text-on-surface-variant line-clamp-2">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
