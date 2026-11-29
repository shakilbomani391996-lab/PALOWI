interface PalowiLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function PalowiLogo({ variant = 'dark', className = 'h-6 sm:h-7 w-auto' }: PalowiLogoProps) {
  const src =
    variant === 'light'
      ? '/assets/palowi-logo-white.png'
      : '/assets/palowi-logo.png';

  return (
    <img
      src={src}
      alt="PALOWI"
      className={`block object-contain select-none ${className}`}
      decoding="async"
    />
  );
}
