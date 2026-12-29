import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { CrownMark, WaveformMark } from '../components/WaveformMark';

export function AboutPage() {
  const { t } = useLanguage();

  useDocumentTitle(
    t(
      'Brand Bible & Story – PALOWI | Passion, Love & Wisdom',
      'Mwongozo wa Chapa & Hadithi – PALOWI | Shauku, Upendo & Hekima'
    ),
    t(
      'Official PALOWI Brand Bible v2.0: Philosophy, Life Frequency Waveform, Mission, Vision, 10 Brand Values, and Global Expansion from Tanzania.',
      'Mwongozo Rasmi wa Chapa ya PALOWI v2.0: Falsafa, Wimbi la Maisha, Dhamira, Maono, Maadili 10, na Ukuaji kutoka Tanzania.'
    )
  );

  return (
    <div>
      {/* 1. Brand Bible Hero */}
      <section className="border-b border-[#e4e4e0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-[#525252]">
              {t(
                'Official Identity Manual · Dar es Salaam, Tanzania · Est. 2021',
                'Mwongozo Rasmi wa Utambulisho · Dar es Salaam, Tanzania · Tangu 2021'
              )}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.02] text-balance">
              {t('Meaning + Style +', 'Maana + Mtindo +')}
              <br />
              {t('Culture + Message.', 'Utamaduni + Ujumbe.')}
            </h1>
            <p className="text-base sm:text-lg text-[#525252] leading-relaxed max-w-2xl">
              {t('Founded in Tanzania in 2021, ', 'Ilianzishwa Tanzania mwaka 2021, ')}
              <strong className="text-[#0a0a0a]">PALOWI</strong>{' '}
              {t(
                'is cultural, spiritual, and philosophy-driven streetwear paired with an international talent ecosystem. Not hype only. Not fashion only. ',
                'ni mavazi ya mtaa yanayoendeshwa na utamaduni, roho, na falsafa yakishirikiana na mfumo wa kimataifa wa vipaji. Siyo kelele tu. Siyo mitindo tu. '
              )}
              <strong className="text-[#0a0a0a]">PALOWI = Frequency.</strong>
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-medium">
              <span className="border border-[#0a0a0a] px-4 py-2 text-[#0a0a0a]">
                {brandConfig.sloganFrequency}
              </span>
              <span className="bg-[#0a0a0a] text-white px-4 py-2">
                {brandConfig.sloganPrimary}
              </span>
              <span className="bg-[#f5f2eb] border border-[#b8964c] text-[#0a0a0a] px-4 py-2">
                {brandConfig.sloganSecondary}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[3/4] lg:h-full bg-[#f7f7f5] border border-[#e4e4e0] overflow-hidden">
              <EditorialImage
                src="/src/assets/images/mrb_studio_jacket_1795925720285.jpg"
                alt="PALOWI brand editorial portrait"
                grayscale
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core & Extended Meaning */}
      <section className="bg-[#f5f2eb] border-b border-[#e4e4e0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 space-y-12">
          <div>
            <p className="text-xs font-medium text-[#525252] mb-6">
              {t('Core Acronym Meaning', 'Maana Kuu ya Kifupisho')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-[#e4e4e0] p-8 space-y-3">
                <span className="font-display text-4xl font-bold block">PA</span>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#826528]">
                  {t('Passion', 'Shauku (Passion)')}
                </h2>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {t(
                    'The creative fire driving Tanzanian youth to build from scratch, refine their craft, and lead visual and musical culture.',
                    'Moto wa ubunifu unaowasukuma vijana wa Tanzania kujenga kuanzia mwanzo, kuboresha sanaa yao, na kuongoza utamaduni.'
                  )}
                </p>
              </div>
              <div className="bg-white border border-[#e4e4e0] p-8 space-y-3">
                <span className="font-display text-4xl font-bold block">LO</span>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#826528]">
                  {t('Love', 'Upendo (Love)')}
                </h2>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {t(
                    'Deep care for community, unity, and the artists, athletes, and wearers carrying PALOWI forward. Love is Wisdom.',
                    'Upendo wa dhati kwa jamii, umoja, na wasanii, wanamichezo, pamoja na wavaaji wote wa PALOWI.'
                  )}
                </p>
              </div>
              <div className="bg-white border border-[#e4e4e0] p-8 space-y-3">
                <span className="font-display text-4xl font-bold block">WI</span>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#826528]">
                  {t('Wisdom', 'Hekima (Wisdom)')}
                </h2>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {t(
                    'Thoughtful balance through every peak and valley. Intentional design and clarity of mind over noise.',
                    'Mizani ya busara katika kila kupanda na kushuka. Ubunifu wenye kusudi na utulivu wa akili.'
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#0a0a0a]/10">
            <p className="text-xs font-medium text-[#525252] mb-6">
              {t('Extended Meaning — P · A · L · O · W · I', 'Maana Iliyopanuliwa — P · A · L · O · W · I')}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {brandConfig.extendedMeaning.map((item) => (
                <div key={item.word} className="bg-white border border-[#e4e4e0] p-5 space-y-1.5">
                  <span className="font-display text-2xl font-bold text-[#0a0a0a]">
                    {item.letter}
                  </span>
                  <p className="text-sm font-semibold text-[#0a0a0a]">{item.word}</p>
                  <p className="text-xs text-[#525252] leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Life Frequency Philosophy & Waveform Symbol */}
      <section className="bg-[#0a0a0a] text-white border-b border-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-[#b8964c]">
              <CrownMark className="w-5 h-5" />
              <span className="text-xs font-medium">
                {t('Symbol · Life Frequency Waveform', 'Alama · Wimbi la Maisha')}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-balance">
              {t('Life Moves in Waves. Balance is Power.', 'Maisha Yanatembea kwa Mawimbi. Mizani ni Nguvu.')}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              {t(
                `${brandConfig.philosophy.statement} Every graphic and silhouette follows the same discipline: up represents growth, down represents lessons, and the unbroken line represents continuity and power.`,
                'Maisha yanapanda. Maisha yanashuka. Lakini unachokiamini hakibadiliki — Stay PALOWI. Kila mchoro unafuata nidhamu hii: kupanda ni ukuaji, kushuka ni mafunzo, na mstari usiovunjika ni uthabiti.'
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {brandConfig.philosophy.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="border border-white/25 px-3.5 py-1.5 text-xs text-neutral-200"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white/5 border border-white/15 p-8 sm:p-10 space-y-6">
            <WaveformMark
              className="w-full h-14"
              strokeColor="#ffffff"
              accentColor="#b8964c"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/15">
              {brandConfig.philosophy.waveformLegend.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-base font-bold text-[#b8964c]">
                    {item.label === 'Up'
                      ? t('Up', 'Kupanda')
                      : item.label === 'Down'
                        ? t('Down', 'Kushuka')
                        : t('Through it all', 'Kwa yote')}
                  </p>
                  <p className="text-xs text-neutral-300 mt-1">
                    {item.label === 'Up'
                      ? t(item.meaning, 'Ukuaji & ushindi')
                      : item.label === 'Down'
                        ? t(item.meaning, 'Mapambano & mafunzo')
                        : t(item.meaning, 'Uthabiti & nguvu')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Mission, Vision, Expansion Roadmap & 10 Brand Values */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-4">
            <span className="font-mono text-xs text-[#525252]">{t('01. Mission', '01. Dhamira')}</span>
            <h2 className="font-display text-3xl font-bold">
              {t('Fashion & Culture Connected with Meaning', 'Mitindo & Utamaduni Wenye Maana')}
            </h2>
            <p className="text-base text-[#525252] leading-relaxed">
              {t(
                brandConfig.mission,
                'Kuunda mavazi na mfumo wa utamaduni unaowaunganisha watu kupitia maana, utambulisho, na ubora wa kudumu.'
              )}
            </p>
          </div>

          <div className="space-y-4">
            <span className="font-mono text-xs text-[#525252]">{t('02. Vision', '02. Maono')}</span>
            <h2 className="font-display text-3xl font-bold">
              {t('Global Symbol of Life Frequency', 'Alama ya Kimataifa ya Wimbi la Maisha')}
            </h2>
            <p className="text-base text-[#525252] leading-relaxed">
              {t(
                brandConfig.vision,
                'Kuwa alama ya kimataifa inayowakilisha ubunifu wa Afrika, usimamizi wa vipaji, na maisha yenye kusudi.'
              )}
            </p>
          </div>
        </div>

        {/* Expansion Path */}
        <div className="mt-14 p-6 sm:p-8 bg-[#f7f7f5] border border-[#e4e4e0]">
          <p className="text-xs font-medium text-[#525252] mb-4">
            {t('Global Expansion Roadmap', 'Ramani ya Ukuaji Kimataifa')}
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            {brandConfig.expansionPath.map((region, idx) => (
              <div key={region} className="flex items-center gap-3 sm:gap-5">
                <span className="font-display text-base sm:text-lg font-bold text-[#0a0a0a]">
                  {region}
                </span>
                {idx < brandConfig.expansionPath.length - 1 && (
                  <span aria-hidden="true" className="text-[#b8964c] font-mono">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 10 Brand Values Grid */}
        <div className="mt-20 pt-16 border-t border-[#e4e4e0]">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-medium text-[#525252]">{t('Core Discipline', 'Nidhamu Kuu')}</p>
            <h2 className="font-display text-3xl font-bold mt-2">
              {t('The Ten Values of PALOWI', 'Maadili Kumi ya PALOWI')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {brandConfig.values.map((val, idx) => (
              <div key={val.title} className="border border-[#e4e4e0] p-5 space-y-2">
                <span className="font-mono text-xs tabular-nums text-[#525252]">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <h3 className="font-display text-lg font-bold">{val.title}</h3>
                <p className="text-xs text-[#525252] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Color System & Brand Language */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#e4e4e0] pt-14">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium text-[#525252]">
              {t('Official Color System', 'Mfumo Rasmi wa Rangi')}
            </p>
            <h3 className="font-display text-2xl font-bold">
              {t('Disciplined Luxury Palette', 'Rangi Zenye Nidhamu')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
              {[
                { name: 'Black', hex: '#0A0A0A', text: 'text-white' },
                { name: 'White', hex: '#FFFFFF', text: 'text-[#0a0a0a]' },
                { name: 'Gold', hex: '#B8964C', text: 'text-white' },
                { name: 'Cream', hex: '#F5F2EB', text: 'text-[#0a0a0a]' },
                { name: 'Earth', hex: '#3E4537', text: 'text-white' },
              ].map((swatch) => (
                <div
                  key={swatch.name}
                  className={`border border-[#e4e4e0] p-4 flex flex-col justify-between h-24 ${swatch.text}`}
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span className="text-xs font-semibold">{swatch.name}</span>
                  <span className="font-mono text-[10px] opacity-80">{swatch.hex}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium text-[#525252]">
              {t('Brand Vocabulary', 'Msamiati wa Chapa')}
            </p>
            <h3 className="font-display text-2xl font-bold">
              {t('Words PALOWI Uses', 'Kauli za PALOWI')}
            </h3>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {brandConfig.brandLanguage.map((phrase) => (
                <span
                  key={phrase}
                  className="border border-[#e4e4e0] bg-[#f7f7f5] px-3.5 py-2 text-xs font-medium text-[#0a0a0a]"
                >
                  {phrase}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-[#0a0a0a] text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs text-[#b8964c]">
              JIVIKE UPALOWI · Trust the Wave
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2">
              {t('Explore the Storefront & Ecosystem', 'Gundua Duka & Mfumo wa PALOWI')}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] text-xs font-medium px-7 py-3.5 hover:bg-[#f5f2eb] transition-colors whitespace-nowrap"
            >
              {t('Shop Drops', 'Nunua Matoleo')} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 border border-white/40 text-white text-xs font-medium px-7 py-3.5 hover:border-white transition-colors whitespace-nowrap"
            >
              {t('Management Desk', 'Dawati la Usimamizi')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
