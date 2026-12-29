import { useState } from 'react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  grayscale?: boolean;
  loading?: 'lazy' | 'eager';
}

const OPTIMIZED_WEBP_MAP: Record<string, string> = {
  '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png':
    '/assets/optimized/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.webp',
  '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png':
    '/assets/optimized/Palowi_Script_Urban_Portrait_944dd833.webp',
  '/assets/aistudio/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.jpeg':
    '/assets/optimized/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.webp',
  '/assets/aistudio/Gemini_Generated_Image_uq5gyguq5gyguq5g_161e58f6.jpeg':
    '/assets/optimized/Gemini_Generated_Image_uq5gyguq5gyguq5g_161e58f6.webp',
  '/assets/aistudio/Screenshot_20221012-221028_Instagram_5d590271.jpg':
    '/assets/optimized/Screenshot_20221012-221028_Instagram_5d590271.webp',
  '/src/assets/images/hero_palowi_editorial_1795925719377.jpg':
    '/assets/optimized/hero_palowi_editorial_1795925719377.webp',
  '/src/assets/images/life_frequency_white_tee_1795925720060.jpg':
    '/assets/optimized/life_frequency_white_tee_1795925720060.webp',
  '/src/assets/images/mrb_studio_jacket_1795925720285.jpg':
    '/assets/optimized/mrb_studio_jacket_1795925720285.webp',
  '/src/assets/images/palowi_canvas_tote_1795925720792.jpg':
    '/assets/optimized/palowi_canvas_tote_1795925720792.webp',
  '/src/assets/images/palowi_studio_cap_1795925721741.jpg':
    '/assets/optimized/palowi_studio_cap_1795925721741.webp',
  '/src/assets/images/script_black_hoodie_1795925720368.jpg':
    '/assets/optimized/script_black_hoodie_1795925720368.webp',
  '/src/assets/images/palowi_knowledge_archive_1798528224135.jpg':
    '/assets/optimized/palowi_knowledge_archive_1798528224135.webp',
  '/src/assets/images/palowi_media_cinema_1798528224031.jpg':
    '/assets/optimized/palowi_media_cinema_1798528224031.webp',
  '/src/assets/images/palowi_tech_sculpture_1798528223858.jpg':
    '/assets/optimized/palowi_tech_sculpture_1798528223858.webp',
  '/src/assets/images/palowi_foundation_space_1798528224676.jpg':
    '/assets/optimized/palowi_foundation_space_1798528224676.webp',
};

function isSafeImageSrc(src: string): boolean {
  if (src.startsWith('/') && !src.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(src);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function EditorialImage({
  src,
  alt,
  className = '',
  grayscale = false,
  loading = 'lazy',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src || !isSafeImageSrc(src)) {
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

  const webpSrc = OPTIMIZED_WEBP_MAP[src];

  return (
    <picture className="block w-full h-full">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${grayscale ? 'grayscale contrast-[1.08]' : ''} ${className}`}
      />
    </picture>
  );
}
