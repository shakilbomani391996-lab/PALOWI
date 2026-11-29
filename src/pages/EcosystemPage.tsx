import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Music } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { roster } from '../data/roster';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { WaveformMark } from '../components/WaveformMark';

export function EcosystemPage() {
  useDocumentTitle(
    'Ecosystem & Management – PALOWI | Artists, Creatives, Brands & Athletes',
    'PALOWI Ecosystem: talent management and cultural direction for Artists, Creatives, Brands, and Athletes from Dar es Salaam to the world.'
  );

  const [selectedDivision, setSelectedDivision] = useState<string>('Artists & Musicians');
  const [applicantName, setApplicantName] = useState('');
  const [portfolioOrHandle, setPortfolioOrHandle] = useState('');
  const [brief, setBrief] = useState('');
  const [briefError, setBriefError] = useState('');

  const featuredArtist = roster[0];

  const composedBrief = `Hello PALOWI Management Desk,\n\nDivision: ${selectedDivision}\nName / Brand: ${applicantName.trim() || 'Not specified'}\nInstagram / Link: ${portfolioOrHandle.trim() || 'Not specified'}\n\nProject / Representation Brief:\n${brief.trim()}`;

  const whatsappUrl = `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodeURIComponent(composedBrief)}`;
  const emailUrl = `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(`[PALOWI Ecosystem] ${selectedDivision}`)}&body=${encodeURIComponent(composedBrief)}`;

  const handleBriefSend = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!applicantName.trim() || !brief.trim()) {
      e.preventDefault();
      setBriefError('Please enter your name/brand and a short project brief before sending.');
      return;
    }
    setBriefError('');
  };

  return (
    <div>
      {/* 1. Ecosystem Hero */}
      <section className="border-b border-[#e4e4e0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <p className="text-xs font-medium text-[#525252]">
                PALOWI Ecosystem · Management &amp; Cultural Architecture
              </p>
              <h1
                className="font-display font-bold tracking-tight leading-[0.98] text-[#0a0a0a] text-balance"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 4rem)' }}
              >
                Beyond Apparel.
                <br />
                A Global Creative House.
              </h1>
              <p className="text-base sm:text-lg text-[#525252] leading-relaxed max-w-2xl">
                Born in Dar es Salaam in 2021, PALOWI operates at the intersection of
                streetwear, culture, and talent. Alongside our limited apparel capsules,
                we manage and position{' '}
                <strong className="text-[#0a0a0a] font-semibold">
                  Artists, Creatives, Brands, and Athletes
                </strong>{' '}
                building lasting legacy across East Africa and globally.
              </p>
            </div>

            <div className="pt-6 border-t border-[#e4e4e0] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <WaveformMark className="w-56 h-8" />
              <div className="flex flex-wrap gap-3">
                <a
                  href="#ecosystem-inquiry"
                  className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3.5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
                >
                  Partner With Us <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/collections#upcoming-drops"
                  className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-6 py-3.5 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
                >
                  Special Drops
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[3/4] lg:h-full bg-[#f7f7f5] border border-[#e4e4e0] overflow-hidden relative">
              <EditorialImage
                src="/src/assets/images/mrb_studio_jacket_1795925720285.jpg"
                alt="PALOWI Ecosystem creative direction and talent"
                grayscale
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 text-white pointer-events-none">
                <p className="text-xs text-neutral-300">PALOWI = Frequency</p>
                <p className="font-display text-base font-semibold mt-0.5">
                  Talent · Culture · Special Drops
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. Official Roster Spotlight: Shakil G.I.G */}
      {featuredArtist && (
        <section className="bg-[#f5f2eb] border-b border-[#e4e4e0]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#0a0a0a]/15">
              <div>
                <p className="text-xs font-medium text-[#826528]">
                  {featuredArtist.rosterNumber}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1.5">
                  Official PALOWI Roster
                </h2>
              </div>
              <Link
                to={`/artists/${featuredArtist.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0a0a0a] hover:underline underline-offset-4 whitespace-nowrap"
              >
                Open Full Artist EPK <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-stretch">
              <div className="lg:col-span-5">
                <Link
                  to={`/artists/${featuredArtist.slug}`}
                  className="block aspect-[4/3] lg:h-full bg-[#0a0a0a] border border-[#e4e4e0] overflow-hidden group"
                >
                  <EditorialImage
                    src={featuredArtist.portraitImage}
                    alt={`${featuredArtist.stageName} (${featuredArtist.fullName})`}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>

              <div className="lg:col-span-7 bg-white border border-[#e4e4e0] p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525252]">
                    <span>
                      {featuredArtist.division} · {featuredArtist.base}
                    </span>
                    <span className="font-medium text-[#0a0a0a]">
                      G.I.G = {featuredArtist.nameMeaning}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0a0a0a]">
                      {featuredArtist.stageName}
                    </h3>
                    <p className="text-xs text-[#525252] mt-1">
                      {featuredArtist.fullName} · {featuredArtist.role}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                    {featuredArtist.shortBio}
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#e4e4e0]">
                    <div>
                      <p className="text-xs text-[#525252]">Released EP</p>
                      <p className="text-sm font-semibold text-[#0a0a0a] mt-0.5">KUTA</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#525252]">Debut Album (Dev)</p>
                      <p className="text-sm font-semibold text-[#0a0a0a] mt-0.5">
                        WALI MAHARAGE
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#525252]">Planned Second</p>
                      <p className="text-sm font-semibold text-[#0a0a0a] mt-0.5">
                        SHAQSTROLOGY
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to={`/artists/${featuredArtist.slug}`}
                    className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3.5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
                  >
                    View Artist Profile <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={featuredArtist.contact.musicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-5 py-3.5 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
                  >
                    <Music className="w-4 h-4" />
                    Listen: KUTA
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Four Managed Divisions: Artists, Creatives, Brands, Athletes */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="max-w-2xl pb-10 border-b border-[#e4e4e0]">
          <p className="text-xs font-medium text-[#525252]">Four Representation Pillars</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-balance">
            Who PALOWI Manages &amp; Elevates
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
          {brandConfig.ecosystem.map((division) => (
            <div
              key={division.id}
              className="border border-[#e4e4e0] bg-white p-8 flex flex-col justify-between space-y-6 hover:border-[#0a0a0a] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs tabular-nums text-[#525252]">
                    {division.index}. Division
                  </span>
                  <span className="text-xs font-medium text-[#826528]">
                    PALOWI Management
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#0a0a0a]">
                  {division.title}
                </h3>
                <p className="text-xs font-medium text-[#525252]">{division.subtitle}</p>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {division.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#e4e4e0] space-y-3">
                <ul className="space-y-2 text-xs text-[#0a0a0a]">
                  {division.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#b8964c]">
                        —
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <a
                    href="#ecosystem-inquiry"
                    onClick={() => setSelectedDivision(division.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0a0a0a] underline underline-offset-4"
                  >
                    Connect with {division.title} Desk <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. How Apparel & Management Unite: Special Drops Architecture */}
      <section className="bg-[#0a0a0a] text-white border-y border-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium text-[#b8964c]">
              Meaning + Style + Culture + Message
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-balance">
              Special Drops: Album, Festival &amp; Brand Collaborations
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
              PALOWI does not drop constantly. Following strict scarcity discipline, our
              management roster collaborates directly with our design studio to release
              numbered Album Drops, Festival Capsules, and Athlete Editions—turning moments
              in culture into wearable collectibles.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] text-xs font-medium px-7 py-4 hover:bg-[#f5f2eb] transition-colors whitespace-nowrap"
            >
              Explore Drop Architecture <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Representation & Collaboration Brief Composer */}
      <section
        id="ecosystem-inquiry"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium text-[#525252]">
              Management &amp; Partnerships Desk
            </p>
            <h2 className="font-display text-3xl font-bold text-balance">
              Submit a Representation or Collaboration Brief
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              Whether you are an artist preparing an album rollout, a creative director, an
              athlete building your off-field identity, or a brand seeking a limited
              collaboration—send your brief directly to our Dar es Salaam studio.
            </p>
            <div className="bg-[#f5f2eb] border border-[#e4e4e0] p-6 space-y-2 text-xs text-[#525252]">
              <p className="font-semibold text-[#0a0a0a]">
                Expansion Corridor: Tanzania → East Africa → Africa → Global
              </p>
              <p>
                Studio Hours: {brandConfig.contact.studioHours} ·{' '}
                {brandConfig.contact.email}
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            noValidate
            className="lg:col-span-7 border border-[#e4e4e0] p-6 sm:p-8 space-y-5 bg-white"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="eco-division"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  Division
                </label>
                <select
                  id="eco-division"
                  value={selectedDivision}
                  onChange={(e) => setSelectedDivision(e.target.value)}
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                >
                  {brandConfig.ecosystem.map((div) => (
                    <option key={div.id} value={div.title}>
                      {div.title}
                    </option>
                  ))}
                  <option value="Special Drop / Festival Collaboration">
                    Special Drop / Festival Collaboration
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="eco-name"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  Name / Artist / Brand *
                </label>
                <input
                  id="eco-name"
                  type="text"
                  required
                  maxLength={100}
                  value={applicantName}
                  onChange={(e) => {
                    setApplicantName(e.target.value);
                    if (briefError) setBriefError('');
                  }}
                  placeholder="Your name or project"
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="eco-handle"
                className="block text-xs font-medium text-[#525252] mb-1.5"
              >
                Instagram Handle or Portfolio Link
              </label>
              <input
                id="eco-handle"
                type="text"
                maxLength={150}
                value={portfolioOrHandle}
                onChange={(e) => setPortfolioOrHandle(e.target.value)}
                placeholder="@handle or link"
                className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
              />
            </div>

            <div>
              <label
                htmlFor="eco-brief"
                className="block text-xs font-medium text-[#525252] mb-1.5"
              >
                Brief / Goals *
              </label>
              <textarea
                id="eco-brief"
                rows={4}
                required
                maxLength={1000}
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (briefError) setBriefError('');
                }}
                placeholder="Share your upcoming release, campaign, sponsorship goals, or collaboration idea..."
                className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
              />
            </div>

            {briefError && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {briefError}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleBriefSend}
                className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3.5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Send Brief via WhatsApp
              </a>
              <a
                href={emailUrl}
                onClick={handleBriefSend}
                className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-6 py-3.5 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                Send via Email
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
