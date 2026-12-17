import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function ImageWithFallback({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'SKINOLOGY visual'}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-champagne-beige via-warm-ivory to-soft-nude/60 text-primary p-4 text-center"
      >
        <Sparkles className="w-6 h-6 mb-2 opacity-70" aria-hidden="true" />
        {(fallbackLabel || alt) && (
          <span className="font-headline text-body-md text-deep-charcoal/80 max-w-[18ch] line-clamp-2">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
