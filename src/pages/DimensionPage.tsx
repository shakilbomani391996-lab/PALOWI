import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  getDimensionBySlug,
  palowiDimensions,
  type PalowiDimension,
} from '../data/dimensions';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { WaveformMark } from '../components/WaveformMark';

function localizeStatus(status: PalowiDimension['phaseStatus'], isSw: boolean): string {
  if (!isSw) return status;
  if (status === 'Active') return 'Inafanya Kazi';
  if (status === 'In Development') return 'Inaandaliwa';
  return 'Hati ya Msingi';
}

export function DimensionPage() {
  const { slug } = useParams();
  const { isSw, t } = useLanguage();
  const dimension = getDimensionBySlug(slug);

  useDocumentTitle(
    dimension
      ? `${dimension.title} – PALOWI® Digital Universe`
      : t('Dimension Not Found – PALOWI®', 'Nyanja Haijapatikana – PALOWI®'),
    dimension
      ? `${dimension.summary} ${dimension.tagline}`
      : t(
          'Explore the eight dimensions of PALOWI® Digital Universe.',
          'Gundua nyanja nane za PALOWI® Digital Universe.'
        )
  );

  if (!dimension) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-28 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047ff]">
          404 · PALOWI®
        </p>
        <h1 className="font-display text-4xl font-bold mt-3">
          {t('Dimension not found', 'Nyanja haijapatikana')}
        </h1>
        <p className="text-sm text-[#4a4a52] mt-4">
          {t(
            'Explore all eight official dimensions of the PALOWI Digital Universe.',
            'Gundua nyanja nane rasmi za PALOWI Digital Universe.'
          )}
        </p>
        <Link
          to="/dimensions"
          className="inline-flex items-center gap-2 mt-8 bg-[#050506] text-white text-xs font-medium px-6 py-3.5 hover:bg-neutral-800 transition-colors"
        >
          {t('View All Eight Dimensions', 'Tazama Nyanja Zote Nane')}{' '}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const currentIdx = palowiDimensions.findIndex((d) => d.slug === dimension.slug);
  const prevDimension =
    palowiDimensions[(currentIdx - 1 + palowiDimensions.length) % palowiDimensions.length];
  const nextDimension = palowiDimensions[(currentIdx + 1) % palowiDimensions.length];

  return (
    <article className="bg-white text-[#050506]">
      {/* Breadcrumb & Hero Header */}
      <section className="border-b border-[#050506]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
          <Link
            to="/dimensions"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#4a4a52] hover:text-[#050506] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('All Eight Dimensions', 'Nyanja Zote Nane')}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047ff] tabular-nums">
                {t('Dimension', 'Nyanja')} {dimension.index} / 08 ·{' '}
                {localizeStatus(dimension.phaseStatus, isSw)}
              </p>
              <h1
                className="font-display font-bold tracking-tight leading-[0.95] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)' }}
              >
                {dimension.title}
              </h1>
              <p className="text-lg sm:text-xl text-[#4a4a52] max-w-2xl leading-relaxed">
                {dimension.tagline}
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <WaveformMark className="w-56 h-9" strokeColor="#050506" accentColor="#0047ff" />
            </div>
          </div>
        </div>
      </section>

      {/* Framed Editorial Photograph */}
      <section className="border-b border-[#e4e4e7] bg-[#f5f5f7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
          <figure>
            <div className="aspect-[16/9] max-h-[640px] w-full bg-[#050506] border border-[#e4e4e7] overflow-hidden">
              <EditorialImage
                src={dimension.image}
                alt={dimension.imageAlt}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 font-mono text-xs text-[#4a4a52]">
              {dimension.figureCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Asymmetric Monograph Body + Metadata Rail */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Narrative Prose */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5 max-w-2xl text-base sm:text-[17px] leading-[1.8] text-[#1c1c20]">
              {dimension.editorialParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-8 border-t border-[#e4e4e7]">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#4a4a52] mb-6">
                {t('Core Disciplines', 'Taaluma Kuu')}
              </h2>
              <ul className="divide-y divide-[#e4e4e7] border-y border-[#e4e4e7]">
                {dimension.disciplines.map((item, idx) => (
                  <li
                    key={item}
                    className="py-4 flex items-baseline gap-5 text-sm sm:text-base text-[#050506]"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#0047ff]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Institutional Metadata Rail */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="border-t-2 border-[#050506] pt-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#4a4a52] mb-5">
                {t('Dimension Record', 'Kumbukumbu ya Nyanja')}
              </h2>
              <dl className="divide-y divide-[#e4e4e7] text-sm">
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#4a4a52]">{t('Index', 'Namba')}</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#050506]">
                    {dimension.index} / 08
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#4a4a52]">{t('Focus', 'Mwelekeo')}</dt>
                  <dd className="text-right font-medium text-[#050506]">
                    {dimension.domain}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#4a4a52]">{t('Phase 1 Status', 'Hali ya Awamu ya 1')}</dt>
                  <dd className="font-medium text-[#0047ff]">
                    {localizeStatus(dimension.phaseStatus, isSw)}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#4a4a52]">{t('Origin', 'Asili')}</dt>
                  <dd className="font-medium text-[#050506]">
                    Dar es Salaam, Tanzania
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#4a4a52]">{t('Established', 'Ilianzishwa')}</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#050506]">
                    2021
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border border-[#e4e4e7] bg-[#f5f5f7] p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#050506]">
                {t('Connected Destinations', 'Viungo Vinavyohusiana')}
              </h2>
              <div className="flex flex-col divide-y divide-[#e4e4e7]">
                {dimension.relatedLinks.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 inline-flex items-center justify-between gap-3 text-sm font-medium text-[#050506] hover:text-[#0047ff] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      to={link.to}
                      className="py-3 inline-flex items-center justify-between gap-3 text-sm font-medium text-[#050506] hover:text-[#0047ff] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </Link>
                  )
                )}
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#050506] text-white text-xs font-medium px-6 py-4 hover:bg-[#0047ff] transition-colors"
              >
                {t(`Collaborate on ${dimension.shortName}`, `Shirikiana kwenye ${dimension.title}`)}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Previous / Next Dimension Navigation */}
      <nav
        aria-label={t('Dimension navigation', 'Urambazaji wa nyanja')}
        className="border-t border-[#050506]/15 bg-[#f5f5f7]"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#050506]/15">
          <Link
            to={`/dimensions/${prevDimension.slug}`}
            className="group px-4 sm:px-6 lg:px-10 py-8 flex items-center gap-4 hover:bg-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#4a4a52] group-hover:text-[#0047ff] shrink-0 transition-colors" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4a4a52] tabular-nums">
                {t('Previous', 'Iliyopita')} · {prevDimension.index}
              </p>
              <p className="font-display text-lg font-bold text-[#050506] mt-0.5">
                {prevDimension.title}
              </p>
            </div>
          </Link>

          <Link
            to={`/dimensions/${nextDimension.slug}`}
            className="group px-4 sm:px-6 lg:px-10 py-8 flex items-center justify-end gap-4 text-right hover:bg-white transition-colors"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4a4a52] tabular-nums">
                {t('Next', 'Inayofuata')} · {nextDimension.index}
              </p>
              <p className="font-display text-lg font-bold text-[#050506] mt-0.5">
                {nextDimension.title}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#4a4a52] group-hover:text-[#0047ff] shrink-0 transition-colors" />
          </Link>
        </div>
      </nav>
    </article>
  );
}
