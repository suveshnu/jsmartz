import React, { useState, useEffect } from 'react';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { CartProvider } from './context/CartContext';
import { ShopProvider } from './context/ShopContext';

import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { SearchModal } from './components/common/SearchModal';
import { PromotionalPopup } from './components/common/PromotionalPopup';
import { TextSelectionDance } from './components/common/TextSelectionDance';

import { HomePage } from './pages/HomePage';
import { CategoriesPage } from './pages/CategoriesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { SearchPage } from './pages/SearchPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';

import { Home, Compass, MapPin, Phone, ArrowUp } from 'lucide-react';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [pageParams, setPageParams] = useState<any>({});
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { isAdmin } = useAuth();

  const handleNavigate = (page: string, params: any = {}) => {
    // Aliases
    if (page === 'shop' || page === 'categories') {
      setCurrentPage('categories');
    } else if (page.startsWith('admin') && page !== 'admin/login' && !isAdmin) {
      setCurrentPage('admin/login');
      setPageParams({ intended: page, ...params });
    } else {
      setCurrentPage(page);
      setPageParams(params);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isAdminView = currentPage.startsWith('admin');

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 font-sans selection:bg-[#B89324] selection:text-stone-950 pb-16 lg:pb-0">
      {/* Sticky Header (Only in Customer Storefront view) */}
      {!isAdminView && <Header currentPage={currentPage} onNavigate={handleNavigate} />}

      {/* Main Dynamic View */}
      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {(currentPage === 'categories' || currentPage === 'shop') && (
          <CategoriesPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'search' && (
          <SearchPage initialQuery={pageParams.query} onNavigate={handleNavigate} />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'admin/login' && <AdminLoginPage onNavigate={handleNavigate} />}
        {(currentPage === 'admin' ||
          currentPage === 'admin/dashboard' ||
          currentPage === 'admin/products' ||
          currentPage === 'admin/products/new' ||
          currentPage === 'admin/add-product' ||
          currentPage === 'admin/orders' ||
          currentPage === 'admin/inventory' ||
          currentPage === 'admin/categories' ||
          currentPage === 'admin/customers' ||
          currentPage === 'admin/offers' ||
          currentPage === 'admin/settings') && (
          isAdmin ? (
            <AdminDashboardPage
              onNavigate={handleNavigate}
              initialTab={
                currentPage === 'admin/products'
                  ? 'products'
                  : currentPage === 'admin/products/new' || currentPage === 'admin/add-product'
                  ? 'add-product'
                  : currentPage === 'admin/orders'
                  ? 'orders'
                  : currentPage === 'admin/inventory'
                  ? 'inventory'
                  : currentPage === 'admin/categories'
                  ? 'categories'
                  : currentPage === 'admin/customers'
                  ? 'customers'
                  : currentPage === 'admin/offers'
                  ? 'offers'
                  : currentPage === 'admin/settings'
                  ? 'settings'
                  : 'dashboard'
              }
            />
          ) : (
            <AdminLoginPage onNavigate={handleNavigate} />
          )
        )}
      </main>

      {/* Footer (Only in Customer Storefront view) */}
      {!isAdminView && <Footer onNavigate={handleNavigate} />}

      {/* Global Modals & Text Selection Dance Effect */}
      <SearchModal onNavigate={handleNavigate} />
      <PromotionalPopup currentPage={currentPage} onNavigate={handleNavigate} />
      <TextSelectionDance />

      {/* Back to Top Floating Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 lg:bottom-8 right-6 z-30 p-3 rounded-full bg-stone-950 border border-stone-700 text-[#B89324] hover:bg-[#B89324] hover:text-stone-950 transition-all shadow-xl backdrop-blur-md"
          title="Scroll to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Mobile Bottom Navigation Bar (Home, Collections, Showroom, Direct Call) */}
      {!isAdminView && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 bg-stone-950/95 border-t border-stone-800 backdrop-blur-xl z-40 px-3 py-2.5 flex items-center justify-around shadow-2xl">
          <button
            onClick={() => handleNavigate('home')}
            className={`flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              currentPage === 'home' ? 'text-[#B89324] font-bold' : 'text-stone-400 hover:text-white'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>

          <button
            onClick={() => handleNavigate('categories')}
            className={`flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              currentPage === 'categories' ? 'text-[#B89324] font-bold' : 'text-stone-400 hover:text-white'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Collections</span>
          </button>

          <button
            onClick={() => handleNavigate('contact')}
            className={`flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              currentPage === 'contact' ? 'text-[#B89324] font-bold' : 'text-stone-400 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Showroom</span>
          </button>

          <a
            href="tel:+916374083753"
            className="flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <WishlistProvider>
          <CartProvider>
            <ShopProvider>
              <AppContent />
            </ShopProvider>
          </CartProvider>
        </WishlistProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;

