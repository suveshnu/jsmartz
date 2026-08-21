import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatters';

interface CartDrawerProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onNavigate }) => {
  const {
    isCartOpen,
    closeCart,
    items,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    shipping,
    total,
    appliedOffer,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  if (!isCartOpen) return null;

  const freeShippingThreshold = 1999;
  const freeShippingRemaining = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    if (!couponInput.trim()) return;

    const res = applyCoupon(couponInput.trim());
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponInput('');
    }
  };

  const handleProceedCheckout = () => {
    closeCart();
    onNavigate('checkout');
  };

  const handleGoToCartPage = () => {
    closeCart();
    onNavigate('cart');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-stone-200 text-stone-900 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#B89324]" />
              <h2 className="font-serif text-lg uppercase tracking-wider text-stone-950 font-bold">
                Luxury Shopping Bag
              </h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-stone-200 text-stone-900 font-mono font-bold">
                {items.length}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 rounded-lg text-stone-500 hover:text-stone-950 hover:bg-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-stone-50/70 p-3.5 border-b border-stone-200">
            <div className="flex items-center justify-between text-xs mb-1.5">
              {freeShippingRemaining > 0 ? (
                <span className="text-stone-600 text-[11px]">
                  Add <strong className="text-[#8C6D14] font-sans">{formatPrice(freeShippingRemaining)}</strong> more for <strong>Free Express Delivery</strong>
                </span>
              ) : (
                <span className="text-emerald-700 text-[11px] font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> You've unlocked Complimentary Express Delivery!
                </span>
              )}
              <span className="text-[#8C6D14] font-mono text-[11px] font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full bg-stone-200 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-gold-gradient h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-[#B89324] mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg text-stone-950 font-bold mb-1">
                  Your Bag is Empty
                </h3>
                <p className="text-xs text-stone-500 max-w-xs mb-6">
                  Explore our handcrafted signature suits, Egyptian cotton shirts, and sartorial menswear.
                </p>
                <button
                  onClick={() => {
                    closeCart();
                    onNavigate('shop');
                  }}
                  className="px-6 py-2.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-all"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 p-3 rounded-lg bg-stone-50 border border-stone-200 hover:border-[#B89324] transition-all group"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-20 object-cover rounded bg-stone-200 border border-stone-200 shrink-0 cursor-pointer"
                    onClick={() => {
                      closeCart();
                      onNavigate('product-detail', { productId: item.product.id });
                    }}
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          onClick={() => {
                            closeCart();
                            onNavigate('product-detail', { productId: item.product.id });
                          }}
                          className="text-xs font-semibold text-stone-900 truncate cursor-pointer hover:text-[#B89324] transition-colors"
                        >
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-stone-400 hover:text-rose-600 p-1 transition-colors"
                          title="Remove Item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-1">
                        <span>Size: <strong className="text-stone-800">{item.selectedSize}</strong></span>
                        <span>•</span>
                        <span>Color: <strong className="text-stone-800">{item.selectedColor.name}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-200">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-stone-300 rounded bg-white">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-xs text-stone-600 hover:text-stone-950"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 text-[11px] font-mono font-bold text-stone-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-stone-600 hover:text-stone-950"
                        >
                          +
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <span className="text-xs font-bold text-stone-950 font-sans">
                          {formatPrice((item.product.discountPrice || item.product.price) * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Order Summary & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-stone-50 space-y-4">
              {/* Coupon Code Section */}
              <div>
                {appliedOffer ? (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-300 p-2.5 rounded-lg text-xs">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <Tag className="w-3.5 h-3.5" />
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
                      placeholder="Promo code (e.g. PRIVILEGE20)"
                      className="bg-white border border-stone-300 text-xs px-3 py-2 rounded-l-md text-stone-900 uppercase placeholder:text-stone-400 focus:outline-none focus:border-stone-500 flex-1 font-mono shadow-sm"
                    />
                    <button
                      type="submit"
                      className="bg-stone-950 hover:bg-[#B89324] text-white px-4 py-2 rounded-r-md text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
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
              <div className="space-y-1.5 text-xs text-stone-600">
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
                <div className="flex justify-between text-sm font-bold text-stone-950 pt-2 border-t border-stone-200">
                  <span className="uppercase tracking-wider">Estimated Total</span>
                  <span className="text-base text-stone-950 font-mono font-extrabold">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-2">
                <button
                  onClick={handleProceedCheckout}
                  className="w-full py-3.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-widest rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
                >
                  Proceed to Secure Checkout <ArrowRight className="w-4 h-4" />
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={handleGoToCartPage}
                    className="flex-1 py-2 text-center text-xs text-stone-700 hover:text-stone-950 border border-stone-300 rounded bg-white hover:bg-stone-100 transition-colors"
                  >
                    View Bag Details
                  </button>
                  <button
                    onClick={closeCart}
                    className="flex-1 py-2 text-center text-xs text-stone-500 hover:text-stone-800 border border-stone-300 rounded bg-white hover:bg-stone-100 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-stone-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B89324]" />
                <span>256-Bit SSL Encryption • 7-Day Exchange</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
