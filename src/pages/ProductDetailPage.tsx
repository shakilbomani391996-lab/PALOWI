import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
} from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { getProductBySlug, products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { buildSingleItemWhatsAppUrl, formatTZS } from '../utils/formatters';
import { EditorialImage } from '../components/EditorialImage';
import { GarmentBlueprint } from '../components/GarmentBlueprint';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { addItem, deliveryZoneId, setDeliveryZoneId, deliveryZone } = useCart();
  const { language, t } = useLanguage();

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [openSection, setOpenSection] = useState<'notes' | 'specs' | 'delivery' | null>('notes');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveSlideIndex(0);
      setSelectedSize(product.sizes.includes('L') ? 'L' : product.sizes[0]);
      setSelectedColor(product.colors[0].name);
      setQuantity(1);
      setAddedFeedback(false);
      setOpenSection('notes');
    }
    window.scrollTo(0, 0);
  }, [slug, product]);

  useDocumentTitle(
    product ? `${product.name} – PALOWI` : t('Product Not Found – PALOWI', 'Bidhaa Haijapatikana – PALOWI'),
    product ? product.shortDescription : t('PALOWI streetwear garment details.', 'Maelezo ya vazi la PALOWI.')
  );

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <p className="text-xs font-medium text-[#525252]">{t('Item Unavailable', 'Bidhaa Haipatikani')}</p>
        <h1 className="font-display text-3xl font-bold mt-3">
          {t('Garment not found in catalogue', 'Vazi halijapatikana kwenye orodha')}
        </h1>
        <Link
          to="/shop"
          className="inline-block mt-6 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3"
        >
          {t('Return to Shop', 'Rudi Dukani')}
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) =>
      a.collectionId === product.collectionId
        ? -1
        : b.collectionId === product.collectionId
          ? 1
          : 0
    )
    .slice(0, 4);

  const handleAddToBag = () => {
    addItem(product, selectedSize, selectedColor, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const localizedDeliveryLabel =
    deliveryZoneId === 'dar'
      ? t('Dar es Salaam', 'Dar es Salaam')
      : t('Outside Dar es Salaam', 'Nje ya Dar es Salaam');

  const whatsappDirectUrl = buildSingleItemWhatsAppUrl(
    product,
    selectedSize,
    selectedColor,
    quantity,
    {
      label: localizedDeliveryLabel,
      feeTZS: deliveryZone.feeTZS,
    },
    language
  );

  const activeSlide = product.gallery[activeSlideIndex] || product.gallery[0];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-[#525252] mb-8"
      >
        <Link to="/shop" className="hover:text-[#0a0a0a]">
          {t('Shop', 'Duka')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link to="/collections" className="hover:text-[#0a0a0a]">
          {product.collectionName}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-[#0a0a0a] truncate">{product.name}</span>
      </nav>

      {/* Main Product Grid: Sticky Gallery Left, Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Image Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[4/5] bg-[#f7f7f5] border border-[#e4e4e0] overflow-hidden relative">
            {activeSlide.type === 'blueprint' ? (
              <GarmentBlueprint
                garmentType={activeSlide.garmentType}
                product={product}
              />
            ) : (
              <EditorialImage
                src={activeSlide.src}
                alt={activeSlide.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-[#525252]">
            <span>{activeSlide.caption}</span>
            <span className="font-mono tabular-nums">
              0{activeSlideIndex + 1} / 0{product.gallery.length}
            </span>
          </div>

          {product.gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((slide, idx) => (
                <button
                  key={`${slide.caption}-${idx}`}
                  type="button"
                  onClick={() => setActiveSlideIndex(idx)}
                  aria-label={`View gallery slide ${idx + 1}: ${slide.caption}`}
                  className={`aspect-[4/5] bg-[#f7f7f5] overflow-hidden border transition-all ${
                    activeSlideIndex === idx
                      ? 'border-[#0a0a0a] ring-1 ring-[#0a0a0a]'
                      : 'border-[#e4e4e0] opacity-70 hover:opacity-100'
                  }`}
                >
                  {slide.type === 'blueprint' ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center">
                      <span className="font-mono text-[11px] font-medium text-[#0a0a0a]">
                        Pattern
                      </span>
                      <span className="font-mono text-[10px] text-[#525252] mt-0.5">
                        Spec
                      </span>
                    </div>
                  ) : (
                    <EditorialImage
                      src={slide.src}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col">
          <div className="pb-6 border-b border-[#e4e4e0] space-y-3">
            <p className="text-xs text-[#525252]">
              {product.collectionName}
              {product.editionNote
                ? ` · ${
                    product.editionNote === 'Available Now'
                      ? t('Available Now', 'Inapatikana Sasa')
                      : product.editionNote === 'Full Set'
                        ? t('Full Set', 'Seti Kamili')
                        : product.editionNote
                  }`
                : ''}
              {product.inStock ? ` · ${t('In Stock', 'Inapatikana')}` : ''}
            </p>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              {product.name}
            </h1>

            <p className="font-mono text-xl font-semibold text-[#0a0a0a] tabular-nums pt-1">
              {formatTZS(product.priceTZS)}
            </p>

            <p className="text-sm text-[#525252] leading-relaxed pt-1">
              {product.shortDescription}
            </p>
          </div>

          {/* Color Selector */}
          <div className="py-5 border-b border-[#e4e4e0]">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-medium text-[#525252]">{t('Colour', 'Rangi')}</span>
              <span className="font-medium text-[#0a0a0a]">{selectedColor}</span>
            </div>
            <div className="flex flex-wrap gap-3" role="group" aria-label={t('Select colour', 'Chagua rangi')}>
              {product.colors.map((color) => {
                const isSelected = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedColor(color.name)}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 border text-xs font-medium transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                        : 'border-[#e4e4e0] bg-white text-[#0a0a0a] hover:border-[#0a0a0a]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-neutral-400 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="py-5 border-b border-[#e4e4e0]">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-medium text-[#525252]">{t('Size', 'Saizi')}</span>
              <button
                type="button"
                onClick={() => setShowSizeGuide((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-medium text-[#0a0a0a] underline underline-offset-4"
              >
                <Ruler className="w-3.5 h-3.5" />
                {showSizeGuide
                  ? t('Hide Size Guide', 'Ficha Mwongozo wa Saizi')
                  : t('Size Guide', 'Mwongozo wa Saizi')}
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2" role="group" aria-label="Select size">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 font-mono text-xs border transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#0a0a0a] text-white border-[#0a0a0a] font-medium'
                        : 'bg-white text-[#0a0a0a] border-[#e4e4e0] hover:border-[#0a0a0a]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {showSizeGuide && (
              <div className="mt-4 p-4 bg-[#f7f7f5] border border-[#e4e4e0] text-xs space-y-2">
                <p className="font-medium text-[#0a0a0a]">
                  {t('PALOWI Boxy Streetwear Fit (cm)', 'Vipimo vya Mavazi ya PALOWI (cm)')}
                </p>
                <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[11px] tabular-nums text-[#525252]">
                  <span>{t('Size', 'Saizi')}</span>
                  <span>{t('Chest', 'Kifua')}</span>
                  <span>{t('Length', 'Urefu')}</span>
                  <span>S</span>
                  <span>112 cm</span>
                  <span>69 cm</span>
                  <span>M</span>
                  <span>118 cm</span>
                  <span>71 cm</span>
                  <span>L</span>
                  <span>124 cm</span>
                  <span>74 cm</span>
                  <span>XL</span>
                  <span>130 cm</span>
                  <span>77 cm</span>
                  <span>XXL</span>
                  <span>136 cm</span>
                  <span>80 cm</span>
                </div>
              </div>
            )}
          </div>

          {/* Quantity, Delivery Zone & Action Buttons */}
          <div className="py-6 space-y-5">
            <div className="flex items-center gap-4">
              <span className="text-xs font-medium text-[#525252]">{t('Quantity', 'Idadi')}</span>
              <div className="inline-flex items-center border border-[#e4e4e0]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label={t('Decrease quantity', 'Punguza idadi')}
                  className="p-2.5 hover:bg-[#f7f7f5] transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 font-mono text-xs font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label={t('Increase quantity', 'Ongeza idadi')}
                  className="p-2.5 hover:bg-[#f7f7f5] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2 text-xs">
                <span className="font-medium text-[#525252]">{t('Delivery Zone', 'Eneo la Usafirishaji')}</span>
                <span className="font-mono text-[#0a0a0a] tabular-nums">
                  +{formatTZS(deliveryZone.feeTZS)}
                </span>
              </div>
              <div
                className="grid grid-cols-2 gap-2"
                role="group"
                aria-label={t('Select delivery zone', 'Chagua eneo la usafirishaji')}
              >
                {brandConfig.deliveryZones.map((zone) => {
                  const isSelected = deliveryZoneId === zone.id;
                  const shortZoneLabel =
                    zone.id === 'dar'
                      ? t('Dar es Salaam', 'Dar es Salaam')
                      : t('Outside Dar', 'Nje ya Dar');
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setDeliveryZoneId(zone.id)}
                      className={`text-left px-3.5 py-2.5 border transition-colors ${
                        isSelected
                          ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                          : 'bg-white text-[#0a0a0a] border-[#e4e4e0] hover:border-[#0a0a0a]'
                      }`}
                    >
                      <span className="block text-xs font-medium">{shortZoneLabel}</span>
                      <span
                        className={`block font-mono text-[11px] tabular-nums mt-0.5 ${
                          isSelected ? 'text-neutral-300' : 'text-[#525252]'
                        }`}
                      >
                        {formatTZS(zone.feeTZS)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleAddToBag}
                className="flex items-center justify-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium py-4 px-5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" /> {t('Added to Bag', 'Imeongezwa Kwenye Mkoba')}
                  </>
                ) : (
                  t('Add to Bag', 'Weka Kwenye Mkoba')
                )}
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium py-4 px-5 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                {t('WhatsApp Order', 'Agiza WhatsApp')}
              </a>
            </div>
          </div>

          {/* Structured Accordion Specifications */}
          <div className="border-t border-[#e4e4e0] divide-y divide-[#e4e4e0]">
            <div>
              <button
                type="button"
                onClick={() => setOpenSection(openSection === 'notes' ? null : 'notes')}
                aria-expanded={openSection === 'notes'}
                className="w-full py-4 flex items-center justify-between text-left text-xs font-semibold text-[#0a0a0a]"
              >
                <span>{t('Editorial Notes', 'Maelezo ya Vazi')}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openSection === 'notes' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openSection === 'notes' && (
                <p className="pb-4 text-sm text-[#525252] leading-relaxed">
                  {product.description}
                </p>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenSection(openSection === 'specs' ? null : 'specs')}
                aria-expanded={openSection === 'specs'}
                className="w-full py-4 flex items-center justify-between text-left text-xs font-semibold text-[#0a0a0a]"
              >
                <span>{t('Fabric & Construction', 'Kitambaa na Ushonaji')}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openSection === 'specs' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openSection === 'specs' && (
                <ul className="pb-4 space-y-2 text-sm text-[#525252]">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#0a0a0a]">
                        —
                      </span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenSection(openSection === 'delivery' ? null : 'delivery')}
                aria-expanded={openSection === 'delivery'}
                className="w-full py-4 flex items-center justify-between text-left text-xs font-semibold text-[#0a0a0a]"
              >
                <span>{t('Delivery & Studio Confirmation', 'Usafirishaji & Uthibitisho wa Studio')}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openSection === 'delivery' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openSection === 'delivery' && (
                <p className="pb-4 text-sm text-[#525252] leading-relaxed">
                  {t(
                    'Every order is personally confirmed by the PALOWI studio via WhatsApp prior to dispatch. Delivery is ',
                    'Kila oda inathibitishwa moja kwa moja na studio ya PALOWI kupitia WhatsApp kabla ya kutumwa. Usafirishaji ni '
                  )}
                  <strong className="text-[#0a0a0a]">TSh 3,000</strong>{' '}
                  {t('around Dar es Salaam (same-day or next-day rider) and ', 'ndani ya Dar es Salaam (siku hiyohiyo au inayofuata) na ')}
                  <strong className="text-[#0a0a0a]">TSh 10,000</strong>{' '}
                  {t('outside Dar es Salaam via regional courier dispatch.', 'nje ya Dar es Salaam kupitia mabasi au wakala wa usafirishaji mikoani.')}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      <section className="mt-20 pt-14 border-t border-[#e4e4e0]">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            {t('Complete the Uniform', 'Kamilisha Muonekano')}
          </h2>
          <Link
            to="/shop"
            className="text-xs font-medium text-[#0a0a0a] hover:underline underline-offset-4 whitespace-nowrap"
          >
            {t('View All', 'Tazama Zote')}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
