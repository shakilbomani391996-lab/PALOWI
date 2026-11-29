import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { activeCollection } from '../data/collections';
import { products } from '../data/products';
import { roster } from '../data/roster';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { WaveformMark } from '../components/WaveformMark';

const brandIndexMetrics = [
  { label: 'Active Drop', value: 'Script Collection · Available Now' },
  { label: 'Management Desk', value: 'Artists · Creatives · Brands · Athletes' },
  { label: 'Origin & Launch', value: 'Dar es Salaam, Tanzania · 2021' },
  { label: 'Expansion Path', value: 'East Africa → Africa → Global' },
];

export function HomePage() {
  useDocumentTitle(
    'PALOWI – Stay PALOWI | Tanzanian Streetwear & Creative Ecosystem',
    'PALOWI is an independent Tanzanian streetwear house and creative ecosystem managing Artists, Creatives, Brands, and Athletes. Shop the Script Collection now.'
  );

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const inauguralArtist = roster[0];
  const campaignPhotos = activeCollection.lookbookImages || [];

  return (
    <div>
      {/* 1. Asymmetric Flagship Hero */}
      <section className="border-b border-[#0a0a0a]/15">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-12 py-14 sm:py-20 lg:py-24 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#0a0a0a]/15">
            <div>
              <p className="text-xs font-medium tracking-[0.04em] text-[#525252] mb-6">
                Dar es Salaam, Tanzania · Est. 2021 · Streetwear &amp; Talent Management
              </p>

              <h1
                className="font-display font-bold tracking-tight leading-[0.96] text-[#0a0a0a] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 4.3vw, 4.15rem)' }}
              >
                Life goes up.
                <br />
                Life goes down.
                <br />
                Stay PALOWI.
              </h1>

              <p className="mt-6 text-base text-[#525252] max-w-md leading-relaxed">
                Built on{' '}
                <strong className="text-[#0a0a0a] font-semibold">
                  Passion, Love, and Wisdom
                </strong>
                . An independent Tanzanian cultural house uniting our active{' '}
                <strong className="text-[#0a0a0a] font-semibold">
                  Script Collection
                </strong>{' '}
                with representation for{' '}
                <strong className="text-[#0a0a0a] font-semibold">
                  Artists, Creatives, Brands, and Athletes
                </strong>
                .
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2.5 bg-[#0a0a0a] text-white text-xs font-medium px-8 py-4 hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
                >
                  Shop Script Collection
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/ecosystem"
                  className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-7 py-4 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Ecosystem
                </Link>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-[#e4e4e0] flex flex-wrap items-center justify-between gap-4 text-xs text-[#525252]">
              <span>Stay True, Stay You · JIVIKE UPALOWI</span>
              <Link
                to="/about"
                className="font-medium text-[#0a0a0a] hover:underline underline-offset-4 whitespace-nowrap"
              >
                Brand Bible v2.0
              </Link>
            </div>
          </div>

          {/* Editorial Photography Column (Real Script Collection Vinyl Listening Scene) */}
          <div className="lg:col-span-6 relative min-h-[440px] sm:min-h-[560px] lg:min-h-[660px] bg-[#f7f7f5] overflow-hidden">
            <EditorialImage
              src="/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png"
              alt="PALOWI Script Collection vinyl listening editorial lookbook"
              loading="eager"
              className="w-full h-full lg:h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white pointer-events-none">
              <div>
                <p className="text-xs text-[#b8964c] font-medium">Available Now</p>
                <p className="font-display text-lg font-semibold mt-0.5">
                  Script Collection · Studio Drop
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-neutral-200">
                Est. 2021
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Ecosystem Index Strip */}
        <div className="border-t border-[#0a0a0a]/15 bg-[#f5f2eb]">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#0a0a0a]/10">
            {brandIndexMetrics.map((item) => (
              <div key={item.label} className="px-4 sm:px-6 lg:px-10 py-5">
                <p className="text-xs text-[#525252]">{item.label}</p>
                <p className="font-display text-sm sm:text-base font-semibold text-[#0a0a0a] mt-1 tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Script Collection Campaign Showcase (Sole Available Collection) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#e4e4e0]">
          <div>
            <p className="text-xs font-medium text-[#826528]">
              Only Collection Available Right Now
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1.5 text-balance">
              Script Collection
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0a0a0a] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            View Collection Lookbook <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {campaignPhotos.map((img, idx) => (
            <Link
              key={img}
              to="/collections"
              className="group block border border-[#e4e4e0] bg-[#f7f7f5] hover:border-[#0a0a0a] transition-colors overflow-hidden"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <EditorialImage
                  src={img}
                  alt={`PALOWI Script Collection lookbook frame ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Available Script Collection Garments */}
      <section className="border-t border-[#0a0a0a]/15 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#e4e4e0]">
            <div>
              <p className="text-xs font-medium text-[#525252]">
                Script Collection · Heavyweight Cotton
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1.5 text-balance">
                Available Pieces
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3 hover:bg-neutral-800 transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              Shop Full Catalogue <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. The PALOWI Ecosystem, Inaugural Roster Artist & Life Frequency Philosophy */}
      <section className="bg-[#0a0a0a] text-white border-t border-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-14 border-b border-white/15">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-[#b8964c]">
                The PALOWI Ecosystem · Talent &amp; Brand Management
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-balance">
                Managing Artists, Creatives, Brands &amp; Athletes.
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
                {brandConfig.philosophy.statement} Through strategic representation and
                limited drops, PALOWI empowers African talent to command global stages
                while staying anchored to culture.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col lg:items-end justify-between gap-6">
              <WaveformMark
                className="w-full max-w-[360px] h-11"
                strokeColor="#ffffff"
                accentColor="#b8964c"
              />
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-neutral-300">
                {brandConfig.philosophy.waveformLegend.map((item) => (
                  <span key={item.label}>
                    <strong className="text-white font-medium">{item.label}</strong> ={' '}
                    {item.meaning}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/ecosystem"
                  className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] text-xs font-medium px-7 py-3.5 hover:bg-[#f5f2eb] transition-colors whitespace-nowrap"
                >
                  Explore Management &amp; Roster <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/palowians"
                  className="inline-flex items-center gap-2 border border-white/40 text-white text-xs font-medium px-6 py-3.5 hover:border-white transition-colors whitespace-nowrap"
                >
                  PALOWIANS Community
                </Link>
              </div>
            </div>
          </div>

          {/* Inaugural Signed Artist Spotlight */}
          {inauguralArtist && (
            <div className="py-12 border-b border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4">
                <Link
                  to={`/artists/${inauguralArtist.slug}`}
                  className="block aspect-[16/10] bg-neutral-900 border border-white/15 overflow-hidden group"
                >
                  <EditorialImage
                    src={inauguralArtist.portraitImage}
                    alt={`${inauguralArtist.stageName} official portrait`}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>
              <div className="lg:col-span-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <p className="text-xs font-medium text-[#b8964c]">
                    {inauguralArtist.rosterNumber} · {inauguralArtist.base}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {inauguralArtist.stageName} ({inauguralArtist.nameMeaning})
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {inauguralArtist.oneLineIntro} Projects include released EP{' '}
                    <strong className="text-white">KUTA</strong>, upcoming debut album{' '}
                    <strong className="text-white">WALI MAHARAGE</strong>, and{' '}
                    <strong className="text-white">SHAQSTROLOGY</strong>.
                  </p>
                </div>
                <Link
                  to={`/artists/${inauguralArtist.slug}`}
                  className="inline-flex items-center gap-2 border border-white/40 text-white text-xs font-medium px-6 py-3.5 hover:bg-white hover:text-[#0a0a0a] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
                >
                  View Artist EPK <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
            {brandConfig.ecosystem.map((div) => (
              <Link
                key={div.id}
                to="/ecosystem"
                className="group space-y-3 border-t border-white/15 pt-5 hover:border-[#b8964c] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-[#b8964c]">
                    {div.index}.
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {div.title}
                </h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {div.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
