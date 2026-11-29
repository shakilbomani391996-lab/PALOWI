import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { CrownMark, WaveformMark } from '../components/WaveformMark';

export function AboutPage() {
  useDocumentTitle(
    'Brand Bible & Story – PALOWI | Passion, Love & Wisdom',
    'Official PALOWI Brand Bible v2.0: Philosophy, Life Frequency Waveform, Mission, Vision, 10 Brand Values, and Global Expansion from Tanzania.'
  );

  return (
    <div>
      {/* 1. Brand Bible Hero */}
      <section className="border-b border-[#e4e4e0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-[#525252]">
              Official Identity Manual · Dar es Salaam, Tanzania · Est. 2021
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.02] text-balance">
              Meaning + Style +
              <br />
              Culture + Message.
            </h1>
            <p className="text-base sm:text-lg text-[#525252] leading-relaxed max-w-2xl">
              Founded in Tanzania in 2021, <strong className="text-[#0a0a0a]">PALOWI</strong>{' '}
              is cultural, spiritual, and philosophy-driven streetwear paired with an
              international talent ecosystem. Not hype only. Not fashion only.{' '}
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
              Core Acronym Meaning
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-[#e4e4e0] p-8 space-y-3">
                <span className="font-display text-4xl font-bold block">PA</span>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b8964c]">
                  Passion
                </h2>
                <p className="text-sm text-[#525252] leading-relaxed">
                  The creative fire driving Tanzanian youth to build from scratch, refine
                  their craft, and lead visual and musical culture.
                </p>
              </div>
              <div className="bg-white border border-[#e4e4e0] p-8 space-y-3">
                <span className="font-display text-4xl font-bold block">LO</span>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b8964c]">
                  Love
                </h2>
                <p className="text-sm text-[#525252] leading-relaxed">
                  Deep care for community, unity, and the artists, athletes, and wearers
                  carrying PALOWI forward. Love is Wisdom.
                </p>
              </div>
              <div className="bg-white border border-[#e4e4e0] p-8 space-y-3">
                <span className="font-display text-4xl font-bold block">WI</span>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b8964c]">
                  Wisdom
                </h2>
                <p className="text-sm text-[#525252] leading-relaxed">
                  Thoughtful balance through every peak and valley. Intentional design and
                  clarity of mind over noise.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#0a0a0a]/10">
            <p className="text-xs font-medium text-[#525252] mb-6">
              Extended Meaning — P · A · L · O · W · I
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
              <span className="text-xs font-medium">Symbol · Life Frequency Waveform</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-balance">
              Life Moves in Waves. Balance is Power.
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              {brandConfig.philosophy.statement} Every graphic and silhouette follows the
              same discipline: up represents growth, down represents lessons, and the
              unbroken line represents continuity and power.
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
                    {item.label}
                  </p>
                  <p className="text-xs text-neutral-300 mt-1">{item.meaning}</p>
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
            <span className="font-mono text-xs text-[#525252]">01. Mission</span>
            <h2 className="font-display text-3xl font-bold">
              Fashion &amp; Culture Connected with Meaning
            </h2>
            <p className="text-base text-[#525252] leading-relaxed">
              {brandConfig.mission}
            </p>
          </div>

          <div className="space-y-4">
            <span className="font-mono text-xs text-[#525252]">02. Vision</span>
            <h2 className="font-display text-3xl font-bold">
              Global Symbol of Life Frequency
            </h2>
            <p className="text-base text-[#525252] leading-relaxed">
              {brandConfig.vision}
            </p>
          </div>
        </div>

        {/* Expansion Path */}
        <div className="mt-14 p-6 sm:p-8 bg-[#f7f7f5] border border-[#e4e4e0]">
          <p className="text-xs font-medium text-[#525252] mb-4">
            Global Expansion Roadmap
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
            <p className="text-xs font-medium text-[#525252]">Core Discipline</p>
            <h2 className="font-display text-3xl font-bold mt-2">
              The Ten Values of PALOWI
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
            <p className="text-xs font-medium text-[#525252]">Official Color System</p>
            <h3 className="font-display text-2xl font-bold">
              Disciplined Luxury Palette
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
            <p className="text-xs font-medium text-[#525252]">Brand Vocabulary</p>
            <h3 className="font-display text-2xl font-bold">Words PALOWI Uses</h3>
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
              Explore the Storefront &amp; Ecosystem
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] text-xs font-medium px-7 py-3.5 hover:bg-[#f5f2eb] transition-colors whitespace-nowrap"
            >
              Shop Drops <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 border border-white/40 text-white text-xs font-medium px-7 py-3.5 hover:border-white transition-colors whitespace-nowrap"
            >
              Management Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
