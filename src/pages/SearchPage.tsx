import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/product/ProductCard';

interface SearchPageProps {
  initialQuery?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ initialQuery = '', onNavigate }) => {
  const { products } = useShop();
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const searchResults = useMemo(() => {
    const publishedOnly = products.filter((p) => p.status === 'published' || (!p.status && p.status !== 'draft' && p.status !== 'archived'));
    if (!searchQuery.trim()) return publishedOnly;
    const q = searchQuery.toLowerCase().trim();
    return publishedOnly.filter((p) => {
      const matchesText =
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));

      const matchesCat = selectedCategory ? p.category === selectedCategory : true;
      return matchesText && matchesCat;
    });
  }, [products, searchQuery, selectedCategory]);

  const categoriesInResults = useMemo(() => {
    const map = new Map<string, string>();
    searchResults.forEach((p) => map.set(p.category, p.categoryName));
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [searchResults]);

  return (
    <div className="min-h-screen bg-white text-stone-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Search Box */}
        <div className="max-w-3xl mx-auto mb-12 text-center">
          <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-2">
            CATALOG SEARCH
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold mb-6">
            Search J SMARTZ Collections
          </h1>

          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-[#B89324] absolute left-4 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by suit, tuxedo, Egyptian cotton shirt, selvedge denim..."
              className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-12 pr-10 py-3.5 text-sm sm:text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-600 shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results Metadata & Category Filter Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 mb-8">
          <p className="text-xs text-stone-500">
            Found <strong className="text-stone-950 font-mono">{searchResults.length}</strong> results for{' '}
            <strong className="text-stone-900">"{searchQuery || 'All Items'}"</strong>
          </p>

          {/* Categories Pill Filters */}
          {categoriesInResults.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === null
                    ? 'bg-stone-950 text-white font-bold'
                    : 'bg-stone-100 text-stone-700 border border-stone-200 hover:border-stone-400'
                }`}
              >
                All ({searchResults.length})
              </button>
              {categoriesInResults.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(selectedCategory === cat.slug ? null : cat.slug)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-stone-950 text-white font-bold'
                      : 'bg-stone-100 text-stone-700 border border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results Grid */}
        {searchResults.length === 0 ? (
          <div className="text-center py-20 bg-stone-50 rounded-2xl border border-stone-200 p-8 max-w-lg mx-auto shadow-sm">
            <Search className="w-12 h-12 text-[#B89324]/50 mx-auto mb-4" />
            <h3 className="text-lg font-serif text-stone-950 font-bold">
              No matching luxury menswear found
            </h3>
            <p className="text-xs text-stone-500 mt-2">
              We couldn't find matches for "{searchQuery}". Try exploring our primary categories or signature suits.
            </p>
            <button
              onClick={() => onNavigate('shop')}
              className="mt-6 px-6 py-2.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-all"
            >
              Browse All Collections
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {searchResults.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
