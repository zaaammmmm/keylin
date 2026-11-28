import { useState } from 'react';

interface ArtworkImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackGradient?: string;
  iconName?: string;
}

export function ArtworkImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackGradient = 'from-emerald-900 via-green-950 to-neutral-900',
  iconName = 'graphic_eq',
}: ArtworkImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || 'Album artwork'}
        className={`flex items-center justify-center bg-gradient-to-br ${fallbackGradient} text-primary ${className}`}
      >
        <span className="material-symbols-outlined text-2xl material-fill opacity-85">
          {iconName}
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
