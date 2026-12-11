import { useState } from 'react';
import { Church } from 'lucide-react';

/**
 * ImageWithFallback Component
 * Displays an image with a smooth loading placeholder and gracefully falls back
 * to a styled sanctuary card if the image URL fails to load or is offline.
 */
export default function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  loading = 'lazy',
  decoding = 'async',
  fallbackLabel,
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-burgundy-dark via-charcoal to-burgundy text-gold/80 p-4 text-center ${fallbackClassName}`}
        role="img"
        aria-label={alt || 'Church sanctuary'}
      >
        <Church className="w-10 h-10 mb-2 opacity-80" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-[11px] uppercase tracking-wider font-semibold text-ivory/80">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {!isLoaded && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-ivory-dark via-ivory to-ivory-dark animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading={loading}
        decoding={decoding}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
      />
    </div>
  );
}

export { ImageWithFallback };
