import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Logo } from './Logo';

interface PromotionalPopupProps {
  currentPage: string;
  onNavigate: (page: string, params?: any) => void;
}

const STORAGE_KEY = 'jsmartz_promo_popup_dismissed_at';
const DISMISS_DURATION_MS = 24 * 60 * 60 * 1000; // 24 Hours

export const PromotionalPopup: React.FC<PromotionalPopupProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { products } = useShop();

  useEffect(() => {
    // Exclude admin pages, checkout, and order confirmation
    if (
      currentPage.startsWith('admin') ||
      currentPage === 'checkout' ||
      currentPage === 'order-confirmation'
    ) {
      setIsOpen(false);
      return;
    }

    // Check localStorage for recent dismissal
    const dismissedAt = localStorage.getItem(STORAGE_KEY);
    if (dismissedAt) {
      const timePassed = Date.now() - parseInt(dismissedAt, 10);
      if (timePassed < DISMISS_DURATION_MS) {
        return; // Suppressed within 24h window
      }
    }

    // Trigger popup after 1.5 seconds
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, [currentPage]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleDismiss = () => {
    setIsOpen(false);
    localStorage.setItem(STORAGE_KEY, Date.now().toString());
  };

  const handleShopNow = () => {
    handleDismiss();
    onNavigate('shop');
  };

  if (!isOpen) return null;

  // Find if a published admin product has an uploaded photo
  const featuredProductWithImage = products.find(
    (p) => p.status === 'published' && p.images && p.images.length > 0 && p.images[0]
  );
  const uploadedImage = featuredProductWithImage?.images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={handleDismiss}
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-heading"
    >
      <div
        className="relative w-full max-w-lg bg-white border border-stone-200/90 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 text-stone-900 text-center p-8 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Ambient Top Accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-stone-200 via-[#B89324] to-stone-200" />

        {/* Close Button */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 z-20 text-stone-400 hover:text-stone-900 p-2 rounded-full hover:bg-stone-100 transition-colors"
          aria-label="Close promotion popup"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Monogram & Identity */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="mb-3">
            <Logo size="md" variant="dark" />
          </div>
          <div className="flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#8C6D14] font-bold">
            <Sparkles className="w-3 h-3 text-[#B89324]" />
            <span>MEN'S WEAR • LUXURY</span>
            <Sparkles className="w-3 h-3 text-[#B89324]" />
          </div>
        </div>

        {/* If Admin has uploaded real garment photo, show elegant showcase */}
        {uploadedImage && (
          <div className="mb-6 rounded-2xl overflow-hidden aspect-[16/9] w-full bg-stone-100 border border-stone-200 shadow-sm relative group">
            <img
              src={uploadedImage}
              alt="J SMARTZ Luxury Menswear"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <span className="absolute bottom-2.5 left-3 text-[10px] uppercase font-bold tracking-widest text-white px-2.5 py-0.5 rounded bg-black/60 backdrop-blur-sm">
              {featuredProductWithImage.categoryName || 'New Arrival'}
            </span>
          </div>
        )}

        {/* Text Headings */}
        <div className="space-y-3 mb-8">
          <h2
            id="promo-heading"
            className="text-2xl sm:text-3xl font-serif text-stone-950 font-bold tracking-tight uppercase"
          >
            DEFINE YOUR STYLE
          </h2>
          <div className="w-12 h-0.5 bg-[#B89324] mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-stone-600 font-sans font-light leading-relaxed max-w-sm mx-auto">
            Discover premium menswear crafted for the modern gentleman.
          </p>
        </div>

        {/* Action CTAs */}
        <div className="space-y-3">
          <button
            onClick={() => {
              handleDismiss();
              onNavigate('categories');
            }}
            className="w-full py-4 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group"
          >
            <span>EXPLORE COLLECTIONS</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => {
              handleDismiss();
              onNavigate('contact');
            }}
            className="w-full py-2.5 text-xs text-stone-500 hover:text-stone-950 font-semibold uppercase tracking-wider transition-colors"
          >
            VISIT FLAGSHIP SHOWROOM
          </button>
        </div>
      </div>
    </div>
  );
};
