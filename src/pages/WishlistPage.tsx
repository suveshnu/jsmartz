import React, { useState } from 'react';
import { Heart, ShoppingBag, Trash2, Star } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';
import { SizeOption } from '../types';

interface WishlistPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ onNavigate }) => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, SizeOption>>({});

  const handleSetSize = (prodId: string, size: SizeOption) => {
    setSelectedSizes((prev) => ({ ...prev, [prodId]: size }));
  };

  const handleMoveToCart = (product: any) => {
    const size = selectedSizes[product.id] || product.sizes.find((s: any) => s.stock > 0)?.size || 'M';
    addToCart(product, size, product.colors[0], 1);
    removeFromWishlist(product.id);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[80vh] bg-white text-stone-900 flex items-center justify-center p-4">
        <div className="text-center max-w-md p-8 rounded-3xl bg-stone-50 border border-stone-200 shadow-sm">
          <div className="w-20 h-20 rounded-full bg-white border border-stone-200 flex items-center justify-center text-[#B89324] mx-auto mb-6 shadow-sm">
            <Heart className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-serif text-stone-950 font-bold mb-2">
            Your Wishlist is Empty
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mb-8 leading-relaxed">
            Save bespoke suits, Egyptian cotton shirts, and handcrafted luxury accessories to revisit whenever inspiration strikes.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="w-full py-3.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-sm transition-all"
          >
            Explore Menswear Collection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-stone-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-1">
              SAVED SARTORIAL PIECES
            </p>
            <h1 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold">
              My Luxury Wishlist ({wishlist.length})
            </h1>
          </div>
          <button
            onClick={clearWishlist}
            className="text-xs text-stone-500 hover:text-rose-600 flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <Trash2 className="w-4 h-4" /> Clear Wishlist
          </button>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((prod) => {
            const currentSize =
              selectedSizes[prod.id] ||
              prod.sizes.find((s) => s.stock > 0)?.size ||
              'M';

            return (
              <div
                key={prod.id}
                className="p-4 rounded-2xl bg-stone-50 border border-stone-200 hover:border-[#B89324] transition-all flex flex-col justify-between group shadow-sm"
              >
                <div>
                  {/* Image area */}
                  <div
                    onClick={() => onNavigate('product-detail', { productId: prod.id })}
                    className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone-100 cursor-pointer mb-3"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromWishlist(prod.id);
                      }}
                      className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 text-rose-600 hover:bg-white border border-stone-200 shadow-sm"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-[10px] uppercase tracking-widest text-[#8C6D14] font-semibold">
                    {prod.categoryName}
                  </p>
                  <h3
                    onClick={() => onNavigate('product-detail', { productId: prod.id })}
                    className="text-sm font-serif font-bold text-stone-950 hover:text-[#B89324] cursor-pointer truncate mt-0.5"
                  >
                    {prod.name}
                  </h3>

                  <div className="flex items-center gap-1 text-[#B89324] text-xs my-1">
                    <Star className="w-3 h-3 fill-[#B89324]" />
                    <span className="font-bold text-stone-700">{prod.rating}</span>
                  </div>

                  <p className="text-sm font-bold text-stone-950 font-mono mt-1">
                    {formatPrice(prod.discountPrice || prod.price)}
                  </p>
                </div>

                {/* Size Selector & Action */}
                <div className="pt-4 border-t border-stone-200 mt-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-stone-600">
                    <span>Select Size:</span>
                    <span className="font-bold text-stone-900">{currentSize}</span>
                  </div>

                  <div className="grid grid-cols-5 gap-1">
                    {prod.sizes.map((s) => (
                      <button
                        key={s.size}
                        disabled={s.stock === 0}
                        onClick={() => handleSetSize(prod.id, s.size)}
                        className={`py-1 text-[10px] font-bold rounded border transition-colors ${
                          s.stock === 0
                            ? 'border-stone-200 text-stone-300 opacity-40 cursor-not-allowed line-through'
                            : currentSize === s.size
                            ? 'bg-stone-950 text-white border-stone-950'
                            : 'bg-white border-stone-200 text-stone-700 hover:border-stone-400'
                        }`}
                      >
                        {s.size}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handleMoveToCart(prod)}
                    className="w-full py-2.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-sm mt-2"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Move to Bag
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
