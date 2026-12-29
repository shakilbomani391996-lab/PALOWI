import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { roster } from '../data/roster';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { WaveformMark } from '../components/WaveformMark';

const communityLooks = [
  {
    src: '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png',
    caption: 'Palowi® Script Tee — White · Vinyl Studio',
    to: '/product/palowi-vinyl-session-script-tee',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_uq5gyguq5gyguq5g_161e58f6.jpeg',
    caption: 'Palowi® Script Tee — Black · Night Shift',
    to: '/product/palowi-script-tee-black',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.jpeg',
    caption: 'Palowi® Script Tee & Shorts Set · Heather Grey',
    to: '/product/palowi-script-two-piece-set-grey',
  },
  {
    src: '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png',
    caption: 'Palowi® Script Tee — White · Street Portrait',
    to: '/product/palowi-script-tee-white',
  },
] as const;

const roleOptions = [
  { en: 'Wearer & Supporter', sw: 'Mvaaji & Mfuasi' },
  { en: 'Artist / Musician', sw: 'Msanii / Mwanamuziki' },
  { en: 'Creative / Photographer / Stylist', sw: 'Mbunifu / Mpiga Picha / Mwanamitindo' },
  { en: 'Athlete', sw: 'Mwanamichezo' },
  { en: 'Brand / Cultural Organizer', sw: 'Chapa / Mratibu wa Utamaduni' },
] as const;

const cityOptions = [
  { en: 'Dar es Salaam', sw: 'Dar es Salaam' },
  { en: 'Arusha', sw: 'Arusha' },
  { en: 'Mwanza', sw: 'Mwanza' },
  { en: 'Dodoma', sw: 'Dodoma' },
  { en: 'Zanzibar', sw: 'Zanzibar' },
  { en: 'East Africa', sw: 'Afrika Mashariki' },
  { en: 'Diaspora / Global', sw: 'Diaspora / Nje ya Nchi' },
] as const;

export function PalowiansPage() {
  const { isSw, t } = useLanguage();

  useDocumentTitle(
    t(
      'PALOWIANS – Community Space | Stay True, Stay You',
      'PALOWIANS – Eneo la Jamii | Stay True, Stay You'
    ),
    t(
      'Join PALOWIANS — the official community space uniting streetwear wearers, artists, creatives, and athletes under Passion, Love, and Wisdom.',
      'Jiunge na PALOWIANS — jumuiya rasmi inayowaunganisha wapenzi wa mavazi ya mtaa, wasanii, wabunifu, na wanamichezo chini ya Shauku, Upendo, na Hekima.'
    )
  );

  const communityPillars = [
    {
      index: '01',
      title: t('Early Drop Access', 'Taarifa za Mapema za Matoleo'),
      detail: t(
        'Direct studio notifications on limited Script Collection restocks and upcoming Life Frequency, PALOWI Luxury, and Special Drops.',
        'Taarifa za moja kwa moja kutoka studio kuhusu bidhaa mpya za Script Collection na matoleo yajayo ya Life Frequency, PALOWI Luxury, na Special Drops.'
      ),
    },
    {
      index: '02',
      title: t('Sound & Studio Sessions', 'Vikao vya Muziki & Studio'),
      detail: t(
        'Invitations to Dar es Salaam listening rooms, creative pop-ups, and music rollouts with PALOWI roster talent including Shakil G.I.G.',
        'Mialiko ya usikilizaji wa muziki Dar es Salaam, pop-ups za ubunifu, na uzinduzi wa kazi pamoja na wasanii wa PALOWI akiwemo Shakil G.I.G.'
      ),
    },
    {
      index: '03',
      title: t('Creative & Visual Exchange', 'Ushirikiano wa Ubunifu & Picha'),
      detail: t(
        'A direct bridge for stylists, photographers, filmmakers, and athletes ready to collaborate on campaigns and cultural storytelling.',
        'Daraja la moja kwa moja kwa wanamitindo, wapiga picha, watengeneza filamu, na wanamichezo wanaotaka kushirikiana kwenye kampeni za utamaduni.'
      ),
    },
    {
      index: '04',
      title: t('Code of the Wave', 'Kanuni ya Wimbi'),
      detail: t(
        'Every PALOWIAN moves with balance through ups and downs: Stay strong, stay loving, stay wise, stay real, stay PALOWI.',
        'Kila mwana-PALOWIANS anatembea kwa msimamo katika kupanda na kushuka: Kaa imara, kaa na upendo, kaa na hekima, stay PALOWI.'
      ),
    },
  ];

  const [role, setRole] = useState<string>(roleOptions[0].en);
  const [city, setCity] = useState<string>(cityOptions[0].en);
  const [memberName, setMemberName] = useState('');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');

  const inauguralArtist = roster[0];

  const checkInMessage = isSw
    ? `Habari Studio ya PALOWI — Usajili wa Jamii ya PALOWIANS,\n\nJina: ${memberName.trim() || 'Halijawekwa'}\nNafasi: ${role}\nMji / Eneo: ${city}\nInstagram: ${instagramHandle.trim() || 'Halijawekwa'}\n\nUjumbe:\n${note.trim()}`
    : `Hello PALOWI Studio — PALOWIANS Community Check-In,\n\nName: ${memberName.trim() || 'Not specified'}\nRole: ${role}\nLocation: ${city}\nInstagram: ${instagramHandle.trim() || 'Not specified'}\n\nNote:\n${note.trim()}`;

  const whatsappCheckInUrl = `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodeURIComponent(checkInMessage)}`;
  const emailCheckInUrl = `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(`[PALOWIANS Check-In] ${role} — ${city}`)}&body=${encodeURIComponent(checkInMessage)}`;

  const handleCheckInSubmit = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!memberName.trim() || !note.trim()) {
      e.preventDefault();
      setFormError(
        t(
          'Please enter your name and a short note before sending your check-in.',
          'Tafadhali weka jina lako na ujumbe mfupi kabla ya kutuma.'
        )
      );
      return;
    }
    setFormError('');
  };

  return (
    <div>
      {/* 1. PALOWIANS Hero */}
      <section className="border-b border-[#e4e4e0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-22 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <p className="text-xs font-medium text-[#826528]">
                {t(
                  'PALOWIANS · Official Community Space · Est. 2021',
                  'PALOWIANS · Eneo Rasmi la Jamii · Tangu 2021'
                )}
              </p>
              <h1
                className="font-display font-bold tracking-tight leading-[0.98] text-[#0a0a0a] text-balance"
                style={{ fontSize: 'clamp(2.4rem, 4.3vw, 4.1rem)' }}
              >
                PALOWIANS.
                <br />
                {t('Wear the Frequency.', 'Vaa Wimbi la Maisha.')}
              </h1>
              <p className="text-base sm:text-lg text-[#525252] leading-relaxed max-w-2xl">
                <strong className="text-[#0a0a0a] font-semibold">PALOWIANS</strong>{' '}
                {t(
                  'is the living circle behind the label—uniting supporters, hip-hop artists, visual creatives, and disciplined athletes from Dar es Salaam to the world under ',
                  'ni jamii iliyo nyuma ya chapa — ikiwaunganisha wafuasi, wasanii wa muziki, wabunifu wa picha, na wanamichezo kutoka Dar es Salaam hadi duniani chini ya '
                )}
                <strong className="text-[#0a0a0a] font-semibold">
                  {t('Passion, Love, and Wisdom', 'Shauku, Upendo, na Hekima')}
                </strong>
                .
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#join-palowians"
                  className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-7 py-4 hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Join PALOWIANS Circle', 'Jiunge na PALOWIANS')} <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={brandConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-6 py-4 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap shrink-0"
                >
                  <Instagram className="w-4 h-4" />
                  {t('Follow', 'Tufuate')} {brandConfig.contact.instagramHandle}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#e4e4e0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <WaveformMark className="w-52 h-8" />
              <p className="text-xs text-[#525252]">
                {brandConfig.sloganPrimary} · {brandConfig.sloganSecondary}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[3/4] lg:h-full bg-[#f7f7f5] border border-[#e4e4e0] overflow-hidden relative">
              <EditorialImage
                src="/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png"
                alt="PALOWIANS community editorial lookbook in Script Tee White"
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 text-white pointer-events-none flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#b8964c] font-medium">JIVIKE UPALOWI</p>
                  <p className="font-display text-base font-semibold mt-0.5">
                    {t('Script Collection · Community Uniform', 'Script Collection · Vazi la Jamii')}
                  </p>
                </div>
                <span className="font-mono text-xs text-neutral-200 shrink-0">
                  {brandConfig.contact.instagramHandle}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Pillars of PALOWIANS */}
      <section className="bg-[#f5f2eb] border-b border-[#e4e4e0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="max-w-2xl pb-10 border-b border-[#0a0a0a]/15">
            <p className="text-xs font-medium text-[#826528]">
              {t('Community Culture', 'Utamaduni wa Jamii')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1.5 text-balance">
              {t('What It Means to Be a PALOWIAN', 'Maana ya Kuwa Mwana-PALOWIANS')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
            {communityPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-white border border-[#e4e4e0] p-6 space-y-3"
              >
                <span className="font-mono text-xs tabular-nums text-[#826528]">
                  {pillar.index}.
                </span>
                <h3 className="font-display text-lg font-bold text-[#0a0a0a]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. JIVIKE UPALOWI — Community Lookbook */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#e4e4e0]">
          <div>
            <p className="text-xs font-medium text-[#525252]">
              JIVIKE UPALOWI · {brandConfig.contact.instagramHandle}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1.5">
              {t('Worn by the Community', 'Ikivaliwa na Jamii Yetu')}
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0a0a0a] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            {t('Shop Script Collection', 'Nunua Script Collection')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
          {communityLooks.map((look) => (
            <Link
              key={look.src}
              to={look.to}
              className="group block border border-[#e4e4e0] bg-[#f7f7f5] hover:border-[#0a0a0a] transition-colors overflow-hidden"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <EditorialImage
                  src={look.src}
                  alt={look.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 bg-white border-t border-[#e4e4e0] flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#0a0a0a] truncate">
                  {look.caption}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#525252] group-hover:text-[#0a0a0a] shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Culture Spotlight: Roster & Code */}
      <section className="bg-[#0a0a0a] text-white border-y border-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium text-[#b8964c]">
              {t('Music & Culture · Dar es Salaam', 'Muziki & Utamaduni · Dar es Salaam')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-balance">
              {brandConfig.sloganFrequency}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
              {t(
                'PALOWIANS extends beyond clothing into music, storytelling, and creative entrepreneurship—championed by inaugural roster artist ',
                'PALOWIANS inavuka mipaka ya mavazi hadi kwenye muziki, usimulizi wa hadithi, na ujasiriamali wa kibunifu — ukiongozwa na msanii wetu wa kwanza '
              )}
              <strong className="text-white">{inauguralArtist?.stageName}</strong>{' '}
              ({inauguralArtist?.nameMeaning}){' '}
              {t(
                'and our wider network of Tanzanian creatives.',
                'na mtandao wetu mpana wa wabunifu wa Tanzania.'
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

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            {inauguralArtist && (
              <Link
                to={`/artists/${inauguralArtist.slug}`}
                className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] text-xs font-medium px-6 py-3.5 hover:bg-[#f5f2eb] transition-colors whitespace-nowrap"
              >
                {t(`Explore ${inauguralArtist.stageName}`, `Mjue ${inauguralArtist.stageName}`)}{' '}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border border-white/40 text-white text-xs font-medium px-6 py-3.5 hover:border-white transition-colors whitespace-nowrap"
            >
              {t('Read Brand Bible', 'Soma Mwongozo wa Chapa')}
            </Link>
          </div>
        </div>
      </section>

      {/* 5. PALOWIANS Circle Check-In Form */}
      <section
        id="join-palowians"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium text-[#826528]">
              {t('Join PALOWIANS · Direct Studio Circle', 'Jiunge na PALOWIANS · Duara la Studio')}
            </p>
            <h2 className="font-display text-3xl font-bold text-balance">
              {t('Check In With the PALOWI Community', 'Ungana na Jamii ya PALOWI')}
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              {t(
                'Introduce yourself to the Dar es Salaam studio for early drop notifications, listening session invites, creative meetups, or to share how you wear PALOWI.',
                'Jitambulishe kwa studio ya Dar es Salaam ili kupata taarifa za mapema za matoleo, mialiko ya vikao vya muziki, mikutano ya wabunifu, au kushiriki muonekano wako wa PALOWI.'
              )}
            </p>
            <div className="bg-[#f5f2eb] border border-[#e4e4e0] p-6 space-y-2 text-xs text-[#525252]">
              <p className="font-semibold text-[#0a0a0a]">
                {t(
                  `Tag ${brandConfig.contact.instagramHandle} on Instagram`,
                  `Tu-tag ${brandConfig.contact.instagramHandle} Instagram`
                )}
              </p>
              <p>
                {t(
                  'Share your fit with #JivikeUpalowi or #StayPALOWI to connect with the community.',
                  'Shiriki muonekano wako kwa #JivikeUpalowi au #StayPALOWI kuungana na jamii.'
                )}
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
                  htmlFor="palowians-role"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  {t('Community Role', 'Nafasi Yako')}
                </label>
                <select
                  id="palowians-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                >
                  {roleOptions.map((option) => (
                    <option key={option.en} value={option.en}>
                      {isSw ? option.sw : option.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="palowians-city"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  {t('City / Region', 'Mji / Mkoa')}
                </label>
                <select
                  id="palowians-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                >
                  {cityOptions.map((option) => (
                    <option key={option.en} value={option.en}>
                      {isSw ? option.sw : option.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="palowians-name"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  {t('Your Name *', 'Jina Lako *')}
                </label>
                <input
                  id="palowians-name"
                  type="text"
                  required
                  maxLength={100}
                  value={memberName}
                  onChange={(e) => {
                    setMemberName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder={t('Your name', 'Jina lako')}
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                />
              </div>

              <div>
                <label
                  htmlFor="palowians-ig"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  {t('Instagram Handle (Optional)', 'Jina la Instagram (Si lazima)')}
                </label>
                <input
                  id="palowians-ig"
                  type="text"
                  maxLength={80}
                  value={instagramHandle}
                  onChange={(e) => setInstagramHandle(e.target.value)}
                  placeholder={t('@username', '@jina_lako')}
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="palowians-note"
                className="block text-xs font-medium text-[#525252] mb-1.5"
              >
                {t('Your Story / Message *', 'Hadithi / Ujumbe Wako *')}
              </label>
              <textarea
                id="palowians-note"
                rows={4}
                required
                maxLength={800}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder={t(
                  'Tell us what PALOWI means to you, your creative craft, or drop updates you want to hear about...',
                  'Tuambie PALOWI ina maana gani kwako, sanaa yako, au matoleo unayotaka kufuatilia...'
                )}
                className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {formError}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={whatsappCheckInUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCheckInSubmit}
                className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3.5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                {t('Check In via WhatsApp', 'Jiunge kupitia WhatsApp')}
              </a>
              <a
                href={emailCheckInUrl}
                onClick={handleCheckInSubmit}
                className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-6 py-3.5 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                {t('Send via Email', 'Tuma kwa Barua Pepe')}
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
