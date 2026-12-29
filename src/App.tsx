import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { EcosystemPage } from './pages/EcosystemPage';
import { PalowiansPage } from './pages/PalowiansPage';
import { ArtistProfilePage } from './pages/ArtistProfilePage';
import { AboutPage } from './pages/AboutPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ContactPage } from './pages/ContactPage';
import { DimensionsIndexPage } from './pages/DimensionsIndexPage';
import { DimensionPage } from './pages/DimensionPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <CartProvider>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-white text-[#050506]">
            <Navbar />
            <CartDrawer />
            <main className="flex-1">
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
            </main>
            <Footer />
          </div>
        </CartProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
