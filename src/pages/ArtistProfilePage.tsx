import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Disc3,
  Instagram,
  Mail,
  MessageCircle,
  Music,
} from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { getArtistBySlug } from '../data/roster';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { WaveformMark } from '../components/WaveformMark';

export function ArtistProfilePage() {
  const { slug } = useParams();
  const artist = getArtistBySlug(slug);
  const { isSw, t } = useLanguage();
  const [bioMode, setBioMode] = useState<'official' | 'short'>('official');

  useDocumentTitle(
    artist
      ? t(
          `${artist.stageName} – PALOWI Artist Profile & EPK`,
          `${artist.stageName} – Wasifu wa Msanii PALOWI`
        )
      : t('Artist Not Found – PALOWI', 'Msanii Hajapatikana – PALOWI'),
    artist ? artist.oneLineIntro : t('PALOWI official artist roster profile.', 'Wasifu rasmi wa msanii wa PALOWI.')
  );

  if (!artist) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-28 text-center">
        <p className="text-xs font-medium text-[#525252]">{t('PALOWI Roster', 'Orodha ya PALOWI')}</p>
        <h1 className="font-display text-3xl font-bold mt-3">
          {t('Artist profile not found', 'Wasifu wa msanii haujapatikana')}
        </h1>
        <Link
          to="/ecosystem"
          className="inline-block mt-6 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3"
        >
          {t('Back to Ecosystem', 'Rudi Kwenye Mfumo')}
        </Link>
      </div>
    );
  }

  const bookingWhatsAppUrl = `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    isSw
      ? `Habari Usimamizi wa PALOWI,\n\nNinawasiliana kuhusu ${artist.stageName} (${artist.fullName}) kwa ajili ya bookings, habari, au ushirikiano.`
      : `Hello PALOWI Management,\n\nI am reaching out regarding ${artist.stageName} (${artist.fullName}) for bookings, media, or collaborations.`
  )}`;

  return (
    <div>
      {/* 1. Artist EPK Hero */}
      <section className="border-b border-[#e4e4e0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
          <Link
            to="/ecosystem"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#525252] hover:text-[#0a0a0a] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('Back to PALOWI Ecosystem', 'Rudi Kwenye Mfumo wa PALOWI')}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Portrait (Landscape 16:10 to match original photography without cropping) */}
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] bg-[#0a0a0a] border border-[#e4e4e0] overflow-hidden relative">
                <EditorialImage
                  src={artist.portraitImage}
                  alt={`${artist.stageName} (${artist.fullName}) official artist portrait`}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Identity & Quick Links */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-medium text-[#826528]">
                  {artist.rosterNumber} · {artist.division}
                </p>

                <div>
                  <h1
                    className="font-display font-bold tracking-tight leading-[0.98] text-[#0a0a0a] text-balance"
                    style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.25rem)' }}
                  >
                    {artist.stageName}
                  </h1>
                  <p className="text-sm text-[#525252] mt-2">
                    {artist.fullName} · G.I.G = <strong className="text-[#0a0a0a]">{artist.nameMeaning}</strong> · {artist.base}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-[#0a0a0a] leading-relaxed max-w-2xl">
                  {artist.oneLineIntro}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={artist.contact.musicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3.5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
                  >
                    <Music className="w-4 h-4" />
                    {t(`Listen to KUTA on ${artist.contact.musicPlatform}`, `Sikiliza KUTA kwenye ${artist.contact.musicPlatform}`)}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={artist.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-5 py-3.5 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
                  >
                    <Instagram className="w-4 h-4" />
                    {artist.contact.instagramHandle}
                  </a>
                  <a
                    href={`mailto:${artist.contact.email}`}
                    className="inline-flex items-center gap-2 border border-[#e4e4e0] text-[#0a0a0a] text-xs font-medium px-5 py-3.5 hover:border-[#0a0a0a] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    {t('Press & Bookings', 'Habari & Bookings')}
                  </a>
                </div>
              </div>

              {/* Quick Specification Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#e4e4e0]">
                <div>
                  <p className="text-xs text-[#525252]">{t('Profession', 'Taaluma')}</p>
                  <p className="text-sm font-semibold text-[#0a0a0a] mt-1">
                    {artist.role}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#525252]">{t('Core Identity', 'Utambulisho Mkuu')}</p>
                  <p className="text-sm font-semibold text-[#0a0a0a] mt-1">
                    {artist.coreIdentity}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#525252]">{t('Primary Market', 'Soko Kuu')}</p>
                  <p className="text-sm font-semibold text-[#0a0a0a] mt-1">
                    {artist.primaryMarket}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Biography & Identity */}
      <section className="bg-[#f5f2eb] border-b border-[#e4e4e0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0a0a0a]/15 pb-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                {t('Artist Biography', 'Wasifu wa Msanii')}
              </h2>

              <div className="inline-flex border border-[#0a0a0a]/20 bg-white p-0.5" role="group" aria-label={t('Biography format', 'Muundo wa wasifu')}>
                <button
                  type="button"
                  aria-pressed={bioMode === 'official'}
                  onClick={() => setBioMode('official')}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    bioMode === 'official'
                      ? 'bg-[#0a0a0a] text-white'
                      : 'text-[#525252] hover:text-[#0a0a0a]'
                  }`}
                >
                  {t('Official Bio', 'Wasifu Rasmi')}
                </button>
                <button
                  type="button"
                  aria-pressed={bioMode === 'short'}
                  onClick={() => setBioMode('short')}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    bioMode === 'short'
                      ? 'bg-[#0a0a0a] text-white'
                      : 'text-[#525252] hover:text-[#0a0a0a]'
                  }`}
                >
                  {t('Short Bio', 'Wasifu Mfupi')}
                </button>
              </div>
            </div>

            {bioMode === 'official' ? (
              <div className="space-y-4 text-base text-[#262626] leading-relaxed">
                {artist.officialBio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="text-base text-[#262626] leading-relaxed">{artist.shortBio}</p>
            )}

            <div className="bg-white border border-[#e4e4e0] p-6 space-y-2">
              <p className="text-xs font-semibold text-[#826528]">{t('Audience Promise', 'Ahadi kwa Wasikilizaji')}</p>
              <p className="text-sm text-[#0a0a0a] leading-relaxed">
                {artist.audiencePromise}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#e4e4e0] p-7 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#525252]">{t('Creative Purpose', 'Dhumuni la Sanaa')}</p>
                <p className="text-sm text-[#0a0a0a] leading-relaxed mt-1.5">
                  {artist.creativePurpose}
                </p>
              </div>

              <div className="pt-4 border-t border-[#e4e4e0]">
                <p className="text-xs font-medium text-[#525252] mb-2.5">{t('Core Themes', 'Mada Kuu')}</p>
                <ul className="space-y-1.5 text-sm text-[#0a0a0a]">
                  {artist.coreThemes.map((theme) => (
                    <li key={theme} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#b8964c]">
                        —
                      </span>
                      <span>{theme}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#e4e4e0]">
                <p className="text-xs font-medium text-[#525252] mb-2">
                  {t('Artistic Values', 'Maadili ya Kisanaa')}
                </p>
                <p className="text-sm text-[#0a0a0a] leading-relaxed">
                  {artist.artisticValues.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Music Projects & Working Catalogue */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 space-y-16">
        <div>
          <div className="max-w-2xl pb-8 border-b border-[#e4e4e0]">
            <p className="text-xs font-medium text-[#525252]">{t('Discography & Roadmap', 'Kazi za Muziki & Mwelekeo')}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              {t('Projects & Narrative Arc', 'Miradi & Hadithi ya Muziki')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {artist.projects.map((project) => (
              <div
                key={project.title}
                className="border border-[#e4e4e0] bg-white p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#525252]">{project.type}</span>
                    <span
                      className={`font-medium ${
                        project.status === 'Released'
                          ? 'text-[#0a0a0a]'
                          : 'text-[#826528]'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Disc3 className="w-5 h-5 text-[#0a0a0a] shrink-0" />
                    <h3 className="font-display text-2xl font-bold text-[#0a0a0a]">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#525252] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#e4e4e0] space-y-3">
                  {project.note && (
                    <p className="text-xs text-[#525252]">{project.note}</p>
                  )}
                  {project.listenUrl && (
                    <a
                      href={project.listenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#0a0a0a] text-white text-xs font-medium px-4 py-2.5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
                    >
                      {t('Stream on Audiomack', 'Sikiliza Audiomack')} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Working Catalogue & Sound Direction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-[#e4e4e0]">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h3 className="font-display text-2xl font-bold">
                {t('Selected Working Catalogue', 'Orodha Teule ya Kazi')}
              </h3>
              <p className="text-xs text-[#525252] mt-1">
                {t(
                  'Working release credits listed for industry reference prior to final distributor verification.',
                  'Taarifa za nyimbo za awali kwa kumbukumbu za tasnia kabla ya uthibitisho wa mwisho wa msambazaji.'
                )}
              </p>
            </div>

            <div className="border border-[#e4e4e0] divide-y divide-[#e4e4e0]">
              {artist.workingCatalogue.map((track) => (
                <div
                  key={track.title}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white"
                >
                  <div>
                    <p className="font-display text-base font-semibold text-[#0a0a0a]">
                      {track.title}
                    </p>
                    <p className="text-xs text-[#525252] mt-0.5">{track.credits}</p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#525252] shrink-0">
                    {track.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0a0a0a] text-white p-8 space-y-5">
              <WaveformMark
                className="w-48 h-8"
                strokeColor="#ffffff"
                accentColor="#b8964c"
              />
              <h3 className="font-display text-2xl font-bold">
                {t('Sound & Creative Direction', 'Mwelekeo wa Sauti & Ubunifu')}
              </h3>
              <div className="space-y-3 text-sm text-neutral-300 leading-relaxed">
                <p>
                  <strong className="text-white">{t('Genre:', 'Aina:')}</strong>{' '}
                  {artist.soundDirection.genre} ({artist.soundDirection.direction})
                </p>
                <p>
                  <strong className="text-white">{t('Sonic Palette:', 'Sauti Kuu:')}</strong>{' '}
                  {artist.soundDirection.sonicElements}
                </p>
                <p>
                  <strong className="text-white">{t('Cultural Context:', 'Muktadha wa Utamaduni:')}</strong>{' '}
                  {artist.soundDirection.languageContext}
                </p>
                <p>
                  <strong className="text-white">{t('Creative Study References:', 'Marejeo ya Kisanaa:')}</strong>{' '}
                  {artist.soundDirection.influences.join(', ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Positioning, Opportunities & Industry Contact */}
      <section className="bg-[#f7f7f5] border-t border-[#e4e4e0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium text-[#525252]">
              {t('Artist Positioning', 'Msimamo wa Msanii')}
            </p>
            <h2 className="font-display text-3xl font-bold">
              {t('What Distinguishes Shakil G.I.G', 'Kinachomtofautisha Shakil G.I.G')}
            </h2>
            <div className="space-y-4">
              {artist.positioningPillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="border-t border-[#0a0a0a]/15 pt-4 flex items-start gap-4"
                >
                  <span className="font-mono text-xs tabular-nums text-[#525252] pt-0.5">
                    0{idx + 1}.
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0a0a0a]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#525252] mt-1">{pillar.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#e4e4e0] p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs font-medium text-[#826528]">
                {t('Press, Bookings & Partnerships', 'Habari, Bookings & Ushirikiano')}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                {t('Professional Opportunities', 'Fursa za Kikazi')}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#525252]">
                {artist.opportunities.map((opp) => (
                  <li key={opp} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#0a0a0a]">
                      —
                    </span>
                    <span>{opp}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#525252] pt-2 leading-relaxed">
                {t(
                  'All collaborations, performances, and partnerships are subject to mutual agreement and formal confirmation.',
                  'Ushirikiano wote, maonyesho, na mikataba vinategemea makubaliano ya pande zote mbili na uthibitisho rasmi.'
                )}
              </p>
            </div>

            <div className="pt-6 border-t border-[#e4e4e0] space-y-4">
              <div className="text-xs text-[#525252] space-y-1">
                <p>
                  <strong className="text-[#0a0a0a]">{t('Official Email:', 'Barua Pepe Rasmi:')}</strong>{' '}
                  {artist.contact.email}
                </p>
                <p>
                  <strong className="text-[#0a0a0a]">Instagram:</strong>{' '}
                  {artist.contact.instagramHandle} · {artist.base}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${artist.contact.email}?subject=${encodeURIComponent(
                    'Booking / Press Inquiry — Shakil G.I.G (PALOWI)'
                  )}`}
                  className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3.5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  {t('Email Artist Desk', 'Tuma Barua Pepe')}
                </a>
                <a
                  href={bookingWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-6 py-3.5 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t('WhatsApp Management', 'WhatsApp Usimamizi')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
