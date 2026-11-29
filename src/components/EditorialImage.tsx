import { useState } from 'react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  grayscale?: boolean;
  loading?: 'lazy' | 'eager';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  grayscale = false,
  loading = 'lazy',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#f7f7f5] text-[#0a0a0a] border border-[#e4e4e0] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-xl font-bold tracking-[0.14em] uppercase">
          PALOWI
        </span>
        <span className="mt-1.5 font-mono text-[11px] text-[#525252]">
          Stay True, Stay You · Est. 2021
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${grayscale ? 'grayscale contrast-[1.08]' : ''} ${className}`}
    />
  );
}
