import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import type { Product } from '../data/products';
import { formatTZS } from '../utils/formatters';
import { EditorialImage } from './EditorialImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useLanguage();
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];

  const translatedNote = product.editionNote
    ? product.editionNote === 'Available Now'
      ? t('Available Now', 'Inapatikana Sasa')
      : product.editionNote === 'Full Set'
        ? t('Full Set', 'Seti Kamili')
        : product.editionNote
    : '';

  return (
    <article className="group flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-[3/4] bg-[#f7f7f5] border border-[#e4e4e0] overflow-hidden block"
      >
        <EditorialImage
          src={primaryImage}
          alt={product.name}
          className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
        />
        <EditorialImage
          src={secondaryImage}
          alt={`${product.name} alternate view`}
          className="w-full h-full object-cover absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 scale-[1.02]"
        />
      </Link>

      <div className="pt-3.5 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#525252]">
          <span className="truncate">
            {product.collectionName}
            {translatedNote ? ` · ${translatedNote}` : ''}
          </span>
          <div
            className="flex items-center gap-1.5 shrink-0"
            aria-label={t('Available colours', 'Rangi zinazopatikana')}
          >
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="w-2.5 h-2.5 rounded-full border border-[#0a0a0a]/30"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-display text-base font-semibold text-[#0a0a0a] group-hover:underline underline-offset-4 leading-snug"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between pt-0.5 gap-2">
          <span className="font-mono text-[15px] font-medium text-[#0a0a0a] tabular-nums">
            {formatTZS(product.priceTZS)}
          </span>
          <span className="text-xs text-[#525252] truncate">
            {product.sizes.join(' · ')}
          </span>
        </div>
      </div>
    </article>
  );
}
