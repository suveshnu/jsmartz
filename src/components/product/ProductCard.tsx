import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../../types';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useShop } from '../../context/ShopContext';
import { formatPrice, calculateDiscountPercentage } from '../../utils/formatters';

interface ProductCardProps {
  product: Product;
  onNavigate: (page: string, params?: any) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onNavigate }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [quickAddSizeOpen, setQuickAddSizeOpen] = useState(false);

  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { openQuickView } = useShop();

  const isWishlisted = isInWishlist(product.id);
  const discountPercent = calculateDiscountPercentage(
    product.price,
    product.discountPrice || product.price
  );

  const handleCardClick = () => {
    onNavigate('product-detail', { productId: product.id });
  };

  const handleQuickAdd = (size: any, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, size, product.colors[0], 1);
    setQuickAddSizeOpen(false);
  };

  return (
    <div
      className="group relative flex flex-col rounded-xl bg-white border border-stone-200 overflow-hidden transition-all duration-300 hover:border-[#B89324] hover:shadow-md"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setQuickAddSizeOpen(false);
      }}
    >
      {/* Product Image Area */}
      <div
        onClick={handleCardClick}
        className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100 cursor-pointer"
      >
        {/* Primary and Hover Images */}
        <img
          src={product.images[0]}
          alt={product.name}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
            isHovered && product.images[1] ? 'opacity-0' : 'opacity-100'
          }`}
          loading="lazy"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-105 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
          />
        )}

        {/* Badges Container */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestSeller && (
            <span className="bg-stone-950 text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-sm shadow-sm">
              BESTSELLER
            </span>
          )}
          {product.isNewArrival && !product.isBestSeller && (
            <span className="bg-white/95 text-stone-900 border border-stone-300 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-sm shadow-sm">
              NEW ARRIVAL
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-burgundy-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm font-mono tracking-normal shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            isWishlisted
              ? 'bg-gold-500 text-stone-950 shadow-sm'
              : 'bg-white/90 text-stone-700 hover:text-[#B89324] hover:bg-white border border-stone-200 shadow-sm'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-stone-950' : ''}`} />
        </button>

        {/* Bottom Hover Actions Bar */}
        <div
          className={`absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-stone-950/80 via-stone-950/40 to-transparent transition-all duration-300 flex items-center gap-2 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
          }`}
        >
          {/* Quick View Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product);
            }}
            className="flex-1 py-2 bg-white/95 hover:bg-white text-stone-900 hover:text-[#B89324] text-xs font-semibold uppercase tracking-wider rounded border border-stone-200 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Eye className="w-3.5 h-3.5" /> Quick View
          </button>

          {/* Quick Add Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickAddSizeOpen(!quickAddSizeOpen);
            }}
            className="p-2 bg-stone-900 hover:bg-[#B89324] text-white rounded transition-colors shadow-sm"
            title="Quick Select Size"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Size Popup overlay */}
        {quickAddSizeOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-3 bottom-14 p-3 bg-white border border-stone-300 rounded-lg shadow-xl z-20 animate-in slide-in-from-bottom-2 duration-200"
          >
            <p className="text-[10px] uppercase tracking-wider text-stone-700 font-bold mb-2">
              Select Size for Instant Bag:
            </p>
            <div className="grid grid-cols-6 gap-1">
              {product.sizes.map((s) => (
                <button
                  key={s.size}
                  disabled={s.stock === 0}
                  onClick={(e) => handleQuickAdd(s.size, e)}
                  className={`py-1 text-[11px] font-bold rounded border transition-colors ${
                    s.stock === 0
                      ? 'border-stone-200 text-stone-400 opacity-40 cursor-not-allowed line-through'
                      : 'border-stone-200 text-stone-800 hover:bg-stone-900 hover:text-white hover:border-stone-900'
                  }`}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3 bg-white">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
            <span className="uppercase tracking-widest text-[#B89324] font-semibold truncate">
              {product.categoryName}
            </span>
            <div className="flex items-center gap-1 text-[#B89324] shrink-0">
              <Star className="w-3 h-3 fill-[#B89324]" />
              <span className="font-bold text-stone-700">{product.rating}</span>
            </div>
          </div>

          {/* Product Title */}
          <h3
            onClick={handleCardClick}
            className="text-sm font-serif text-stone-900 font-semibold tracking-wide hover:text-[#B89324] transition-colors cursor-pointer line-clamp-1"
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Fabric Subline */}
          <p className="text-[11px] text-stone-500 truncate mt-0.5">
            {product.fabric}
          </p>
        </div>

        {/* Bottom Row: Price & Color Swatches */}
        <div className="flex items-center justify-between pt-2 border-t border-stone-100">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-extrabold text-stone-900 font-sans">
              {formatPrice(product.discountPrice || product.price)}
            </span>
            {product.discountPrice && (
              <span className="text-xs text-stone-400 line-through font-sans">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Color Dots */}
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                className="w-2.5 h-2.5 rounded-full border border-stone-300"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-[9px] text-stone-500 font-mono">
                +{product.colors.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
