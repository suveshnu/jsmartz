import React from 'react';
import { ArrowRight, Sparkles, MapPin, MessageSquare, Scissors } from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface CategoriesPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ onNavigate }) => {
  const { categories } = useShop();

  const subcategoryMap: Record<string, string[]> = {
    'shirts': ['Egyptian Giza Cotton', 'Oxford Button-Down', 'Satin Dress Shirts', 'French Linen', 'Casual Overshirts'],
    'formal-wear': ['3-Piece Bespoke Suits', 'Tuxedos & Evening', 'Royal Bandhgala', 'Double-Breasted Suits', 'Waistcoats'],
    'blazers': ['Structured Wool Blazers', 'Velvet Evening Jackets', 'Houndstooth Tailored', 'Unstructured Linen Blazers'],
    'trousers': ['Italian Gurkha Pleated', 'Tailored Chinos', 'Formal Dress Slacks', 'Linen Drawstring Trousers'],
    't-shirts': ['Supima Silk-Touch Polos', 'Heavyweight Oversized', 'Mercerized Crewnecks', 'Knit Henleys'],
    'jeans': ['Japanese Selvedge Denim', 'Dark Indigo Slim Fit', 'Reactive Stay-Black', 'Clean Straight Cut'],
    'casual-wear': ['Normandy Linen Resort', 'Suede Bomber Jackets', 'Knit Cardigans', 'Camp-Collar Shirts'],
    'accessories': ['24K Gold Plated Cufflinks', 'Tuscan Leather Belts', 'Pure Mulberry Silk Ties', 'Pocket Squares'],
  };

  const handleWhatsApp = (catName: string) => {
    window.open(`https://wa.me/916374083753?text=Hello%20J%20SMARTZ%20Menswear,%20I%20am%20interested%20in%20your%20${encodeURIComponent(catName)}%20collection.`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Banner */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-50 border border-stone-200 text-[#8C6D14] text-xs uppercase tracking-widest font-semibold mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#B89324]" />
            <span>Sartorial Architecture</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif text-stone-950 font-bold tracking-tight">
            Menswear Collections & Lookbook
          </h1>
          <p className="text-xs sm:text-base text-stone-600 mt-3 font-sans font-light leading-relaxed">
            Every collection at J SMARTZ is engineered with meticulous attention to fabric weight, collar structure, and silhouette integrity. Available for bespoke fittings at our Madagadipet showroom.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => {
            const subcats = subcategoryMap[cat.slug] || ['Signature Essentials', 'Bespoke Cuts'];
            return (
              <div
                key={cat.id}
                className="group relative rounded-2xl overflow-hidden bg-stone-50 border border-stone-200 hover:border-[#B89324] transition-all duration-300 shadow-sm hover:shadow-md flex flex-col sm:flex-row h-full"
              >
                {/* Image Section */}
                <div className="sm:w-1/2 relative aspect-[4/5] sm:aspect-auto overflow-hidden bg-stone-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-stone-950/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-stone-950/80 border border-stone-700 text-white shadow-sm flex items-center gap-1">
                    <Scissors className="w-3 h-3 text-[#B89324]" /> Bespoke Line
                  </span>
                </div>

                {/* Details Section */}
                <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#8C6D14] font-mono font-bold">
                      COLLECTION 0{idx + 1}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-stone-950 font-bold mt-1 group-hover:text-[#B89324] transition-colors">
                      {cat.name}
                    </h2>
                    <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                      {cat.description}
                    </p>

                    {/* Subcategories list */}
                    <div className="mt-4 pt-4 border-t border-stone-200">
                      <p className="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-2">
                        Key Styles:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {subcats.map((sub) => (
                          <span
                            key={sub}
                            className="text-[11px] px-2 py-0.5 rounded bg-white border border-stone-200 text-stone-700 font-medium"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col gap-2">
                    <button
                      onClick={() => onNavigate('contact')}
                      className="w-full py-2.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Visit Flagship Showroom</span>
                    </button>

                    <button
                      onClick={() => handleWhatsApp(cat.name)}
                      className="w-full py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Inquire on WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
