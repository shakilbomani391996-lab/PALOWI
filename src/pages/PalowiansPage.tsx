import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { roster } from '../data/roster';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EditorialImage } from '../components/EditorialImage';
import { WaveformMark } from '../components/WaveformMark';

const communityPillars = [
  {
    index: '01',
    title: 'Early Drop Access',
    detail:
      'Direct studio notifications on limited Script Collection restocks and upcoming Life Frequency, PALOWI Luxury, and Special Drops.',
  },
  {
    index: '02',
    title: 'Sound & Studio Sessions',
    detail:
      'Invitations to Dar es Salaam listening rooms, creative pop-ups, and music rollouts with PALOWI roster talent including Shakil G.I.G.',
  },
  {
    index: '03',
    title: 'Creative & Visual Exchange',
    detail:
      'A direct bridge for stylists, photographers, filmmakers, and athletes ready to collaborate on campaigns and cultural storytelling.',
  },
  {
    index: '04',
    title: 'Code of the Wave',
    detail:
      'Every PALOWIAN moves with balance through ups and downs: Stay strong, stay loving, stay wise, stay real, stay PALOWI.',
  },
] as const;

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
  'Wearer & Supporter',
  'Artist / Musician',
  'Creative / Photographer / Stylist',
  'Athlete',
  'Brand / Cultural Organizer',
] as const;

const cityOptions = [
  'Dar es Salaam',
  'Arusha',
  'Mwanza',
  'Dodoma',
  'Zanzibar',
  'East Africa',
  'Diaspora / Global',
] as const;

export function PalowiansPage() {
  useDocumentTitle(
    'PALOWIANS – Community Space | Stay True, Stay You',
    'Join PALOWIANS — the official community space uniting streetwear wearers, artists, creatives, and athletes under Passion, Love, and Wisdom.'
  );

  const [role, setRole] = useState<string>(roleOptions[0]);
  const [city, setCity] = useState<string>(cityOptions[0]);
  const [memberName, setMemberName] = useState('');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');

  const inauguralArtist = roster[0];

  const checkInMessage = `Hello PALOWI Studio — PALOWIANS Community Check-In,\n\nName: ${memberName.trim() || 'Not specified'}\nRole: ${role}\nLocation: ${city}\nInstagram: ${instagramHandle.trim() || 'Not specified'}\n\nNote:\n${note.trim()}`;

  const whatsappCheckInUrl = `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodeURIComponent(checkInMessage)}`;
  const emailCheckInUrl = `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(`[PALOWIANS Check-In] ${role} — ${city}`)}&body=${encodeURIComponent(checkInMessage)}`;

  const handleCheckInSubmit = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!memberName.trim() || !note.trim()) {
      e.preventDefault();
      setFormError('Please enter your name and a short note before sending your check-in.');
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
                PALOWIANS · Official Community Space · Est. 2021
              </p>
              <h1
                className="font-display font-bold tracking-tight leading-[0.98] text-[#0a0a0a] text-balance"
                style={{ fontSize: 'clamp(2.4rem, 4.3vw, 4.1rem)' }}
              >
                PALOWIANS.
                <br />
                Wear the Frequency.
              </h1>
              <p className="text-base sm:text-lg text-[#525252] leading-relaxed max-w-2xl">
                <strong className="text-[#0a0a0a] font-semibold">PALOWIANS</strong> is the
                living circle behind the label—uniting supporters, hip-hop artists,
                visual creatives, and disciplined athletes from Dar es Salaam to the world
                under{' '}
                <strong className="text-[#0a0a0a] font-semibold">
                  Passion, Love, and Wisdom
                </strong>
                .
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#join-palowians"
                  className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-7 py-4 hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
                >
                  Join PALOWIANS Circle <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={brandConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-6 py-4 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap shrink-0"
                >
                  <Instagram className="w-4 h-4" />
                  Follow {brandConfig.contact.instagramHandle}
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
                    Script Collection · Community Uniform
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
            <p className="text-xs font-medium text-[#826528]">Community Culture</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1.5 text-balance">
              What It Means to Be a PALOWIAN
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
              Worn by the Community
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0a0a0a] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Shop Script Collection <ArrowRight className="w-4 h-4" />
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
              Music &amp; Culture · Dar es Salaam
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-balance">
              {brandConfig.sloganFrequency}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
              PALOWIANS extends beyond clothing into music, storytelling, and creative
              entrepreneurship—championed by inaugural roster artist{' '}
              <strong className="text-white">{inauguralArtist?.stageName}</strong>{' '}
              ({inauguralArtist?.nameMeaning}) and our wider network of Tanzanian creatives.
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
                Explore {inauguralArtist.stageName} <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border border-white/40 text-white text-xs font-medium px-6 py-3.5 hover:border-white transition-colors whitespace-nowrap"
            >
              Read Brand Bible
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
              Join PALOWIANS · Direct Studio Circle
            </p>
            <h2 className="font-display text-3xl font-bold text-balance">
              Check In With the PALOWI Community
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              Introduce yourself to the Dar es Salaam studio for early drop notifications,
              listening session invites, creative meetups, or to share how you wear PALOWI.
            </p>
            <div className="bg-[#f5f2eb] border border-[#e4e4e0] p-6 space-y-2 text-xs text-[#525252]">
              <p className="font-semibold text-[#0a0a0a]">
                Tag {brandConfig.contact.instagramHandle} on Instagram
              </p>
              <p>
                Share your fit with #JivikeUpalowi or #StayPALOWI to connect with the
                community.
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
                  Community Role
                </label>
                <select
                  id="palowians-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                >
                  {roleOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="palowians-city"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  City / Region
                </label>
                <select
                  id="palowians-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                >
                  {cityOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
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
                  Your Name *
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
                  placeholder="Your name"
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                />
              </div>

              <div>
                <label
                  htmlFor="palowians-ig"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  Instagram Handle (Optional)
                </label>
                <input
                  id="palowians-ig"
                  type="text"
                  maxLength={80}
                  value={instagramHandle}
                  onChange={(e) => setInstagramHandle(e.target.value)}
                  placeholder="@username"
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="palowians-note"
                className="block text-xs font-medium text-[#525252] mb-1.5"
              >
                Your Story / Message *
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
                placeholder="Tell us what PALOWI means to you, your creative craft, or drop updates you want to hear about..."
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
                Check In via WhatsApp
              </a>
              <a
                href={emailCheckInUrl}
                onClick={handleCheckInSubmit}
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
