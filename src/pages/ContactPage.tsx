import { useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  const { isSw, t } = useLanguage();

  useDocumentTitle(
    t(
      'Contact – PALOWI | Studio Orders & Talent Management',
      'Mawasiliano – PALOWI | Oda za Studio & Usimamizi wa Vipaji'
    ),
    t(
      'Connect with PALOWI via WhatsApp, Instagram, or official email for streetwear orders, artist/athlete management, and brand collaborations.',
      'Wasiliana na PALOWI kupitia WhatsApp, Instagram, au barua pepe rasmi kwa oda za mavazi, usimamizi wa wasanii/wanamichezo, na ushirikiano wa chapa.'
    )
  );

  const [copiedField, setCopiedField] = useState<string>('');
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Order & Sizing');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const composedText = isSw
    ? `Habari Studio ya PALOWI,\n\nJina: ${name.trim() || 'Mgeni'}\nMada: ${topic}\n\n${message.trim()}`
    : `Hello PALOWI Studio,\n\nName: ${name.trim() || 'Guest'}\nTopic: ${topic}\n\n${message.trim()}`;

  const whatsappDirect = `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodeURIComponent(composedText)}`;
  const mailtoDirect = `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(`[PALOWI] ${topic}`)}&body=${encodeURIComponent(composedText)}`;

  const handleComposerSend = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!message.trim()) {
      e.preventDefault();
      setFormError(
        t(
          'Please enter your message before launching WhatsApp or Email.',
          'Tafadhali andika ujumbe wako kabla ya kufungua WhatsApp au Barua Pepe.'
        )
      );
      return;
    }
    setFormError('');
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20">
      {/* Header */}
      <div className="max-w-2xl pb-12 border-b border-[#e4e4e0]">
        <p className="text-xs font-medium text-[#525252]">
          {t(
            'PALOWI Studio & Management Desk · Dar es Salaam, Tanzania',
            'Studio ya PALOWI & Dawati la Usimamizi · Dar es Salaam, Tanzania'
          )}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3 tracking-tight">
          {t('Contact & Direct Desk', 'Mawasiliano & Dawati la Moja kwa Moja')}
        </h1>
        <p className="text-base text-[#525252] mt-4 leading-relaxed">
          {t(
            'Reach our studio directly for garment orders, sizing guidance, or Artist, Creative, Brand, and Athlete management inquiries. Stay PALOWI.',
            'Wasiliana na studio yetu moja kwa moja kwa oda za mavazi, ushauri wa saizi, au maswali ya usimamizi wa Wasanii, Wabunifu, Chapa, na Wanamichezo. Stay PALOWI.'
          )}
        </p>
      </div>

      {/* 3 Official Contact Channels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12 border-b border-[#e4e4e0]">
        {/* WhatsApp */}
        <div className="border border-[#e4e4e0] p-7 flex flex-col justify-between space-y-6 bg-white">
          <div className="space-y-3">
            <MessageCircle className="w-5 h-5 text-[#0a0a0a]" />
            <h2 className="font-display text-xl font-bold">{t('WhatsApp Studio', 'Studio ya WhatsApp')}</h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              {t(
                'Fastest channel for placing garment orders, confirming stock, and booking management consultations.',
                'Njia ya haraka zaidi ya kuagiza mavazi, kuthibitisha upatikanaji, na kupanga mazungumzo ya usimamizi.'
              )}
            </p>
            <p className="font-mono text-xs text-[#0a0a0a] pt-1 tabular-nums">
              <a
                href={`tel:+${brandConfig.contact.whatsappNumber}`}
                className="hover:underline underline-offset-4"
              >
                {brandConfig.contact.whatsappDisplay}
              </a>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${brandConfig.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#0a0a0a] text-white text-xs font-medium py-3 px-4 hover:bg-neutral-800 transition-colors whitespace-nowrap"
            >
              {t('Chat Now', 'Zungumza Sasa')} <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() =>
                handleCopy(brandConfig.contact.whatsappDisplay, 'whatsapp')
              }
              aria-label={t('Copy WhatsApp number', 'Nakili namba ya WhatsApp')}
              className="p-3 border border-[#e4e4e0] hover:border-[#0a0a0a] transition-colors"
            >
              {copiedField === 'whatsapp' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Instagram */}
        <div className="border border-[#e4e4e0] p-7 flex flex-col justify-between space-y-6 bg-white">
          <div className="space-y-3">
            <Instagram className="w-5 h-5 text-[#0a0a0a]" />
            <h2 className="font-display text-xl font-bold">Instagram</h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              {t(
                'Follow editorial lookbooks, upcoming limited drop announcements, and PALOWI-managed artists, athletes, and creatives.',
                'Fuatilia picha za muonekano, matangazo ya matoleo mapya, na wasanii, wanamichezo, pamoja na wabunifu wa PALOWI.'
              )}
            </p>
            <p className="font-mono text-xs text-[#0a0a0a] pt-1">
              {brandConfig.contact.instagramHandle}
            </p>
          </div>
          <a
            href={brandConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium py-3 px-4 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
          >
            {t('Follow', 'Tufuate')} {brandConfig.contact.instagramHandle}{' '}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Official Email */}
        <div className="border border-[#e4e4e0] p-7 flex flex-col justify-between space-y-6 bg-white">
          <div className="space-y-3">
            <Mail className="w-5 h-5 text-[#0a0a0a]" />
            <h2 className="font-display text-xl font-bold">{t('Official Email', 'Barua Pepe Rasmi')}</h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              {t(
                'For talent representation, brand collaborations, festival & album drops, and global press inquiries.',
                'Kwa uwakilishi wa vipaji, ushirikiano wa chapa, matoleo ya albamu na matamasha, na maswali ya habari.'
              )}
            </p>
            <p className="font-mono text-xs text-[#0a0a0a] pt-1">
              {brandConfig.contact.email}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${brandConfig.contact.email}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium py-3 px-4 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
            >
              {t('Send Email', 'Tuma Barua Pepe')} <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => handleCopy(brandConfig.contact.email, 'email')}
              aria-label={t('Copy official email', 'Nakili barua pepe rasmi')}
              className="p-3 border border-[#e4e4e0] hover:border-[#0a0a0a] transition-colors"
            >
              {copiedField === 'email' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Direct Message Composer & Studio Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-14">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-bold mb-2">
            {t('Prepare a Direct Studio Message', 'Andaa Ujumbe wa Moja kwa Moja Kwenda Studio')}
          </h2>
          <p className="text-sm text-[#525252] mb-6">
            {t(
              'Compose your order question or management inquiry below and launch it directly in WhatsApp or your email app.',
              'Andika swali lako la oda au ombi la usimamizi hapa chini na ulitume moja kwa moja kupitia WhatsApp au barua pepe.'
            )}
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            noValidate
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  {t('Your Name', 'Jina Lako')}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('Your name', 'Jina lako')}
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
                >
                  {t('Inquiry Topic', 'Mada ya Swali')}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
                >
                  <option value="Order & Sizing">{t('Order & Sizing', 'Oda & Saizi')}</option>
                  <option value="Delivery & Dispatch">{t('Delivery & Dispatch', 'Usafirishaji & Uwasilishaji')}</option>
                  <option value="Artist & Musician Management">
                    {t('Artist & Musician Management', 'Usimamizi wa Wasanii & Wanamuziki')}
                  </option>
                  <option value="Creatives & Athlete Representation">
                    {t('Creatives & Athlete Representation', 'Uwakilishi wa Wabunifu & Wanamichezo')}
                  </option>
                  <option value="Brand Collaboration & Special Drops">
                    {t('Brand Collaboration & Special Drops', 'Ushirikiano wa Chapa & Matoleo Maalum')}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#525252] mb-1.5"
              >
                {t('Message *', 'Ujumbe *')}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                maxLength={1000}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder={t(
                  'Tell us the garment, size, or talent/brand collaboration details...',
                  'Tuambie vazi, saizi, au maelezo ya ushirikiano...'
                )}
                className="w-full border border-[#e4e4e0] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0a0a0a]"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {formError}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleComposerSend}
                className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3.5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                {t('Send via WhatsApp', 'Tuma kupitia WhatsApp')}
              </a>
              <a
                href={mailtoDirect}
                onClick={handleComposerSend}
                className="inline-flex items-center gap-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-6 py-3.5 hover:bg-[#f7f7f5] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                {t('Open in Email App', 'Fungua Kwenye Barua Pepe')}
              </a>
            </div>
            <span className="sr-only" aria-live="polite">
              {copiedField ? `${copiedField} copied to clipboard` : ''}
            </span>
          </form>
        </div>

        <div className="lg:col-span-5 bg-[#f5f2eb] border border-[#e4e4e0] p-8 space-y-6 self-start">
          <h3 className="font-display text-xl font-bold">
            {t('Dispatch & Ecosystem Notes', 'Maelezo ya Usafirishaji & Mfumo')}
          </h3>
          <div className="space-y-4 text-sm text-[#525252] leading-relaxed">
            <div>
              <p className="text-xs font-semibold text-[#0a0a0a]">
                {t('Around Dar es Salaam — TZS 3,000', 'Ndani ya Dar es Salaam — TZS 3,000')}
              </p>
              <p className="mt-1">
                {t(
                  'Same-day or next-day rider dispatch across Dar es Salaam once your order is confirmed with the studio on WhatsApp.',
                  'Usafirishaji wa siku hiyohiyo au siku inayofuata ndani ya Dar es Salaam mara tu oda yako itakapothibitishwa na studio kupitia WhatsApp.'
                )}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0a0a0a]">
                {t('Outside Dar es Salaam — TZS 10,000', 'Nje ya Dar es Salaam — TZS 10,000')}
              </p>
              <p className="mt-1">
                {t(
                  'Reliable parcel dispatch to Arusha, Mwanza, Dodoma, Zanzibar, and across regions outside Dar es Salaam.',
                  'Usafirishaji wa kuaminika wa vifurushi kwenda Arusha, Mwanza, Dodoma, Zanzibar, na mikoa mingine nje ya Dar es Salaam.'
                )}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0a0a0a]">
                {t('Management & Studio Hours', 'Saa za Studio & Usimamizi')}
              </p>
              <p className="mt-1">
                {brandConfig.contact.studioLocation} · {brandConfig.contact.studioHours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
