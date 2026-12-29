import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { palowiDimensions, type PalowiDimension } from '../data/dimensions';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';

function localizeStatus(status: PalowiDimension['phaseStatus'], isSw: boolean): string {
  if (!isSw) return status;
  if (status === 'Active') return 'Inafanya Kazi';
  if (status === 'In Development') return 'Inaandaliwa';
  return 'Hati ya Msingi';
}

export function DimensionsIndexPage() {
  const { isSw, t } = useLanguage();

  useDocumentTitle(
    t(
      'Eight Dimensions – PALOWI® Digital Universe',
      'Nyanja Nane – PALOWI® Digital Universe'
    ),
    t(
      'Explore all eight dimensions of PALOWI®: Music, Fashion, Creative, Media, Knowledge, Technology, Culture, and Foundation.',
      'Gundua nyanja nane za PALOWI®: Muziki, Mitindo, Ubunifu, Vyombo vya Habari, Maarifa, Teknolojia, Utamaduni, na Msingi.'
    )
  );

  return (
    <div className="bg-white text-[#050506]">
      {/* Page Header */}
      <section className="border-b border-[#050506]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047ff]">
            {t('PALOWI® Digital Universe · Architecture', 'PALOWI® Digital Universe · Muundo')}
          </p>
          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1
              className="font-display font-bold tracking-tight leading-[0.96] text-balance max-w-3xl"
              style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.5rem)' }}
            >
              {t('Eight Dimensions. One Institution.', 'Nyanja Nane. Taasisi Moja.')}
            </h1>
            <p className="text-sm sm:text-base text-[#4a4a52] max-w-md leading-relaxed">
              {t(
                'Structured from Dar es Salaam for global longevity. Each dimension holds its own discipline while answering to Passion, Love, and Wisdom.',
                'Imejengwa kuanzia Dar es Salaam kwa uendelevu wa kimataifa. Kila nyanja ina taaluma yake huku ikiongozwa na Shauku, Upendo, na Hekima.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {palowiDimensions.map((dim) => (
            <Link
              key={dim.slug}
              to={`/dimensions/${dim.slug}`}
              className="group flex flex-col border-b border-[#e4e4e7] pb-8 transition-colors hover:border-[#050506]"
            >
              <div className="aspect-[16/10] bg-[#f5f5f7] border border-[#e4e4e7] overflow-hidden">
                <EditorialImage
                  src={dim.image}
                  alt={dim.imageAlt}
                  grayscale={dim.slug !== 'music' && dim.slug !== 'fashion'}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="pt-5 flex items-baseline justify-between gap-4 text-xs">
                <span className="font-mono tabular-nums text-[#0047ff] font-medium">
                  {dim.index} / 08
                </span>
                <span className="text-[#4a4a52]">
                  {dim.domain} · {localizeStatus(dim.phaseStatus, isSw)}
                </span>
              </div>

              <div className="mt-2.5 flex items-start justify-between gap-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#050506]">
                  {dim.title}
                </h2>
                <ArrowUpRight className="w-5 h-5 text-[#4a4a52] group-hover:text-[#0047ff] shrink-0 mt-1 transition-colors" />
              </div>

              <p className="mt-2 text-sm text-[#4a4a52] leading-relaxed max-w-xl">
                {dim.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Institutional CTA */}
      <section className="bg-[#050506] text-white border-t border-[#050506]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#5c8dff]">
              {t('Phase 1 Foundation · Open Dialogue', 'Awamu ya 1 · Mazungumzo Wazi')}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              {t('Ready to build inside any dimension?', 'Uko tayari kujenga ndani ya nyanja yoyote?')}
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#050506] text-xs font-medium px-7 py-4 hover:bg-[#f5f5f7] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
          >
            {t('Contact Studio Desk', 'Wasiliana na Studio')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
