import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { activeCollection } from '../data/collections';
import { categories, products, type Product } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ProductCard } from '../components/ProductCard';

const sizeOptions = ['All', 'S', 'M', 'L', 'XL', 'XXL'] as const;

export function ShopPage() {
  const { t } = useLanguage();

  useDocumentTitle(
    t(
      'Shop Script Collection – PALOWI | Tanzanian Streetwear',
      'Nunua Script Collection – PALOWI | Mavazi ya Mtaa Tanzania'
    ),
    t(
      'Shop the Script Collection—the currently available PALOWI release in Tanzanian Shillings (TZS). Heavyweight tees and matching fleece shorts sets.',
      'Nunua Script Collection — toleo linalopatikana la PALOWI kwa Shilingi za Kitanzania (TZS). T-sheti nzito na seti za bukta.'
    )
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<'All' | Product['category']>('All');
  const [selectedSize, setSelectedSize] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const nextParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== 'All' ||
    selectedSize !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSize('All');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSize =
        selectedSize === 'All' || product.sizes.includes(selectedSize);
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.collectionName.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query);

      return matchesCategory && matchesSize && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.priceTZS - b.priceTZS);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.priceTZS - a.priceTZS);
    }
    return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [searchQuery, selectedCategory, selectedSize, sortBy]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      {/* Header */}
      <div className="pb-10 border-b border-[#e4e4e0]">
        <p className="text-xs font-medium text-[#826528]">
          {t(
            `Active Collection · ${activeCollection.name} (Only Line Currently Available)`,
            `Mkusanyiko Unaoendelea · ${activeCollection.name} (Toleo Pekee Sasa)`
          )}
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-2">
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            {t('Shop Script Collection', 'Nunua Script Collection')}
          </h1>
          <p className="font-mono text-xs text-[#525252] tabular-nums">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1
              ? t('Piece Available', 'Kipande Kinapatikana')
              : t('Pieces Available', 'Vipande Vinapatikana')}{' '}
            · {t('Currency: TZS', 'Sarafu: TZS')}
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="py-8 space-y-6 border-b border-[#e4e4e0]">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#525252] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={t(
                'Search Script tees, black, grey, shorts sets...',
                'Tafuta t-sheti, nyeusi, kijivu, seti za bukta...'
              )}
              aria-label={t('Search products', 'Tafuta bidhaa')}
              className="w-full border border-[#e4e4e0] bg-[#f7f7f5]/60 pl-10 pr-9 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label={t('Clear search', 'Futa utafutaji')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#525252] hover:text-[#0a0a0a]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Size & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252] hover:text-[#0a0a0a] px-3 py-2.5 border border-[#e4e4e0] whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t('Reset', 'Weka Upya')}
              </button>
            )}

            <div className="flex items-center gap-2">
              <label htmlFor="size-filter" className="text-xs font-medium text-[#525252]">
                {t('Size:', 'Saizi:')}
              </label>
              <select
                id="size-filter"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="border border-[#e4e4e0] bg-white px-3 py-2.5 text-xs font-medium focus:outline-none focus:border-[#0a0a0a]"
              >
                {sizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size === 'All' ? t('All Sizes', 'Saizi Zote') : size}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#525252]" />
              <label htmlFor="sort-select" className="sr-only">
                {t('Sort products', 'Panga bidhaa')}
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                }
                className="border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:border-[#0a0a0a]"
              >
                <option value="featured">{t('Sort: Featured', 'Panga: Maarufu')}</option>
                <option value="price-asc">{t('Price: Low to High', 'Bei: Chini kwenda Juu')}</option>
                <option value="price-desc">{t('Price: High to Low', 'Bei: Juu kwenda Chini')}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Buttons + Active Collection Note */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#525252] mr-1">
              {t('Category:', 'Kundi:')}
            </span>
            {categories.map((cat) => {
              const catLabel =
                cat === 'All'
                  ? t('All', 'Zote')
                  : cat === 'Tees'
                    ? t('Tees', 'T-Sheti')
                    : t('Shorts & Sets', 'Bukta & Seti');
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-medium px-3.5 py-2 border transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                      : 'bg-white text-[#0a0a0a] border-[#e4e4e0] hover:border-[#0a0a0a]'
                  }`}
                >
                  {catLabel}
                </button>
              );
            })}
          </div>

          <Link
            to="/collections"
            className="text-xs text-[#525252] hover:text-[#0a0a0a] underline underline-offset-4"
          >
            {t(
              'View Script Collection Lookbook & Upcoming Drops',
              'Tazama Script Collection & Matoleo Yajayo'
            )}
          </Link>
        </div>
      </div>

      {/* Product Grid */}
      <div className="pt-10">
        {filteredProducts.length === 0 ? (
          <div className="border border-[#e4e4e0] bg-[#f7f7f5] py-16 px-6 text-center">
            <p className="font-display text-xl font-bold">
              {t('No matching pieces found', 'Hakuna bidhaa zilizopatikana')}
            </p>
            <p className="text-sm text-[#525252] mt-2">
              {t(
                'Try adjusting your search term or resetting the category filters.',
                'Jaribu kubadilisha neno la utafutaji au kuweka upya vichujio.'
              )}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3 hover:bg-neutral-800 transition-colors whitespace-nowrap"
            >
              {t('Reset All Filters', 'Weka Upya Vichujio Vyote')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
