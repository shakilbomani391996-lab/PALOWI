import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { activeCollection, upcomingCollections } from '../data/collections';
import { products } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';

export function CollectionsPage() {
  const { t } = useLanguage();

  useDocumentTitle(
    t(
      'Script Collection – PALOWI | Currently Available Release',
      'Script Collection – PALOWI | Toleo Linalopatikana Sasa'
    ),
    t(
      'Shop the Script Collection—the only PALOWI collection available right now. Heavyweight Palowi® script tees and matching fleece shorts sets.',
      'Nunua Script Collection — mkusanyiko pekee wa PALOWI unaopatikana sasa. T-sheti nzito na seti za bukta.'
    )
  );

  const scriptProducts = products.filter(
    (p) => p.collectionId === activeCollection.id
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20">
      {/* Header */}
      <div className="max-w-3xl pb-12 border-b border-[#e4e4e0]">
        <p className="text-xs font-medium text-[#826528]">
          {t('Currently Available Release · Dar es Salaam Studio', 'Toleo Linalopatikana Sasa · Studio ya Dar es Salaam')}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mt-3 tracking-tight text-balance">
          {activeCollection.name}
        </h1>
        <p className="text-base text-[#525252] mt-4 leading-relaxed">
          {t(
            activeCollection.description,
            'Mkusanyiko pekee wa PALOWI unaopatikana sasa. T-sheti nzito za pamba na seti za bukta zenye chapa asili ya Palowi® kutoka studio ya Dar es Salaam.'
          )}
        </p>
      </div>

      {/* Active Script Collection Editorial Showcase & 4-Photo Lookbook */}
      <section className="py-14 sm:py-16 space-y-12 border-b border-[#e4e4e0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="aspect-[3/4] lg:h-full bg-[#f7f7f5] border border-[#e4e4e0] overflow-hidden">
              <EditorialImage
                src={activeCollection.coverImage}
                alt={activeCollection.name}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-[#525252] tabular-nums">
                  {activeCollection.code}
                </span>
                <span aria-hidden="true" className="text-[#525252]">
                  ·
                </span>
                <span className="font-semibold text-[#0a0a0a]">
                  {t('Available Now', 'Linapatikana Sasa')}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                {t(activeCollection.tagline, 'Alama Asili ya Mtaa ya PALOWI.')}
              </h2>

              <p className="text-base text-[#525252] leading-relaxed">
                {t(
                  'Every piece currently in circulation belongs to the ',
                  'Kila vazi linalopatikana sasa ni sehemu ya '
                )}
                <strong className="text-[#0a0a0a]">Script Collection</strong>
                {t(
                  '. Featuring the signature sweeping Palowi® script across crisp Chalk White, Obsidian Black, and Heather Grey tees, plus coordinated fleece shorts sets.',
                  '. Ikiwa na nembo ya Palowi® kwenye t-sheti nyeupe, nyeusi, na kijivu pamoja na seti za bukta za pamba.'
                )}
              </p>

              <div className="py-4 border-y border-[#e4e4e0]">
                <p className="text-xs text-[#525252]">
                  {t(
                    `Release Status: ${activeCollection.editorialNote}`,
                    'Hali ya Toleo: Mkusanyiko Pekee Unaoendelea Sasa'
                  )}
                </p>
              </div>

              <div>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2.5 bg-[#0a0a0a] text-white text-xs font-medium px-7 py-4 hover:bg-neutral-800 transition-colors whitespace-nowrap"
                >
                  {t('Shop Script Collection', 'Nunua Script Collection')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Secondary Lookbook Mosaic */}
            {activeCollection.lookbookImages && (
              <div>
                <p className="text-xs font-medium text-[#525252] mb-3">
                  {t('Campaign Lookbook Frames', 'Picha za Muonekano wa Kampeni')}
                </p>
                <div className="grid grid-cols-4 gap-3">
                  {activeCollection.lookbookImages.map((img, idx) => (
                    <div
                      key={img}
                      className="aspect-[3/4] bg-[#f7f7f5] border border-[#e4e4e0] overflow-hidden"
                    >
                      <EditorialImage
                        src={img}
                        alt={`Script Collection campaign look ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* All Available Script Collection Pieces */}
        <div className="pt-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl font-bold">
              {t(`Available Pieces (${scriptProducts.length})`, `Bidhaa Zinazopatikana (${scriptProducts.length})`)}
            </h3>
            <Link
              to="/shop"
              className="text-xs font-medium text-[#0a0a0a] hover:underline underline-offset-4"
            >
              {t('Filter in Shop', 'Chuja Dukani')}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {scriptProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Roadmap Lines (Clearly marked Not Yet Released) */}
      <section id="upcoming-drops" className="pt-16 scroll-mt-20">
        <div className="max-w-2xl pb-8 border-b border-[#e4e4e0]">
          <p className="text-xs font-medium text-[#525252]">
            {t('Future Drops · Not Yet Available', 'Matoleo Yajayo · Bado Hayajatoka')}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1.5">
            {t('Upcoming Brand Bible Lines', 'Mikusanyiko Ijayo ya Mwongozo wa Chapa')}
          </h2>
          <p className="text-sm text-[#525252] mt-2 leading-relaxed">
            {t(
              'PALOWI releases in limited drops. While Script Collection is the only line available right now, these upcoming capsules are in creative development.',
              'PALOWI hutoa matoleo kwa uchache. Wakati Script Collection ndiyo pekee inayopatikana sasa, mikusanyiko hii ijayo inaandaliwa.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-8">
          {upcomingCollections.map((col) => (
            <div
              key={col.id}
              className="border border-[#e4e4e0] bg-[#f7f7f5] p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <p className="font-mono text-[11px] text-[#525252]">{col.code}</p>
                <h3 className="font-display text-lg font-bold text-[#0a0a0a]">
                  {col.name}
                </h3>
                <p className="text-xs text-[#525252] leading-relaxed">{col.tagline}</p>
              </div>
              <p className="text-[11px] font-medium text-[#826528] pt-2 border-t border-[#e4e4e0]">
                {t(col.status, 'Inakuja Hivi Karibuni')}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
