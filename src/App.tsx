import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes to keep initial homepage bundle lean
const DimensionsIndexPage = lazy(() =>
  import('./pages/DimensionsIndexPage').then((m) => ({ default: m.DimensionsIndexPage }))
);
const DimensionPage = lazy(() =>
  import('./pages/DimensionPage').then((m) => ({ default: m.DimensionPage }))
);
const ShopPage = lazy(() =>
  import('./pages/ShopPage').then((m) => ({ default: m.ShopPage }))
);
const CollectionsPage = lazy(() =>
  import('./pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage }))
);
const EcosystemPage = lazy(() =>
  import('./pages/EcosystemPage').then((m) => ({ default: m.EcosystemPage }))
);
const PalowiansPage = lazy(() =>
  import('./pages/PalowiansPage').then((m) => ({ default: m.PalowiansPage }))
);
const ArtistProfilePage = lazy(() =>
  import('./pages/ArtistProfilePage').then((m) => ({ default: m.ArtistProfilePage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#050506]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#0047ff] focus:text-white focus:px-4 focus:py-2.5 focus:text-xs focus:font-medium"
      >
        {t('Skip to main content', 'Ruka kwenda maudhui makuu')}
      </a>
      <Navbar />
      <CartDrawer />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense
          fallback={
            <div
              role="status"
              aria-live="polite"
              className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-24 font-mono text-xs text-[#4a4a52]"
            >
              {t('Loading page…', 'Inapakia ukurasa…')}
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dimensions" element={<DimensionsIndexPage />} />
            <Route path="/dimensions/:slug" element={<DimensionPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/ecosystem" element={<EcosystemPage />} />
            <Route path="/palowians" element={<PalowiansPage />} />
            <Route path="/artists/:slug" element={<ArtistProfilePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <CartProvider>
          <ScrollToTop />
          <AppShell />
        </CartProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
