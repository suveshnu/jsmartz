import React, { useState, useMemo, useEffect } from 'react';
import { SlidersHorizontal, X, RotateCcw, Star, Grid3X3, LayoutGrid, Package } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/product/ProductCard';
import { SizeOption } from '../types';
import { formatPrice } from '../utils/formatters';

interface ShopPageProps {
  initialCategory?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({ initialCategory, onNavigate }) => {
  const { products, categories } = useShop();

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<SizeOption[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(25000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [gridCols, setGridCols] = useState<'3' | '4'>('4');

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategories([initialCategory]);
    }
  }, [initialCategory]);

  const allSizes: SizeOption[] = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => {
      p.colors.forEach((c) => map.set(c.name, c.hex));
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products]);

  const allCollections = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.collection) set.add(p.collection);
    });
    return Array.from(set);
  }, [products]);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const toggleSize = (size: SizeOption) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange(25000);
    setInStockOnly(false);
    setMinRating(null);
    setSelectedCollection(null);
  };

  const activeFiltersCount =
    selectedCategories.length +
    selectedSizes.length +
    selectedColors.length +
    (priceRange < 25000 ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (minRating ? 1 : 0) +
    (selectedCollection ? 1 : 0);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.status === 'published' || (!p.status && p.status !== 'draft' && p.status !== 'archived'))
      .filter((p) => {
        if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
          return false;
        }
        if (selectedSizes.length > 0) {
          const hasSize = p.sizes.some(
            (s) => selectedSizes.includes(s.size) && s.stock > 0
          );
          if (!hasSize) return false;
        }
        if (selectedColors.length > 0) {
          const hasColor = p.colors.some((c) => selectedColors.includes(c.name));
          if (!hasColor) return false;
        }
        const effectivePrice = p.discountPrice || p.price;
        if (effectivePrice > priceRange) {
          return false;
        }
        if (inStockOnly && !p.inStock) {
          return false;
        }
        if (minRating && p.rating < minRating) {
          return false;
        }
        if (selectedCollection && p.collection !== selectedCollection) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const priceA = a.discountPrice || a.price;
        const priceB = b.discountPrice || b.price;
        if (sortBy === 'price-low') return priceA - priceB;
        if (sortBy === 'price-high') return priceB - priceA;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [
    products,
    selectedCategories,
    selectedSizes,
    selectedColors,
    priceRange,
    inStockOnly,
    minRating,
    selectedCollection,
    sortBy,
  ]);

  const FilterSidebar = () => (
    <div className="space-y-6 text-xs text-stone-700">
      {/* Header & Reset */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-200">
        <span className="font-serif uppercase tracking-widest text-[#8C6D14] font-bold text-sm">
          Filters ({activeFiltersCount})
        </span>
        {activeFiltersCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-[11px] text-stone-500 hover:text-stone-900 flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" /> Reset All
          </button>
        )}
      </div>

      {/* Categories */}
      <div>
        <h4 className="font-serif uppercase tracking-widest text-stone-900 font-bold mb-3">
          Categories
        </h4>
        <div className="space-y-2">
          {categories.map((cat) => {
            const isChecked = selectedCategories.includes(cat.slug);
            return (
              <label
                key={cat.id}
                className="flex items-center justify-between cursor-pointer group hover:text-stone-950"
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleCategory(cat.slug)}
                    className="rounded border-stone-300 bg-white text-[#B89324] focus:ring-[#B89324]/30"
                  />
                  <span className="font-medium text-stone-700">{cat.name}</span>
                </div>
                <span className="text-[10px] text-stone-400 font-mono">({cat.itemCount})</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="pt-4 border-t border-stone-200">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-serif uppercase tracking-widest text-stone-900 font-bold">
            Max Price
          </h4>
          <span className="font-mono font-bold text-[#8C6D14]">
            {formatPrice(priceRange)}
          </span>
        </div>
        <input
          type="range"
          min="500"
          max="25000"
          step="500"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-[#B89324] bg-stone-200 h-1.5 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-stone-400 font-mono mt-1">
          <span>₹500</span>
          <span>₹25,000+</span>
        </div>
      </div>

      {/* Sizes Selection */}
      <div className="pt-4 border-t border-stone-200">
        <h4 className="font-serif uppercase tracking-widest text-stone-900 font-bold mb-3">
          Sizes
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {allSizes.map((sz) => {
            const isSelected = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                onClick={() => toggleSize(sz)}
                className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-stone-950 text-white border-stone-950'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* In-Stock Filter */}
      <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
        <span className="font-serif uppercase tracking-widest text-stone-900 font-bold">
          In Stock Only
        </span>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="rounded border-stone-300 bg-white text-[#B89324] focus:ring-[#B89324]/30"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-stone-900 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Title */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-1">
            SHOP ALL
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold">
            The Complete Menswear Collection
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Explore handcrafted suits, Egyptian Giza shirts, slacks, and refined wardrobe essentials.
          </p>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-stone-50 border border-stone-200 mb-8 shadow-sm">
          <div className="flex items-center gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden px-4 py-2 bg-white border border-stone-300 text-stone-900 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>

            <span className="text-xs text-stone-600">
              Showing <strong className="text-stone-950 font-mono font-bold">{filteredProducts.length}</strong> of {products.length} Garments
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-stone-500 hidden sm:inline">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-white border border-stone-300 text-stone-900 text-xs px-3 py-2 rounded-md focus:outline-none focus:border-stone-500 font-sans shadow-sm"
              >
                <option value="featured">Featured & Signature</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Grid Switchers (Desktop) */}
            <div className="hidden md:flex items-center gap-1 bg-white p-1 rounded-md border border-stone-200 shadow-sm">
              <button
                onClick={() => setGridCols('3')}
                className={`p-1.5 rounded ${gridCols === '3' ? 'bg-stone-100 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-600'}`}
                title="3 Columns"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridCols('4')}
                className={`p-1.5 rounded ${gridCols === '4' ? 'bg-stone-100 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-600'}`}
                title="4 Columns"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 p-6 rounded-2xl bg-stone-50 border border-stone-200 max-h-[85vh] overflow-y-auto shadow-sm">
            <FilterSidebar />
          </aside>

          {/* Mobile Filter Drawer */}
          {isMobileFilterOpen && (
            <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex justify-end lg:hidden animate-in fade-in duration-200">
              <div className="w-full max-w-xs bg-white border-l border-stone-200 p-6 h-full overflow-y-auto flex flex-col justify-between animate-in slide-in-from-right duration-300 shadow-2xl">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-stone-200 mb-6">
                    <h3 className="font-serif text-base uppercase tracking-widest text-stone-900 font-bold">
                      Filters
                    </h3>
                    <button
                      onClick={() => setIsMobileFilterOpen(false)}
                      className="p-1 text-stone-500 hover:text-stone-900"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <FilterSidebar />
                </div>
                <div className="pt-6 border-t border-stone-200">
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="w-full py-3 bg-stone-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md hover:bg-gold-600"
                  >
                    Apply Filters ({filteredProducts.length} items)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Product Grid Area */}
          <main className="lg:col-span-9">
            {/* Products Grid / Clean Luxury Empty State */}
            {products.length === 0 ? (
              <div className="text-center py-20 bg-stone-50 rounded-3xl border border-stone-200 p-8 max-w-xl mx-auto space-y-4 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-white border border-stone-200 flex items-center justify-center text-[#B89324] mx-auto shadow-sm">
                  <Package className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-serif text-stone-950 font-bold uppercase tracking-wider">
                  NO PRODUCTS AVAILABLE YET
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
                  Our latest J SMARTZ collections will be available soon.
                </p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-stone-50 rounded-2xl border border-stone-200 p-8 max-w-md mx-auto space-y-3 shadow-sm">
                <p className="text-lg font-serif text-stone-900 font-semibold">
                  No matching garments found
                </p>
                <p className="text-xs text-stone-500">
                  Try adjusting or clearing your active filters to explore other luxury menswear pieces in our collection.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-4 px-6 py-2.5 bg-stone-950 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm hover:bg-gold-600"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  gridCols === '3'
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                }`}
              >
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
