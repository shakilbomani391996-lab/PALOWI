import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { palowiDimensions } from '../data/dimensions';
import { useLanguage } from '../context/LanguageContext';
import { PalowiLogo } from './PalowiLogo';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050506] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label={t('PALOWI Home', 'PALOWI Nyumbani')} className="inline-block">
              <PalowiLogo variant="light" className="h-6 sm:h-7 w-auto" />
            </Link>
            <p className="text-sm text-neutral-300 max-w-sm leading-relaxed">
              {t(
                'An independent African creative institution founded in Dar es Salaam in 2021. Uniting music, fashion, creative direction, media, knowledge, technology, culture, and long-term mentorship.',
                'Taasisi huru ya ubunifu ya Kiafrika iliyoanzishwa Dar es Salaam mwaka 2021. Ikiunganisha muziki, mitindo, ubunifu, vyombo vya habari, maarifa, teknolojia, utamaduni, na ulezi wa vipaji.'
              )}
            </p>
            <div className="pt-1 space-y-1.5 text-xs">
              <p className="font-mono uppercase tracking-[0.12em] text-[#5c8dff]">
                PASSION • LOVE • WISDOM
              </p>
              <p className="text-neutral-300 tracking-wide">
                THE MOST RELEVANT. · {brandConfig.sloganSecondary}
              </p>
            </div>
          </div>

          {/* Eight Dimensions */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
              {t('Eight Dimensions', 'Nyanja Nane')}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-y-2.5 gap-x-4 text-sm">
              {palowiDimensions.map((dim) => (
                <li key={dim.slug}>
                  <Link
                    to={`/dimensions/${dim.slug}`}
                    className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    <span className="font-mono text-[11px] tabular-nums text-[#5c8dff]">
                      {dim.index}
                    </span>
                    <span>{dim.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* House & Commerce */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
              {t('House & Shop', 'Studio & Duka')}
            </h2>
            <ul className="space-y-2.5 text-sm text-neutral-200">
              <li>
                <Link to="/shop" className="hover:text-white hover:underline underline-offset-4">
                  {t('Script Collection Shop', 'Duka la Script Collection')}
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-white hover:underline underline-offset-4">
                  {t('Collections', 'Makusanyo')}
                </Link>
              </li>
              <li>
                <Link to="/ecosystem" className="hover:text-white hover:underline underline-offset-4">
                  {t('Ecosystem & Management', 'Mfumo & Usimamizi')}
                </Link>
              </li>
              <li>
                <Link to="/palowians" className="hover:text-white hover:underline underline-offset-4">
                  {t('PALOWIANS Community', 'Jamii ya PALOWIANS')}
                </Link>
              </li>
              <li>
                <Link to="/artists/shakil-gig" className="hover:text-white hover:underline underline-offset-4">
                  Shakil G.I.G (EPK)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:underline underline-offset-4">
                  {t('Brand Bible', 'Mwongozo wa Chapa')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline underline-offset-4">
                  {t('Contact Studio', 'Wasiliana na Studio')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
              {t('Studio Channels', 'Njia za Studio')}
            </h2>
            <ul className="space-y-3 text-sm text-neutral-200">
              <li>
                <a
                  href={`https://wa.me/${brandConfig.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline underline-offset-4"
                >
                  WhatsApp ({brandConfig.contact.whatsappDisplay}){' '}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5c8dff]" />
                </a>
              </li>
              <li>
                <a
                  href={brandConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline underline-offset-4"
                >
                  Instagram ({brandConfig.contact.instagramHandle}){' '}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5c8dff]" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brandConfig.contact.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline underline-offset-4"
                >
                  {brandConfig.contact.email}{' '}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5c8dff]" />
                </a>
              </li>
            </ul>
            <p className="text-xs text-neutral-400 pt-2 leading-relaxed">
              {brandConfig.origin}
              <br />
              {brandConfig.contact.studioHours}
            </p>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            © 2021–{year} PALOWI®. {t('All rights reserved.', 'Haki zote zimehifadhiwa.')}
          </p>
          <p className="text-white tracking-wide">
            Stay True, Stay You. · Stay PALOWI.
          </p>
        </div>
      </div>
    </footer>
  );
}
