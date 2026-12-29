import { useLanguage } from '../context/LanguageContext';
import type { Product } from '../data/products';

interface GarmentBlueprintProps {
  garmentType?: 'tee' | 'hoodie' | 'jacket' | 'cap' | 'tote';
  product: Product;
}

export function GarmentBlueprint({
  garmentType = 'tee',
  product,
}: GarmentBlueprintProps) {
  const { t } = useLanguage();

  return (
    <div className="w-full h-full bg-[#f7f7f5] text-[#0a0a0a] flex flex-col justify-between p-6 sm:p-10 select-none">
      <div className="flex items-start justify-between gap-4 border-b border-[#0a0a0a]/15 pb-4">
        <div>
          <p className="font-mono text-xs text-[#525252]">
            {t('Technical Pattern Spec', 'Maelezo ya Kipimo cha Vazi')}
          </p>
          <p className="font-display text-base font-semibold mt-0.5">{product.name}</p>
        </div>
        <span className="font-mono text-xs tabular-nums text-[#525252] uppercase">
          {product.id}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center py-6">
        {garmentType === 'hoodie' && (
          <svg
            viewBox="0 0 280 260"
            className="w-full max-w-[260px] h-auto stroke-[#0a0a0a]"
            fill="none"
            strokeWidth="1.5"
            aria-label="Hoodie silhouette schematic"
          >
            <path d="M95 36 C112 18, 168 18, 185 36 L196 62 L248 92 L228 145 L202 132 L202 222 L78 222 L78 132 L52 145 L32 92 L84 62 Z" />
            <path d="M104 38 C118 66, 162 66, 176 38" strokeDasharray="3 3" />
            <rect x="96" y="150" width="88" height="44" />
            <line x1="78" y1="206" x2="202" y2="206" strokeDasharray="4 3" />
            <line x1="140" y1="62" x2="140" y2="222" strokeOpacity="0.25" strokeDasharray="2 4" />
          </svg>
        )}

        {garmentType === 'jacket' && (
          <svg
            viewBox="0 0 280 260"
            className="w-full max-w-[260px] h-auto stroke-[#0a0a0a]"
            fill="none"
            strokeWidth="1.5"
            aria-label="Jacket silhouette schematic"
          >
            <path d="M98 42 L140 58 L182 42 L198 62 L248 92 L228 150 L200 138 L200 222 L80 222 L80 138 L52 150 L32 92 L82 62 Z" />
            <path d="M98 42 L116 74 L140 58 L164 74 L182 42" />
            <line x1="140" y1="58" x2="140" y2="222" />
            <circle cx="140" cy="88" r="2.5" fill="#0a0a0a" />
            <circle cx="140" cy="126" r="2.5" fill="#0a0a0a" />
            <circle cx="140" cy="164" r="2.5" fill="#0a0a0a" />
            <circle cx="140" cy="202" r="2.5" fill="#0a0a0a" />
            <line x1="94" y1="144" x2="118" y2="184" />
            <line x1="186" y1="144" x2="162" y2="184" />
          </svg>
        )}

        {garmentType === 'cap' && (
          <svg
            viewBox="0 0 280 220"
            className="w-full max-w-[250px] h-auto stroke-[#0a0a0a]"
            fill="none"
            strokeWidth="1.5"
            aria-label="6-panel cap schematic"
          >
            <path d="M52 142 C52 74, 198 74, 204 142 Z" />
            <path d="M128 74 C104 94, 96 118, 96 142" strokeDasharray="3 3" />
            <path d="M128 74 C152 94, 160 118, 160 142" strokeDasharray="3 3" />
            <path d="M198 140 C236 140, 256 154, 248 164 C228 172, 186 158, 140 152 L52 142" />
            <circle cx="128" cy="70" r="3" fill="#0a0a0a" />
          </svg>
        )}

        {garmentType === 'tote' && (
          <svg
            viewBox="0 0 260 250"
            className="w-full max-w-[240px] h-auto stroke-[#0a0a0a]"
            fill="none"
            strokeWidth="1.5"
            aria-label="Heavy canvas tote schematic"
          >
            <path d="M92 92 C92 38, 168 38, 168 92" />
            <path d="M100 92 C100 48, 160 48, 160 92" strokeOpacity="0.45" />
            <rect x="56" y="92" width="148" height="128" />
            <line x1="56" y1="112" x2="204" y2="112" strokeDasharray="3 3" />
            <rect x="100" y="132" width="60" height="36" strokeOpacity="0.45" strokeDasharray="3 3" />
          </svg>
        )}

        {garmentType === 'tee' && (
          <svg
            viewBox="0 0 280 250"
            className="w-full max-w-[260px] h-auto stroke-[#0a0a0a]"
            fill="none"
            strokeWidth="1.5"
            aria-label="Boxy tee silhouette schematic"
          >
            <path d="M104 42 C116 62, 164 62, 176 42 L202 52 L248 94 L224 128 L198 106 L198 214 L82 214 L82 106 L56 128 L32 94 L78 52 Z" />
            <path d="M100 44 C114 70, 166 70, 180 44" />
            <line x1="82" y1="200" x2="198" y2="200" strokeDasharray="3 3" />
            <line x1="82" y1="130" x2="198" y2="130" strokeOpacity="0.25" strokeDasharray="2 4" />
          </svg>
        )}
      </div>

      <div className="border-t border-[#0a0a0a]/15 pt-4 flex items-center justify-between gap-4 text-xs">
        <span className="font-mono text-[#525252]">
          {t('PALOWI Woven Tag · Stay True, Stay You', 'Lebo ya PALOWI · Stay True, Stay You')}
        </span>
        <span className="font-mono tabular-nums text-[#0a0a0a]">
          {t('Est. 2021', 'Tangu 2021')}
        </span>
      </div>
    </div>
  );
}
