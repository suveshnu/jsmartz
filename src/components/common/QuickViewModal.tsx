import React, { useState, useEffect } from 'react';
import { X, Heart, ShoppingBag, Star, Check, ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice, calculateDiscountPercentage } from '../../utils/formatters';
import { SizeOption } from '../../types';

interface QuickViewModalProps {
  onNavigate: (page: string, params?: any) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ onNavigate }) => {
  const { quickViewProduct, closeQuickView, openSizeGuide } = useShop();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setActiveImageIdx(0);
      setSelectedColorIdx(0);
      setQuantity(1);
      const firstInStock = quickViewProduct.sizes.find((s) => s.stock > 0)?.size || 'M';
      setSelectedSize(firstInStock);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const discountPercent = calculateDiscountPercentage(
    quickViewProduct.price,
    quickViewProduct.discountPrice || quickViewProduct.price
  );

  const selectedColor = quickViewProduct.colors[selectedColorIdx] || quickViewProduct.colors[0];
  const currentSizeStock = quickViewProduct.sizes.find((s) => s.size === selectedSize)?.stock ?? 0;
  const isWishlisted = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    if (currentSizeStock === 0) return;
    addToCart(quickViewProduct, selectedSize, selectedColor, quantity);
    closeQuickView();
  };

  const handleGoToProduct = () => {
    closeQuickView();
    onNavigate('product-detail', { productId: quickViewProduct.id });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl bg-white border border-stone-200 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-20 text-stone-500 hover:text-stone-950 p-2 rounded-full bg-white/90 border border-stone-200 hover:border-stone-400 transition-colors shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Imagery Gallery */}
        <div className="relative bg-stone-50 flex flex-col justify-between p-4 sm:p-6 border-b md:border-b-0 md:border-r border-stone-200">
          {/* Main Zoomable Image */}
          <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-stone-100 border border-stone-200 group">
            <img
              src={quickViewProduct.images[activeImageIdx] || quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {discountPercent > 0 && (
              <span className="absolute top-3 left-3 bg-burgundy-600 text-white text-xs font-bold px-2.5 py-1 rounded-md font-mono shadow-sm">
                {discountPercent}% OFF
              </span>
            )}
            {quickViewProduct.collection && (
              <span className="absolute bottom-3 left-3 bg-stone-950 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded shadow-sm">
                {quickViewProduct.collection}
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {quickViewProduct.images.length > 1 && (
            <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1">
              {quickViewProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-14 h-16 rounded-md overflow-hidden border transition-all shrink-0 ${
                    activeImageIdx === idx
                      ? 'border-[#B89324] ring-2 ring-[#B89324]/30'
                      : 'border-stone-200 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Buying Actions */}
        <div className="p-6 overflow-y-auto flex flex-col justify-between space-y-5 bg-white text-stone-900">
          <div>
            {/* Category & Ratings */}
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-[#8C6D14] uppercase tracking-widest font-semibold">
                {quickViewProduct.categoryName}
              </span>
              <div className="flex items-center gap-1 text-[#B89324]">
                <Star className="w-3.5 h-3.5 fill-[#B89324]" />
                <span className="font-bold text-stone-900">{quickViewProduct.rating}</span>
                <span className="text-stone-500">({quickViewProduct.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Product Title */}
            <h2 className="text-xl sm:text-2xl font-serif text-stone-950 mt-1 font-bold leading-tight">
              {quickViewProduct.name}
            </h2>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 mt-2">
              <span className="text-2xl font-extrabold text-stone-950 font-sans">
                {formatPrice(quickViewProduct.discountPrice || quickViewProduct.price)}
              </span>
              {quickViewProduct.discountPrice && (
                <span className="text-sm text-stone-400 line-through font-sans">
                  {formatPrice(quickViewProduct.price)}
                </span>
              )}
              <span className="text-[11px] text-emerald-700 font-medium">Inclusive of all taxes</span>
            </div>

            {/* Description Snippet */}
            <p className="text-xs text-stone-600 mt-3 leading-relaxed line-clamp-3">
              {quickViewProduct.description}
            </p>

            {/* Fabric & Fit specs */}
            <div className="mt-4 p-3 rounded-lg bg-stone-50 border border-stone-200 text-xs space-y-1">
              <p className="text-stone-700">
                <strong className="text-stone-900">Fabric:</strong> {quickViewProduct.fabric}
              </p>
              <p className="text-stone-700">
                <strong className="text-stone-900">Fit:</strong> {quickViewProduct.fit}
              </p>
            </div>

            {/* Colors Selection */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-stone-700">
                  Color: <strong className="text-stone-900">{selectedColor.name}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                {quickViewProduct.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColorIdx(idx)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      selectedColorIdx === idx
                        ? 'ring-2 ring-[#B89324] ring-offset-2 ring-offset-white scale-110 shadow-sm'
                        : 'opacity-80 hover:opacity-100 border border-stone-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {selectedColorIdx === idx && (
                      <Check className="w-3.5 h-3.5 text-white drop-shadow" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-stone-700">Select Size:</span>
                <button
                  type="button"
                  onClick={openSizeGuide}
                  className="text-[#8C6D14] hover:underline text-xs flex items-center gap-1 font-semibold"
                >
                  Size Guide
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {quickViewProduct.sizes.map((s) => {
                  const isOutOfStock = s.stock === 0;
                  const isSelected = selectedSize === s.size;
                  return (
                    <button
                      key={s.size}
                      disabled={isOutOfStock}
                      onClick={() => setSelectedSize(s.size)}
                      className={`py-2 text-xs font-bold rounded-md border transition-all ${
                        isOutOfStock
                          ? 'border-stone-200 text-stone-300 opacity-40 cursor-not-allowed bg-stone-50 line-through'
                          : isSelected
                          ? 'bg-stone-950 text-white border-stone-950 font-extrabold shadow-sm'
                          : 'border-stone-200 text-stone-700 bg-white hover:border-stone-400'
                      }`}
                    >
                      {s.size}
                    </button>
                  );
                })}
              </div>

              {/* Stock Indicator */}
              <div className="mt-2 flex items-center gap-2 text-xs">
                {currentSizeStock > 0 ? (
                  currentSizeStock <= 3 ? (
                    <span className="text-amber-700 font-semibold flex items-center gap-1">
                      • Only {currentSizeStock} left in stock for size {selectedSize}
                    </span>
                  ) : (
                    <span className="text-emerald-700 font-medium flex items-center gap-1">
                      • In Stock (Ready for Dispatch)
                    </span>
                  )
                ) : (
                  <span className="text-rose-600 font-semibold">• Size {selectedSize} is Out of Stock</span>
                )}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="mt-4 flex items-center gap-4">
              <span className="text-xs text-stone-700 font-semibold">Quantity:</span>
              <div className="flex items-center border border-stone-300 rounded-lg bg-white shadow-sm">
                <button
                  type="button"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-stone-600 hover:text-stone-950 disabled:opacity-30"
                >
                  -
                </button>
                <span className="px-3 py-1 text-xs font-mono font-bold text-stone-900">{quantity}</span>
                <button
                  type="button"
                  disabled={quantity >= currentSizeStock}
                  onClick={() => setQuantity(Math.min(currentSizeStock, quantity + 1))}
                  className="px-3 py-1 text-stone-600 hover:text-stone-950 disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-stone-200 space-y-2.5">
            <div className="flex gap-3">
              <button
                type="button"
                disabled={currentSizeStock === 0}
                onClick={handleAddToCart}
                className="flex-1 py-3 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-widest rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4 h-4" />
                {currentSizeStock === 0 ? 'Out of Stock' : 'Add to Bag'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct)}
                className={`p-3 rounded-lg border transition-colors ${
                  isWishlisted
                    ? 'border-[#B89324] bg-stone-100 text-[#8C6D14]'
                    : 'border-stone-200 hover:border-stone-400 text-stone-700'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#B89324]' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleGoToProduct}
              className="w-full py-2 text-xs text-[#8C6D14] hover:text-stone-950 flex items-center justify-center gap-1.5 transition-colors font-semibold"
            >
              View Complete Product Gallery & Details <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
