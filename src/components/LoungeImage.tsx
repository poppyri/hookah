import { useState } from 'react';

interface LoungeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function LoungeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: LoungeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-gutter-sm bg-gradient-to-br from-surface-container-low via-surface-container to-surface-container-lowest text-on-surface-variant p-gutter-lg text-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-headline-lg text-primary/70"
          aria-hidden="true"
        >
          local_fire_department
        </span>
        <span className="font-title text-title-md text-on-surface">
          {fallbackLabel || 'ПЕПЕЛ'}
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
