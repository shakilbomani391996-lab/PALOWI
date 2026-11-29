import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { collections } from '../data/collections';
import { PalowiLogo } from './PalowiLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] text-white border-t border-[#0a0a0a]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          {/* Brand Manifesto */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" aria-label="PALOWI Home" className="inline-block">
              <PalowiLogo variant="light" className="h-6 sm:h-7 w-auto" />
            </Link>
            <p className="text-sm text-neutral-300 max-w-md leading-relaxed">
              Independent Tanzanian creative house &amp; streetwear ecosystem founded in
              Dar es Salaam (2021). Managing Artists, Creatives, Brands, and Athletes
              alongside limited streetwear drops.
            </p>
            <div className="pt-1 space-y-1 text-xs text-neutral-300">
              <p className="font-medium text-[#b8964c] tracking-wide">
                {brandConfig.sloganFrequency}
              </p>
              <p>
                {brandConfig.sloganSecondary} · {brandConfig.acronymMeaning}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-medium text-neutral-400">Ecosystem</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/shop" className="hover:underline underline-offset-4">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:underline underline-offset-4">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/ecosystem" className="hover:underline underline-offset-4">
                  Talent &amp; Brands
                </Link>
              </li>
              <li>
                <Link to="/palowians" className="hover:underline underline-offset-4">
                  PALOWIANS Community
                </Link>
              </li>
              <li>
                <Link to="/artists/shakil-gig" className="hover:underline underline-offset-4">
                  Shakil G.I.G (Artist)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:underline underline-offset-4">
                  Brand Bible
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:underline underline-offset-4">
                  Contact Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-medium text-neutral-400">Collections</h2>
            <ul className="space-y-2.5 text-sm">
              {collections.map((col) => (
                <li key={col.id}>
                  <Link
                    to={col.status === 'Available Now' ? '/shop' : '/collections'}
                    className="hover:underline underline-offset-4 inline-flex items-center gap-1.5"
                  >
                    <span>{col.name}</span>
                    {col.status === 'Available Now' && (
                      <span className="text-[11px] text-[#b8964c]">· Live</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-medium text-neutral-400">Studio Channels</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`https://wa.me/${brandConfig.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  WhatsApp ({brandConfig.contact.whatsappDisplay}){' '}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={brandConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  Instagram ({brandConfig.contact.instagramHandle}){' '}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brandConfig.contact.email}`}
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  {brandConfig.contact.email} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
            <p className="text-xs text-neutral-400 pt-2">
              {brandConfig.origin} · {brandConfig.contact.studioHours}
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© 2021–{year} PALOWI. All rights reserved.</p>
          <p className="text-white tracking-wide">
            Stay True, Stay You. · Stay PALOWI.
          </p>
        </div>
      </div>
    </footer>
  );
}
