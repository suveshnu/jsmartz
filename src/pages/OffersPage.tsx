import React from 'react';
import { Sparkles, Copy, Clock, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useToast } from '../context/ToastContext';

interface OffersPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const OffersPage: React.FC<OffersPageProps> = ({ onNavigate }) => {
  const { offers } = useShop();
  const { showToast } = useToast();

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast('Privilege Code Copied', `Coupon ${code} copied to clipboard. Apply at checkout.`, 'gold');
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Luxury Privileges Hero Banner */}
        <div className="p-8 sm:p-14 rounded-3xl bg-stone-950 text-white shadow-xl relative overflow-hidden mb-16">
          <div className="max-w-2xl relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-burgundy-600 text-white text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SARTORIAL PRIVILEGES • LIMITED TIME</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif text-white font-bold leading-tight">
              Exclusive Sartorial Privileges
            </h1>

            <p className="text-xs sm:text-base text-stone-300 font-sans font-light leading-relaxed">
              Explore our curated promotional offers and exclusive member codes on handcrafted menswear, luxury suits, and fine cotton shirts.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('shop')}
                className="px-8 py-3.5 bg-gold-500 hover:bg-gold-400 text-stone-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-md transition-all"
              >
                Explore All Garments
              </button>
            </div>
          </div>
        </div>

        {/* Offers Cards Grid */}
        <div className="mb-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-1">
              CURRENT PRIVILEGES
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif text-stone-950 font-bold">
              Exclusive Campaign Codes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="p-6 sm:p-8 rounded-2xl bg-stone-50 border border-stone-200 hover:border-[#B89324] transition-all duration-300 flex flex-col justify-between space-y-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-burgundy-600 text-white font-mono">
                      {offer.badge}
                    </span>
                    <span className="text-[11px] text-stone-500 font-mono flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B89324]" /> Valid until {offer.validUntil}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif text-stone-950 font-bold">
                    {offer.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-stone-300 shadow-sm">
                    <span className="font-mono text-base font-bold text-[#8C6D14] px-3 tracking-wider">
                      {offer.code}
                    </span>
                    <button
                      onClick={() => handleCopyCode(offer.code)}
                      className="p-2 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 rounded-lg transition-colors"
                      title="Copy Code"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() => onNavigate('shop')}
                    className="px-5 py-2.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <span>Redeem Code</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
