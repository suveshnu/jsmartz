import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { formatPrice } from '../../utils/formatters';

interface SearchModalProps {
  onNavigate: (page: string, params?: any) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ onNavigate }) => {
  const { isSearchOpen, closeSearch, products } = useShop();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const popularKeywords = [
    '3-Piece Suit',
    'Egyptian Cotton',
    'Gurkha Trousers',
    'Linen Shirt',
    'Velvet Blazer',
    'Silk Polo',
    'Selvedge Denim',
    'Gold Cufflinks',
  ];

  const filteredProducts = query.trim()
    ? products
        .filter((p) => {
          if (p.status === 'draft' || p.status === 'archived') return false;
          const q = query.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.categoryName.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
          );
        })
        .slice(0, 5)
    : [];

  const handleSelectProduct = (product: any) => {
    closeSearch();
    onNavigate('product-detail', { productId: product.id });
  };

  const handleViewAllResults = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    closeSearch();
    onNavigate('search', { query });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-stone-950/60 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-white border border-stone-200 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Form */}
        <form onSubmit={handleViewAllResults} className="relative flex items-center border-b border-stone-200 px-4 py-3 sm:py-4 bg-stone-50">
          <Search className="w-5 h-5 text-[#B89324] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search luxury suits, Egyptian cotton shirts, blazers..."
            className="w-full bg-transparent px-3 text-sm sm:text-base text-stone-900 placeholder:text-stone-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-stone-400 hover:text-stone-600 p-1 mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={closeSearch}
            className="text-xs uppercase tracking-wider text-stone-500 hover:text-stone-900 px-2.5 py-1 rounded border border-stone-300 shrink-0 bg-white"
          >
            ESC
          </button>
        </form>

        {/* Live Suggestions or Popular Keywords */}
        <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto">
          {query.trim() === '' ? (
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#B89324]" />
                <span>Trending Searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {popularKeywords.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => {
                      setQuery(kw);
                    }}
                    className="text-xs text-stone-700 bg-stone-100 hover:bg-stone-200 border border-stone-200 px-3.5 py-1.5 rounded-full transition-all duration-200 font-medium"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div>
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-stone-500 font-semibold mb-3">
                <span>Matching Products ({filteredProducts.length})</span>
                <button
                  onClick={handleViewAllResults}
                  className="text-[#8C6D14] hover:underline flex items-center gap-1 font-bold"
                >
                  View All Results <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="divide-y divide-stone-100">
                {filteredProducts.map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => handleSelectProduct(prod)}
                    className="flex items-center gap-3.5 py-3 hover:bg-stone-50 px-2 rounded-lg cursor-pointer transition-colors group"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-12 h-14 object-cover rounded bg-stone-100 border border-stone-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#8C6D14] uppercase tracking-wider font-semibold">
                        {prod.categoryName}
                      </p>
                      <h4 className="text-sm text-stone-900 font-medium truncate group-hover:text-[#B89324] transition-colors">
                        {prod.name}
                      </h4>
                      <p className="text-xs text-stone-500">{prod.fabric}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-stone-950 font-mono">
                        {formatPrice(prod.discountPrice || prod.price)}
                      </p>
                      {prod.discountPrice && (
                        <p className="text-[11px] text-stone-400 line-through font-mono">
                          {formatPrice(prod.price)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-stone-200 text-center">
                <button
                  onClick={handleViewAllResults}
                  className="w-full py-2.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  Search for "{query}" in all collections <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-sm text-stone-700 font-medium">No matching garments found for "{query}".</p>
              <p className="text-xs text-stone-500 mt-1">
                Try searching for terms like "Suits", "Shirts", "Linen", or "Trousers".
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
