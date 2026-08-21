import React, { useState } from 'react';
import { Trash2, Heart, ShoppingBag, ArrowRight, ShieldCheck, Tag, Sparkles, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatters';

interface CartPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    appliedOffer,
    applyCoupon,
    removeCoupon,
    subtotal,
    discount,
    shipping,
    total,
    freeShippingThreshold,
    freeShippingRemaining,
  } = useCart();

  const { toggleWishlist, isInWishlist } = useWishlist();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponInput.trim()) return;

    const res = applyCoupon(couponInput.trim());
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponInput('');
    }
  };

  const handleMoveToWishlist = (item: any) => {
    if (!isInWishlist(item.product.id)) {
      toggleWishlist(item.product);
    }
    removeFromCart(item.id);
  };

  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] bg-white text-stone-900 flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md p-8 rounded-2xl bg-stone-50 border border-stone-200 shadow-sm">
          <div className="w-20 h-20 rounded-full bg-white border border-stone-200 flex items-center justify-center text-[#B89324] mx-auto mb-6 shadow-sm">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-serif text-stone-950 font-bold mb-2">
            Your Luxury Bag is Empty
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mb-8 leading-relaxed">
            Discover tailored suits, Egyptian Giza shirts, selvedge denim, and gold-accented accessories crafted for the discerning gentleman.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="w-full py-3.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-sm transition-all"
          >
            Explore Signature Collections
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-stone-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-1">
              RESERVED GARMENTS
            </p>
            <h1 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold">
              Your Luxury Shopping Bag ({items.length})
            </h1>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="text-xs text-[#8C6D14] hover:text-stone-950 flex items-center gap-1 font-semibold transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Continue Shopping
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 mb-8 shadow-sm">
          <div className="flex items-center justify-between text-xs mb-2">
            {freeShippingRemaining > 0 ? (
              <span className="text-stone-700">
                Add <strong className="text-[#8C6D14] font-sans">{formatPrice(freeShippingRemaining)}</strong> more to unlock <strong>Complimentary Express White-Glove Shipping</strong>
              </span>
            ) : (
              <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" /> Congratulations! You have unlocked Complimentary Express Shipping!
              </span>
            )}
            <span className="font-mono font-bold text-[#8C6D14]">{progressPercent}%</span>
          </div>
          <div className="w-full bg-stone-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gold-gradient h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Two Column Layout: Cart Items + Order Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Items List (Col 8) */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-xl bg-stone-50 border border-stone-200 hover:border-[#B89324] transition-all flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between shadow-sm"
              >
                {/* Image & Title */}
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover rounded-lg bg-stone-200 border border-stone-200 shrink-0 cursor-pointer"
                    onClick={() => onNavigate('product-detail', { productId: item.product.id })}
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-[#8C6D14] font-semibold">
                      {item.product.categoryName}
                    </p>
                    <h3
                      onClick={() => onNavigate('product-detail', { productId: item.product.id })}
                      className="text-sm sm:text-base font-serif text-stone-950 font-bold hover:text-[#B89324] cursor-pointer transition-colors truncate"
                    >
                      {item.product.name}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-stone-600 mt-1">
                      <span>Size: <strong className="text-stone-900">{item.selectedSize}</strong></span>
                      <span>•</span>
                      <span>Color: <strong className="text-stone-900">{item.selectedColor.name}</strong></span>
                    </div>
                    <p className="text-[11px] text-stone-500 mt-0.5">{item.product.fabric}</p>
                  </div>
                </div>

                {/* Stepper, Price & Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-200">
                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-stone-300 rounded-lg bg-white shadow-sm">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 text-stone-600 hover:text-stone-950"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-mono font-bold text-stone-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 text-stone-600 hover:text-stone-950"
                    >
                      +
                    </button>
                  </div>

                  {/* Price */}
                  <div className="text-right min-w-[90px]">
                    <p className="text-sm sm:text-base font-extrabold text-stone-950 font-sans">
                      {formatPrice((item.product.discountPrice || item.product.price) * item.quantity)}
                    </p>
                    {item.product.discountPrice && (
                      <p className="text-xs text-stone-400 line-through font-sans">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    )}
                  </div>

                  {/* Move to Wishlist / Remove */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleMoveToWishlist(item)}
                      className="p-2 text-stone-400 hover:text-[#B89324] transition-colors"
                      title="Move to Wishlist"
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-stone-400 hover:text-rose-600 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Summary Card (Col 4) */}
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 shadow-sm space-y-6">
              <h2 className="font-serif text-lg text-stone-950 font-bold uppercase tracking-wider pb-4 border-b border-stone-200">
                Order Summary
              </h2>

              {/* Coupon Engine */}
              <div>
                <p className="text-xs uppercase tracking-wider text-stone-700 font-semibold mb-2">
                  Promotional Privilege Code
                </p>
                {appliedOffer ? (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-300 p-3 rounded-lg text-xs">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <Tag className="w-4 h-4" />
                      <span><strong>{appliedOffer.code}</strong> applied ({appliedOffer.discountType === 'percentage' ? `${appliedOffer.discountValue}% OFF` : `₹${appliedOffer.discountValue} OFF`})</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-stone-500 hover:text-rose-600 underline font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="e.g. PRIVILEGE20"
                      className="bg-white border border-stone-300 text-xs px-3.5 py-2.5 rounded-l-lg text-stone-900 uppercase placeholder:text-stone-400 focus:outline-none focus:border-stone-600 flex-1 font-mono shadow-sm"
                    />
                    <button
                      type="submit"
                      className="bg-stone-950 hover:bg-[#B89324] text-white px-4 py-2.5 rounded-r-lg text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && (
                  <p className="text-[11px] text-rose-600 mt-1">{couponError}</p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-mono text-stone-900 font-semibold">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Privilege Discount</span>
                    <span className="font-mono font-semibold">- {formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>White-Glove Shipping</span>
                  <span className="font-mono text-stone-900">
                    {shipping === 0 ? <span className="text-emerald-700 font-semibold">FREE</span> : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-stone-950 pt-3 border-t border-stone-200">
                  <span className="uppercase tracking-wider">Estimated Total</span>
                  <span className="text-lg text-stone-950 font-mono font-extrabold">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              {/* Checkout Action */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => onNavigate('checkout')}
                  className="w-full py-4 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Proceed to Guest Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-stone-500 pt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B89324]" />
                  <span>256-Bit SSL Encrypted Checkout • 7-Day Exchange</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
