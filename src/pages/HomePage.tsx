import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import {
  collaborationTracks,
  knowledgePillars,
  palowiDimensions,
  type PalowiDimension,
} from '../data/dimensions';
import { products } from '../data/products';
import { roster } from '../data/roster';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { HomeHeroSlideshow } from '../components/HomeHeroSlideshow';
import { ProductCard } from '../components/ProductCard';
import { WaveformMark } from '../components/WaveformMark';

function localizeStatus(status: PalowiDimension['phaseStatus'], isSw: boolean): string {
  if (!isSw) return status;
  if (status === 'Active') return 'Inafanya Kazi';
  if (status === 'In Development') return 'Inaandaliwa';
  return 'Hati ya Msingi';
}

export function HomePage() {
  const { isSw, t } = useLanguage();

  useDocumentTitle(
    t(
      'PALOWI® — Passion, Love & Wisdom | Digital Universe',
      'PALOWI® — Passion, Love & Wisdom | Ulimwengu wa Kidijitali'
    ),
    t(
      'PALOWI® is an independent African creative house in Dar es Salaam. Explore eight dimensions across music, fashion, media, knowledge, culture, and technology.',
      'PALOWI® ni taasisi huru ya ubunifu Dar es Salaam. Gundua nyanja nane za muziki, mitindo, vyombo vya habari, maarifa, utamaduni, na teknolojia.'
    )
  );

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const inauguralArtist = roster[0];

  const operationalIndex = [
    {
      label: t('Institution', 'Taasisi'),
      value: 'PALOWI® · Dar es Salaam, Tanzania',
    },
    {
      label: t('Founded', 'Ilianzishwa'),
      value: t('2021 · Independent Creative House', '2021 · Nyumba Huru ya Ubunifu'),
    },
    {
      label: t('Active Release', 'Toleo la Sasa'),
      value: t('Script Collection · Available Now', 'Script Collection · Linapatikana Sasa'),
    },
    {
      label: t('Community', 'Jamii'),
      value: 'PALOWIANS · @palowispace_',
    },
  ];

  return (
    <div className="bg-white text-[#050506]">
      {/* 2. Cinematic Hero Section (1. Navigation rendered globally in Navbar) */}
      <section className="border-b border-[#050506]/12">
        <div className="relative isolate overflow-hidden bg-[#050506] text-white">
          <div className="relative mx-auto max-w-[1440px] lg:min-h-[680px]">
            <div className="relative z-10 flex flex-col justify-between px-4 pt-[clamp(19.75rem,94vw,31rem)] pb-12 sm:px-6 lg:min-h-[680px] lg:w-[54%] lg:px-10 lg:py-24">
              <div className="editorial-fade-up">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#5c8dff] mb-6">
                  PASSION • LOVE • WISDOM
                </p>

                <h1
                  className="font-display font-bold tracking-tight leading-[0.94] text-balance"
                  style={{ fontSize: 'clamp(2.85rem, 5.4vw, 4.9rem)' }}
                >
                  PALOWI®
                  <br />
                  <span className="text-neutral-200">THE MOST</span>
                  <br />
                  <span className="text-white">RELEVANT.</span>
                </h1>

                <p className="mt-7 text-base text-neutral-300 max-w-md leading-relaxed">
                  {t(
                    'An independent creative institution born in Dar es Salaam. Built to unite music, fashion, media, knowledge, technology, culture, and long-term stewardship under one disciplined universe.',
                    'Taasisi huru ya ubunifu iliyozaliwa Dar es Salaam. Imejengwa kuunganisha muziki, mitindo, vyombo vya habari, maarifa, teknolojia, utamaduni, na ulezi wa vipaji chini ya ulimwengu mmoja.'
                  )}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link
                    to="/dimensions"
                    className="inline-flex items-center gap-2.5 bg-white text-[#050506] text-xs font-medium px-8 py-4 hover:bg-[#5c8dff] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-white"
                  >
                    {t('Explore Eight Dimensions', 'Gundua Nyanja Nane')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 border border-white/55 text-white text-xs font-medium px-7 py-4 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-white"
                  >
                    {t('Shop Script Collection', 'Nunua Script Collection')}
                  </Link>
                </div>
              </div>

              <div className="mt-14 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-300">
                <span>Dar es Salaam, Tanzania · Est. 2021</span>
                <Link
                  to="/about"
                  className="font-medium text-white hover:text-[#5c8dff] transition-colors underline underline-offset-4 whitespace-nowrap focus-visible:outline-white"
                >
                  {t('Brand Bible', 'Mwongozo wa Chapa')}
                </Link>
              </div>
            </div>

            <HomeHeroSlideshow />
          </div>
        </div>

        {/* Operational Utility Strip */}
        <div className="bg-[#f5f5f7] border-t border-[#050506]/10">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#050506]/10">
            {operationalIndex.map((item) => (
              <div key={item.label} className="px-4 sm:px-6 lg:px-10 py-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4a4a52]">
                  {item.label}
                </p>
                <p className="font-display text-sm sm:text-[15px] font-semibold text-[#050506] mt-1 tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PALOWI Brand Introduction */}
      <section className="border-b border-[#e4e4e7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047ff]">
                {t('01 / Introduction', '01 / Utangulizi')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.05] text-balance">
                {t(
                  'Meaning before noise. Structure before scale.',
                  'Maana kabla ya kelele. Muundo kabla ya ukubwa.'
                )}
              </h2>
              <WaveformMark
                className="w-56 h-9 pt-2"
                strokeColor="#050506"
                accentColor="#0047ff"
              />
            </div>

            <div className="lg:col-span-8 space-y-10">
              <p className="text-lg sm:text-xl text-[#1c1c20] leading-[1.7] max-w-2xl">
                {t('Founded in Tanzania in 2021, ', 'Ilianzishwa Tanzania mwaka 2021, ')}
                <strong className="font-semibold text-[#050506]">PALOWI®</strong>{' '}
                {t('began with a single principle: ', 'ilianza na kanuni moja: ')}
                <span className="italic">Life goes up. Life goes down. Stay PALOWI.</span>{' '}
                {t(
                  'What started as independent streetwear and artist stewardship now forms the architecture of a disciplined creative institution built for East Africa and the world.',
                  'Kilichoanza kama mavazi huru ya mtaa na usimamizi wa wasanii sasa kinaunda msingi wa taasisi yenye nidhamu kwa Afrika Mashariki na dunia.'
                )}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#e4e4e7]">
                <div>
                  <p className="font-mono text-xs text-[#0047ff] tracking-[0.12em]">PA</p>
                  <h3 className="font-display text-xl font-bold mt-2">
                    {t('Passion', 'Shauku (Passion)')}
                  </h3>
                  <p className="text-sm text-[#4a4a52] mt-2 leading-relaxed">
                    {t(
                      'Relentless creative conviction—every garment, record, and essay starts with real intent.',
                      'Msukumo wa kweli wa ubunifu — kila vazi, wimbo, na makala vinaanza na kusudi.'
                    )}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#0047ff] tracking-[0.12em]">LO</p>
                  <h3 className="font-display text-xl font-bold mt-2">
                    {t('Love', 'Upendo (Love)')}
                  </h3>
                  <p className="text-sm text-[#4a4a52] mt-2 leading-relaxed">
                    {t(
                      'Deep respect for craft, people, and the community carrying PALOWI forward together.',
                      'Heshima ya dhati kwa sanaa, watu, na jamii inayoibeba PALOWI mbele pamoja.'
                    )}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#0047ff] tracking-[0.12em]">WI</p>
                  <h3 className="font-display text-xl font-bold mt-2">
                    {t('Wisdom', 'Hekima (Wisdom)')}
                  </h3>
                  <p className="text-sm text-[#4a4a52] mt-2 leading-relaxed">
                    {t(
                      'Composure through peaks and valleys—building lasting institutions instead of fleeting hype.',
                      'Utulivu katika kupanda na kushuka — kujenga taasisi zinazodumu badala ya kelele za muda.'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Eight-Dimension Discovery Section */}
      <section className="bg-[#f5f5f7] border-b border-[#e4e4e7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#050506]/15">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047ff]">
                {t('02 / The Eight Dimensions', '02 / Nyanja Nane')}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-2 leading-[1.02] text-balance">
                {t(
                  'Architecture of the Digital Universe',
                  'Muundo wa Ulimwengu wa Kidijitali'
                )}
              </h2>
            </div>
            <Link
              to="/dimensions"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#050506] hover:text-[#0047ff] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4"
            >
              {t('View Full Directory', 'Tazama Orodha Kamili')}{' '}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#050506]/15 divide-y sm:divide-y-0">
            {palowiDimensions.map((dim) => (
              <Link
                key={dim.slug}
                to={`/dimensions/${dim.slug}`}
                className="group flex flex-col justify-between p-6 sm:p-7 bg-white border-t border-l-0 sm:border-r border-[#e4e4e7] hover:bg-[#050506] hover:text-white transition-colors min-h-[250px]"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#0047ff] group-hover:text-[#5c8dff] font-medium">
                      {dim.index} / 08
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#4a4a52] group-hover:text-white transition-colors" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      {dim.title}
                    </h3>
                    <p className="text-xs text-[#4a4a52] group-hover:text-neutral-300 mt-1.5 leading-relaxed">
                      {dim.tagline}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#e4e4e7] group-hover:border-white/15 flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-[#4a4a52] group-hover:text-neutral-400 truncate">
                    {dim.shortName}
                  </span>
                  <span className="text-[#050506] group-hover:text-[#5c8dff] shrink-0">
                    {localizeStatus(dim.phaseStatus, isSw)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Projects (Verified Real Work Only) */}
      <section className="border-b border-[#e4e4e7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28 space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#e4e4e7]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047ff]">
                {t('03 / Featured Projects', '03 / Miradi Teule')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-balance">
                {t('Active Releases & Inaugural Work', 'Matoleo ya Sasa & Kazi za Kwanza')}
              </h2>
            </div>
            <p className="text-sm text-[#4a4a52] max-w-md leading-relaxed">
              {t(
                'Only verified PALOWI work currently live or in active development—no invented metrics or placeholder case studies.',
                'Kazi halisi pekee za PALOWI zinazopatikana au zilizo kwenye maandalizi — bila takwimu au miradi ya kubuni.'
              )}
            </p>
          </div>

          {/* Lead Story: Script Collection */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <Link
              to="/collections"
              className="lg:col-span-7 group block aspect-[16/10] bg-[#f5f5f7] border border-[#e4e4e7] overflow-hidden"
            >
              <EditorialImage
                src="/assets/optimized/home-script-collection.webp"
                alt="PALOWI Script Collection monochrome black and white tees"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>

            <div className="lg:col-span-5 flex flex-col justify-between py-1 space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#0047ff]">
                  PALOWI Fashion · {t('Active Release', 'Toleo la Sasa')}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  Script Collection
                </h3>
                <p className="text-base text-[#4a4a52] leading-relaxed">
                  {t(
                    'The sole active apparel release currently available to order. Heavyweight combed cotton tees and matching loopback fleece shorts sets carrying the sweeping Palowi® script in Chalk White, Obsidian Black, and Heather Grey.',
                    'Toleo pekee la mavazi linalopatikana kuagiza kwa sasa. T-sheti nzito za pamba na seti za bukta zenye chapa ya Palowi® katika rangi nyeupe, nyeusi, na kijivu.'
                  )}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-[#e4e4e7]">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 bg-[#050506] text-white text-xs font-medium px-6 py-3.5 hover:bg-[#0047ff] transition-colors whitespace-nowrap"
                >
                  {t('Shop Collection', 'Nunua Mkusanyiko')} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-2 border border-[#050506] text-[#050506] text-xs font-medium px-6 py-3.5 hover:bg-[#f5f5f7] transition-colors whitespace-nowrap"
                >
                  {t('Lookbook', 'Picha za Kampeni')}
                </Link>
              </div>
            </div>
          </div>

          {/* Secondary Features: Shakil G.I.G & PALOWIANS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#e4e4e7]">
            {inauguralArtist && (
              <div className="group flex flex-col justify-between border border-[#e4e4e7] bg-white overflow-hidden">
                <Link
                  to={`/artists/${inauguralArtist.slug}`}
                  className="block aspect-[16/10] bg-[#050506] overflow-hidden"
                >
                  <EditorialImage
                    src={inauguralArtist.portraitImage}
                    alt={`${inauguralArtist.stageName} official portrait`}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-7 flex flex-col flex-1 justify-between space-y-5">
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#0047ff]">
                      PALOWI Music · {t('Inaugural Artist', 'Msanii wa Kwanza')}
                    </p>
                    <h3 className="font-display text-2xl font-bold">
                      {inauguralArtist.stageName} ({inauguralArtist.nameMeaning})
                    </h3>
                    <p className="text-sm text-[#4a4a52] leading-relaxed">
                      {t('Released EP ', 'EP iliyotoka ')}
                      <strong className="text-[#050506]">KUTA</strong>{' '}
                      {t('on Audiomack alongside upcoming debut album ', 'kwenye Audiomack pamoja na albamu ijayo ')}
                      <strong className="text-[#050506]">WALI MAHARAGE</strong>{' '}
                      {t('and planned project ', 'na mradi ujao ')}
                      <strong className="text-[#050506]">SHAQSTROLOGY</strong>.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-3 border-t border-[#e4e4e7] text-xs font-medium">
                    <Link
                      to={`/artists/${inauguralArtist.slug}`}
                      className="inline-flex items-center gap-1.5 text-[#050506] hover:text-[#0047ff] transition-colors"
                    >
                      {t('Open Artist EPK', 'Fungua Wasifu wa Msanii')}{' '}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={inauguralArtist.contact.musicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#4a4a52] hover:text-[#050506] transition-colors"
                    >
                      {t('Stream KUTA', 'Sikiliza KUTA')} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="group flex flex-col justify-between border border-[#e4e4e7] bg-white overflow-hidden">
              <Link
                to="/palowians"
                className="block aspect-[16/10] bg-[#050506] overflow-hidden"
              >
                <EditorialImage
                  src="/assets/optimized/home-script-street.webp"
                  alt="PALOWIANS community editorial scene in black and white"
                  className="w-full h-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="p-7 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-2.5">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#0047ff]">
                    PALOWI Culture · {t('Official Community', 'Jamii Rasmi')}
                  </p>
                  <h3 className="font-display text-2xl font-bold">
                    PALOWIANS
                  </h3>
                  <p className="text-sm text-[#4a4a52] leading-relaxed">
                    {t(
                      'The living community circle connecting wearers, musicians, visual creatives, and athletes around JIVIKE UPALOWI and @palowispace_.',
                      'Duara la jamii linalowaunganisha wavaaji, wanamuziki, wabunifu wa picha, na wanamichezo kupitia JIVIKE UPALOWI na @palowispace_.'
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 pt-3 border-t border-[#e4e4e7] text-xs font-medium">
                  <Link
                    to="/palowians"
                    className="inline-flex items-center gap-1.5 text-[#050506] hover:text-[#0047ff] transition-colors"
                  >
                    {t('Enter PALOWIANS Space', 'Ingia Jamii ya PALOWIANS')}{' '}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={brandConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#4a4a52] hover:text-[#050506] transition-colors"
                  >
                    {brandConfig.contact.instagramHandle}{' '}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Available Pieces Strip (Preserves E-Commerce Entry) */}
          <div className="pt-8">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#4a4a52]">
                  {t('Script Collection · TSh Catalogue', 'Script Collection · Orodha ya TSh')}
                </p>
                <h3 className="font-display text-2xl font-bold mt-1">
                  {t('Available Now', 'Vinapatikana Sasa')}
                </h3>
              </div>
              <Link
                to="/shop"
                className="text-xs font-medium text-[#050506] hover:text-[#0047ff] underline underline-offset-4 whitespace-nowrap"
              >
                {t('Shop All Pieces', 'Tazama Bidhaa Zote')}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Knowledge and Discovery Section */}
      <section className="border-b border-[#e4e4e7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <figure className="lg:col-span-6">
              <div className="aspect-[4/3] bg-[#050506] border border-[#e4e4e7] overflow-hidden">
                <EditorialImage
                  src="/src/assets/images/palowi_knowledge_archive_1798528224135.jpg"
                  alt="Minimalist monochrome concrete research library representing PALOWI Knowledge"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-xs text-[#4a4a52]">
                Fig. 01 — {t('Research & archival space study, PALOWI Knowledge.', 'Kumbukumbu na utafiti, PALOWI Knowledge.')}
              </figcaption>
            </figure>

            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047ff]">
                  {t('04 / Knowledge & Discovery', '04 / Maarifa & Ugunduzi')}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.05] text-balance">
                  {t(
                    'Ideas archived with institutional rigor.',
                    'Fikra zilizohifadhiwa kwa nidhamu ya kitaasisi.'
                  )}
                </h2>
                <p className="text-base text-[#4a4a52] leading-relaxed max-w-xl">
                  {t(
                    'Wisdom requires stillness and documentation. PALOWI Knowledge preserves our philosophy, creative frameworks, and open cultural study—free from algorithmic rush.',
                    'Hekima inahitaji utulivu na kumbukumbu. PALOWI Knowledge inahifadhi falsafa yetu, mifumo ya ubunifu, na tafiti za utamaduni — mbali na haraka ya mitandao.'
                  )}
                </p>
              </div>

              <div className="divide-y divide-[#e4e4e7] border-y border-[#e4e4e7]">
                {knowledgePillars.map((pillar) => (
                  <div key={pillar.index} className="py-5 flex gap-5">
                    <span className="font-mono text-xs tabular-nums text-[#0047ff] pt-1 shrink-0">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#050506]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#4a4a52] mt-1 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/dimensions/knowledge"
                  className="inline-flex items-center gap-2 bg-[#050506] text-white text-xs font-medium px-6 py-3.5 hover:bg-[#0047ff] transition-colors whitespace-nowrap"
                >
                  {t('Explore Knowledge', 'Gundua Maarifa')} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/dimensions/foundation"
                  className="inline-flex items-center gap-2 border border-[#050506] text-[#050506] text-xs font-medium px-6 py-3.5 hover:bg-[#f5f5f7] transition-colors whitespace-nowrap"
                >
                  {t('Foundation Charter', 'Hati ya Foundation')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Culture and Creativity Section (Dark African Futurism Band) */}
      <section className="bg-[#050506] text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-white/15">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5c8dff]">
                {t('05 / Culture & Creativity', '05 / Utamaduni & Ubunifu')}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.02] text-balance">
                {t(
                  'East African cinema, sound, and future form.',
                  'Sinema, sauti, na mustakabali wa Afrika Mashariki.'
                )}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-md lg:ml-auto">
                {t(
                  'Connecting analog recording rooms, visual storytelling, and architectural digital systems into one coherent cultural language.',
                  'Tukiunganisha studio za kurekodi, usimulizi wa picha, na mifumo ya kidijitali katika lugha moja ya utamaduni.'
                )}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Link
              to="/dimensions/media"
              className="lg:col-span-7 group flex flex-col space-y-4"
            >
              <div className="aspect-[16/9] bg-neutral-900 border border-white/15 overflow-hidden">
                <EditorialImage
                  src="/src/assets/images/palowi_media_cinema_1798528224031.jpg"
                  alt="Black and white East African analog recording and film studio"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-start justify-between gap-4 pt-1">
                <div>
                  <p className="font-mono text-xs text-[#5c8dff]">PALOWI MEDIA</p>
                  <h3 className="font-display text-2xl font-bold mt-1">
                    {t(
                      'Sound Sessions & Documentary Direction',
                      'Vikao vya Sauti & Utengenezaji wa Filamu'
                    )}
                  </h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-white shrink-0 mt-1" />
              </div>
            </Link>

            <Link
              to="/dimensions/technology"
              className="lg:col-span-5 group flex flex-col space-y-4"
            >
              <div className="aspect-[4/3] lg:h-[calc(100%-4.5rem)] bg-neutral-900 border border-white/15 overflow-hidden">
                <EditorialImage
                  src="/src/assets/images/palowi_tech_sculpture_1798528223858.jpg"
                  alt="African futurist concrete architecture with thin electric blue light seam"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-start justify-between gap-4 pt-1">
                <div>
                  <p className="font-mono text-xs text-[#5c8dff]">PALOWI TECHNOLOGY</p>
                  <h3 className="font-display text-2xl font-bold mt-1">
                    {t(
                      'Digital Systems & Architecture',
                      'Mifumo & Usanifu wa Kidijitali'
                    )}
                  </h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-white shrink-0 mt-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. About PALOWI */}
      <section className="bg-[#f5f5f7] border-b border-[#e4e4e7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047ff]">
                  {t('06 / About PALOWI', '06 / Kuhusu PALOWI')}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.05] text-balance">
                  {t(
                    'Born in Dar es Salaam. Architected for the world.',
                    'Imezaliwa Dar es Salaam. Imejengwa kwa ajili ya dunia.'
                  )}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#050506]/15">
                <div className="space-y-2">
                  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#050506]">
                    {t('Mission', 'Dhamira')}
                  </h3>
                  <p className="text-sm text-[#4a4a52] leading-relaxed">
                    {t(
                      brandConfig.mission,
                      'Kuunda nyumba ya kimataifa ya mavazi ya mtaa na mfumo wa ubunifu kutoka Tanzania unaowakilisha maisha, utamaduni, hekima, na mizani.'
                    )}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#050506]">
                    {t('Vision', 'Maono')}
                  </h3>
                  <p className="text-sm text-[#4a4a52] leading-relaxed">
                    {t(
                      brandConfig.vision,
                      'Kusimama kama alama ya kimataifa ya Life Frequency — tukibeba utamaduni wa Afrika Mashariki kutoka Dar es Salaam hadi duniani kote.'
                    )}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-[#050506]/15">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4a4a52] mb-3">
                  {t('Expansion Horizon', 'Dira ya Ukuaji')}
                </p>
                <p className="font-display text-base sm:text-lg font-bold text-[#050506]">
                  {brandConfig.expansionPath.join('  →  ')}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-[#050506] text-[#050506] text-xs font-medium px-7 py-4 hover:bg-[#050506] hover:text-white transition-colors whitespace-nowrap"
                >
                  {t('Read Complete Brand Bible', 'Soma Mwongozo Kamili wa Chapa')}{' '}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-5">
              <div className="aspect-[4/3] bg-[#050506] border border-[#e4e4e7] overflow-hidden">
                <EditorialImage
                  src="/src/assets/images/palowi_foundation_space_1798528224676.jpg"
                  alt="East African creative mentorship workshop room in monochrome"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-xs text-[#4a4a52]">
                Fig. 02 — {t('Mentorship & craft studio study, PALOWI Foundation charter.', 'Mafunzo na ulezi wa vipaji, hati ya PALOWI Foundation.')}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 9. Collaboration Opportunities */}
      <section className="bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#e4e4e7]">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047ff]">
                {t('07 / Collaboration Opportunities', '07 / Fursa za Ushirikiano')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 leading-[1.05] text-balance">
                {t('Build with the studio.', 'Jenga pamoja na studio.')}
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#050506] text-white text-xs font-medium px-7 py-4 hover:bg-[#0047ff] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              {t('Open Contact Desk', 'Fungua Dawati la Mawasiliano')}{' '}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#e4e4e7] border-b border-[#e4e4e7]">
            {collaborationTracks.map((track) => (
              <Link
                key={track.index}
                to={track.to}
                className="group py-8 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between space-y-6 hover:text-[#0047ff] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="tabular-nums text-[#0047ff]">{track.index}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#4a4a52] group-hover:text-[#0047ff] transition-colors" />
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#4a4a52]">
                    {track.dimension}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#050506] group-hover:text-[#0047ff] transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-sm text-[#4a4a52] leading-relaxed">
                    {track.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
