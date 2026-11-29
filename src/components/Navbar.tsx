import { useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PalowiLogo } from './PalowiLogo';

const navLinks = [
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/ecosystem', label: 'Ecosystem' },
  { to: '/palowians', label: 'PALOWIANS' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { itemCount, setIsCartOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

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
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#0a0a0a]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4 md:gap-8 h-16">
            {/* Zone 1: Mobile Menu Trigger + Official PALOWI Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="md:hidden p-2 -ml-2 text-[#0a0a0a] hover:opacity-70 transition-opacity min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link
                to="/"
                className="flex items-center py-1 shrink-0 focus-visible:outline-2"
                aria-label="PALOWI Home"
              >
                <PalowiLogo variant="dark" className="h-5 sm:h-6 w-auto" />
              </Link>
            </div>

            {/* Zone 2: Single-line Primary Navigation (visible md and up) */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-7" aria-label="Primary">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-[13px] font-medium tracking-[0.02em] py-1 border-b transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border-[#0a0a0a] text-[#0a0a0a] font-semibold'
                        : 'border-transparent text-[#262626] hover:text-[#0a0a0a] hover:border-[#0a0a0a]/40'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Zone 3: Search toggle & Bag action */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Toggle product search"
                aria-expanded={searchOpen}
                className="p-2.5 text-[#0a0a0a] hover:opacity-70 transition-opacity min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label={`Open shopping bag with ${itemCount} items`}
                className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white px-4 py-2 text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Bag</span>
                <span className="font-mono tabular-nums">({itemCount})</span>
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          {searchOpen && (
            <div className="border-t border-[#0a0a0a]/10 py-3">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                <Search className="w-4 h-4 text-[#525252] shrink-0" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Script tees, black, grey, shorts sets..."
                  aria-label="Search PALOWI catalogue"
                  autoFocus
                  className="w-full bg-transparent text-sm py-1.5 focus:outline-none placeholder:text-[#525252]/70"
                />
                <button
                  type="submit"
                  className="bg-[#0a0a0a] text-white text-xs font-medium px-5 py-2.5 hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
                >
                  Search
                </button>
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Drawer rendered outside <header> so backdrop-blur never traps fixed positioning */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] h-dvh bg-white flex flex-col justify-between p-6 border-r border-[#0a0a0a] z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#e4e4e0]">
                <PalowiLogo variant="dark" className="h-5 w-auto" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 -mr-2 text-[#0a0a0a] min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-7 flex flex-col gap-3" aria-label="Mobile primary">
                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `font-display text-xl font-semibold tracking-tight py-2 border-b border-[#f0f0ec] ${
                      isActive ? 'text-[#0a0a0a]' : 'text-[#525252] hover:text-[#0a0a0a]'
                    }`
                  }
                >
                  Home
                </NavLink>
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `font-display text-xl font-semibold tracking-tight py-2 border-b border-[#f0f0ec] ${
                        isActive ? 'text-[#0a0a0a]' : 'text-[#525252] hover:text-[#0a0a0a]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="pt-6 mt-6 border-t border-[#e4e4e0] space-y-1.5 text-xs text-[#525252]">
              <p className="font-semibold text-[#0a0a0a]">Stay True, Stay You. · Stay PALOWI</p>
              <p>JIVIKE UPALOWI · Est. 2021</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
