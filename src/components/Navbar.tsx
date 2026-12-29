import { useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { palowiDimensions } from '../data/dimensions';
import { PalowiLogo } from './PalowiLogo';

export function Navbar() {
  const { itemCount, setIsCartOpen } = useCart();
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const navLinks = [
    { to: '/dimensions', label: t('Dimensions', 'Nyanja') },
    { to: '/shop', label: t('Shop', 'Duka') },
    { to: '/ecosystem', label: t('Ecosystem', 'Mfumo') },
    { to: '/palowians', label: 'PALOWIANS' },
    { to: '/about', label: t('About', 'Kuhusu') },
    { to: '/contact', label: t('Contact', 'Mawasiliano') },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#050506]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4 lg:gap-8 h-16">
            {/* Zone 1: Mobile Menu Trigger + Official PALOWI Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label={t('Open navigation menu', 'Fungua menyu')}
                aria-expanded={mobileOpen}
                className="md:hidden p-2 -ml-2 text-[#050506] hover:opacity-70 transition-opacity min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link
                to="/"
                className="flex items-center py-1 shrink-0"
                aria-label={t('PALOWI Home', 'PALOWI Nyumbani')}
              >
                <PalowiLogo variant="dark" className="h-5 sm:h-[22px] w-auto" />
              </Link>
            </div>

            {/* Zone 2: Single-line Primary Navigation */}
            <nav
              className="hidden md:flex items-center gap-5 lg:gap-7"
              aria-label={t('Primary', 'Menyu kuu')}
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-[13px] font-medium tracking-[0.01em] py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border-[#0047ff] text-[#050506] font-semibold'
                        : 'border-transparent text-[#3a3a42] hover:text-[#050506] hover:border-[#050506]/30'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Zone 3: Language switcher, Search toggle & Bag action */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleLanguage}
                aria-label={
                  language === 'en'
                    ? 'Switch language to Swahili'
                    : 'Badili lugha kwenda Kiingereza'
                }
                title={
                  language === 'en' ? 'Badili kwenda Kiswahili' : 'Switch to English'
                }
                className="inline-flex items-center gap-1 border border-[#e4e4e7] px-2.5 py-2 text-[11px] font-mono font-medium text-[#050506] hover:border-[#050506] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <span
                  className={
                    language === 'en'
                      ? 'font-bold text-[#0047ff]'
                      : 'text-[#4a4a52]'
                  }
                >
                  EN
                </span>
                <span aria-hidden="true" className="text-[#4a4a52]/50">
                  /
                </span>
                <span
                  className={
                    language === 'sw'
                      ? 'font-bold text-[#0047ff]'
                      : 'text-[#4a4a52]'
                  }
                >
                  SW
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label={t('Toggle product search', 'Fungua utafutaji')}
                aria-expanded={searchOpen}
                className="p-2.5 text-[#050506] hover:text-[#0047ff] transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label={t(
                  `Open shopping bag with ${itemCount} items`,
                  `Fungua mkoba wenye bidhaa ${itemCount}`
                )}
                className="inline-flex items-center gap-2 bg-[#050506] text-white px-3.5 sm:px-4 py-2 text-xs font-medium hover:bg-[#0047ff] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">{t('Bag', 'Mkoba')}</span>
                <span className="font-mono tabular-nums">({itemCount})</span>
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          {searchOpen && (
            <div className="border-t border-[#050506]/10 py-3">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                <Search className="w-4 h-4 text-[#4a4a52] shrink-0" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t(
                    'Search Script tees, black, grey, shorts sets...',
                    'Tafuta t-sheti za Script, nyeusi, kijivu, seti ya bukta...'
                  )}
                  aria-label={t('Search PALOWI catalogue', 'Tafuta kwenye orodha ya PALOWI')}
                  autoFocus
                  className="w-full bg-transparent text-sm py-1.5 focus:outline-none placeholder:text-[#4a4a52]/70"
                />
                <button
                  type="submit"
                  className="bg-[#050506] text-white text-xs font-medium px-5 py-2.5 hover:bg-[#0047ff] transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Search', 'Tafuta')}
                </button>
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Drawer outside <header> so backdrop-blur never traps fixed positioning */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label={t('Mobile navigation', 'Menyu ya simu')}
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-80 max-w-[86vw] h-dvh bg-white flex flex-col justify-between p-6 border-r border-[#050506] z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#e4e4e7]">
                <PalowiLogo variant="dark" className="h-5 w-auto" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={t('Close navigation menu', 'Funga menyu')}
                  className="p-2 -mr-2 text-[#050506] min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav
                className="mt-6 flex flex-col"
                aria-label={t('Mobile primary', 'Menyu kuu ya simu')}
              >
                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `font-display text-lg font-semibold tracking-tight py-3 border-b border-[#f0f0f3] min-h-[44px] flex items-center ${
                      isActive ? 'text-[#0047ff]' : 'text-[#050506]'
                    }`
                  }
                >
                  {t('Home', 'Nyumbani')}
                </NavLink>
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `font-display text-lg font-semibold tracking-tight py-3 border-b border-[#f0f0f3] min-h-[44px] flex items-center ${
                        isActive ? 'text-[#0047ff]' : 'text-[#050506]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4a4a52] mb-3">
                  {t('Eight Dimensions', 'Nyanja Nane')}
                </p>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {palowiDimensions.map((dim) => (
                    <Link
                      key={dim.slug}
                      to={`/dimensions/${dim.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="text-xs font-medium text-[#3a3a42] hover:text-[#0047ff] py-1.5 flex items-center gap-1.5"
                    >
                      <span className="font-mono text-[10px] tabular-nums text-[#0047ff]">
                        {dim.index}
                      </span>
                      <span>{dim.shortName}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#e4e4e7] space-y-4">
              <button
                type="button"
                onClick={toggleLanguage}
                className="w-full flex items-center justify-between border border-[#e4e4e7] px-3.5 py-2.5 text-xs font-medium text-[#050506] hover:border-[#050506] transition-colors min-h-[44px]"
              >
                <span>{t('Language', 'Lugha')}</span>
                <span className="font-mono">
                  {language === 'en' ? 'English → Kiswahili' : 'Kiswahili → English'}
                </span>
              </button>
              <div className="space-y-1 text-xs text-[#4a4a52]">
                <p className="font-semibold text-[#050506]">PASSION • LOVE • WISDOM</p>
                <p>THE MOST RELEVANT. · Est. 2021</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
