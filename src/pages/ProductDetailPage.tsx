import React, { useState, useEffect } from 'react';
import {
  Heart,
  ShoppingBag,
  Star,
  Check,
  Truck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Ruler,
  MapPin,
  Share2,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { ProductCard } from '../components/product/ProductCard';
import { formatPrice, calculateDiscountPercentage } from '../utils/formatters';
import { checkPincodeDelivery, PincodeDeliveryInfo } from '../utils/pincodeValidator';
import { sampleReviews } from '../data/mockOrders';
import { SizeOption, Review } from '../types';

interface ProductDetailPageProps {
  productId?: string;
  slug?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId, slug, onNavigate }) => {
  const { products, openSizeGuide } = useShop();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const product = products.find((p) => (productId && p.id === productId) || (slug && p.slug === slug)) || products[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  // Pincode checker state
  const [pincodeInput, setPincodeInput] = useState('560001');
  const [pincodeResult, setPincodeResult] = useState<PincodeDeliveryInfo | null>(() =>
    checkPincodeDelivery('560001')
  );

  // Review submission state
  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Accordion tabs
  const [activeTab, setActiveTab] = useState<'desc' | 'fabric' | 'fit' | 'care' | 'shipping'>('desc');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveImageIdx(0);
    setSelectedColorIdx(0);
    setQuantity(1);
    if (product?.sizes) {
      const firstStock = product.sizes.find((s) => s.stock > 0)?.size || 'M';
      setSelectedSize(firstStock);
    }
  }, [productId, slug, product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-white text-stone-900 py-20 flex flex-col items-center justify-center text-center px-4">
        <h2 className="font-serif text-2xl text-stone-950 font-bold">Product Not Found</h2>
        <p className="text-xs text-stone-500 mt-2 max-w-sm">This garment may have been updated or removed from our active catalog.</p>
        <button
          onClick={() => onNavigate('shop')}
          className="mt-6 px-6 py-2.5 bg-stone-950 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm hover:bg-[#B89324]"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const discountPercent = calculateDiscountPercentage(
    product.price,
    product.discountPrice || product.price
  );
  const selectedColor = product.colors[selectedColorIdx] || product.colors[0];
  const currentSizeStock = product.sizes.find((s) => s.size === selectedSize)?.stock ?? 0;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const res = checkPincodeDelivery(pincodeInput);
    setPincodeResult(res);
  };

  const handleAddToCart = () => {
    if (currentSizeStock === 0) return;
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    if (currentSizeStock === 0) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    onNavigate('checkout');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} at J SMARTZ Menswear`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied', 'Product URL copied to clipboard.', 'gold');
    }
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      userName: newReviewName,
      rating: newReviewRating,
      date: 'Just now',
      comment: newReviewComment,
      verified: true,
      sizePurchased: `Size ${selectedSize}`,
    };

    setReviews([newRev, ...reviews]);
    setNewReviewName('');
    setNewReviewComment('');
    setShowReviewForm(false);
    showToast('Review Submitted', 'Thank you for your valuable feedback!', 'gold');
  };

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-stone-900 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-stone-500 mb-8 overflow-x-auto whitespace-nowrap">
          <button onClick={() => onNavigate('home')} className="hover:text-[#B89324]">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('shop')} className="hover:text-[#B89324]">Shop</button>
          <span>/</span>
          <button onClick={() => onNavigate('shop', { category: product.category })} className="hover:text-[#B89324]">{product.categoryName}</button>
          <span>/</span>
          <span className="text-stone-900 font-semibold truncate max-w-xs">{product.name}</span>
        </div>

        {/* Top Section: Gallery + Purchase Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Product Images Gallery (Col 7) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Image with Zoom on Hover */}
            <div
              className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 cursor-crosshair group shadow-sm"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={product.images[activeImageIdx] || product.images[0]}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-200 ${
                  isZoomed ? 'scale-150' : 'scale-100'
                }`}
                style={
                  isZoomed
                    ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      }
                    : undefined
                }
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
                {product.collection && (
                  <span className="bg-stone-950 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded shadow-sm">
                    {product.collection}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="bg-burgundy-600 text-white text-xs font-bold px-2.5 py-1 rounded font-mono shadow-sm w-fit">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Hover Zoom Prompt */}
              <div className="absolute bottom-4 right-4 bg-white/90 text-stone-700 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-stone-200 pointer-events-none shadow-sm">
                Hover to Zoom
              </div>
            </div>

            {/* Thumbnails Row */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-stone-100 ${
                      activeImageIdx === idx
                        ? 'border-[#B89324] ring-2 ring-[#B89324]/30'
                        : 'border-stone-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Buy Column (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              {/* Category, Rating & SKU */}
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[#8C6D14] uppercase tracking-widest font-bold">
                  {product.categoryName}
                </span>
                <span className="text-stone-400 font-mono text-[11px]">SKU: {product.sku}</span>
              </div>

              {/* Product Title */}
              <h1 className="text-2xl sm:text-3xl font-serif text-stone-950 font-bold mt-1.5 leading-snug">
                {product.name}
              </h1>

              {/* Rating Bar */}
              <div className="flex items-center gap-3 mt-2.5">
                <div className="flex items-center gap-1 text-[#B89324] bg-stone-100 px-2.5 py-1 rounded-md border border-stone-200">
                  <Star className="w-3.5 h-3.5 fill-[#B89324]" />
                  <span className="text-xs font-bold text-stone-900">{product.rating}</span>
                </div>
                <span className="text-xs text-stone-500">
                  Based on <strong>{product.reviewCount}</strong> verified patron reviews
                </span>
              </div>

              {/* Pricing */}
              <div className="mt-4 p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-baseline justify-between shadow-sm">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-stone-950 font-sans">
                      {formatPrice(product.discountPrice || product.price)}
                    </span>
                    {product.discountPrice && (
                      <span className="text-base text-stone-400 line-through font-sans">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-emerald-700 mt-0.5 font-medium">
                    Inclusive of all luxury taxes • Free white-glove shipping on orders over ₹1,999
                  </p>
                </div>

                {discountPercent > 0 && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-burgundy-600 text-white font-mono shadow-sm">
                    SAVE {discountPercent}%
                  </span>
                )}
              </div>
            </div>

            {/* Colors Swatches */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-stone-800">
                  Selected Shade: <strong className="text-[#8C6D14]">{selectedColor.name}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColorIdx(idx)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      selectedColorIdx === idx
                        ? 'ring-2 ring-[#B89324] ring-offset-2 ring-offset-white scale-110 shadow-sm'
                        : 'opacity-80 hover:opacity-100 border border-stone-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {selectedColorIdx === idx && (
                      <Check className="w-4 h-4 text-white drop-shadow" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-stone-800">Select Size:</span>
                <button
                  type="button"
                  onClick={openSizeGuide}
                  className="text-[#8C6D14] hover:text-stone-900 flex items-center gap-1 font-semibold text-xs transition-colors"
                >
                  <Ruler className="w-3.5 h-3.5" /> Sartorial Size Guide
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((s) => {
                  const isOutOfStock = s.stock === 0;
                  const isSelected = selectedSize === s.size;
                  return (
                    <button
                      key={s.size}
                      disabled={isOutOfStock}
                      onClick={() => setSelectedSize(s.size)}
                      className={`py-2.5 text-xs font-bold rounded-lg border transition-all ${
                        isOutOfStock
                          ? 'border-stone-200 text-stone-300 opacity-40 cursor-not-allowed bg-stone-50 line-through'
                          : isSelected
                          ? 'bg-stone-950 text-white border-stone-950 font-extrabold shadow-sm'
                          : 'border-stone-200 text-stone-800 bg-white hover:border-stone-400'
                      }`}
                    >
                      {s.size}
                    </button>
                  );
                })}
              </div>

              {/* Stock Alert */}
              <div className="mt-2.5 text-xs">
                {currentSizeStock > 0 ? (
                  currentSizeStock <= 3 ? (
                    <span className="text-amber-700 font-semibold flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> High demand: Only {currentSizeStock} garments remaining in size {selectedSize}
                    </span>
                  ) : (
                    <span className="text-emerald-700 font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> In Stock & Ready for Immediate Dispatch
                    </span>
                  )
                ) : (
                  <span className="text-rose-600 font-semibold flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" /> Size {selectedSize} is Currently Sold Out
                  </span>
                )}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-xs text-stone-800 font-semibold">Quantity:</span>
              <div className="flex items-center border border-stone-300 rounded-lg bg-white shadow-sm">
                <button
                  type="button"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-1.5 text-stone-600 hover:text-stone-950 disabled:opacity-30"
                >
                  -
                </button>
                <span className="px-3.5 py-1.5 text-xs font-mono font-bold text-stone-900">{quantity}</span>
                <button
                  type="button"
                  disabled={quantity >= currentSizeStock}
                  onClick={() => setQuantity(Math.min(currentSizeStock, quantity + 1))}
                  className="px-3.5 py-1.5 text-stone-600 hover:text-stone-950 disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons: Add to Bag, Buy Now, Wishlist, Share */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <button
                  type="button"
                  disabled={currentSizeStock === 0}
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {currentSizeStock === 0 ? 'Out of Stock' : 'ADD TO CART'}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={`p-4 rounded-xl border transition-colors ${
                    isWishlisted
                      ? 'border-[#B89324] bg-stone-100 text-[#8C6D14]'
                      : 'border-stone-200 hover:border-stone-400 text-stone-700 bg-white'
                  }`}
                  title="Save to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#B89324]' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="p-4 rounded-xl border border-stone-200 hover:border-stone-400 text-stone-700 bg-white transition-colors"
                  title="Share Garment"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {currentSizeStock > 0 && (
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full py-3.5 bg-stone-100 hover:bg-stone-200 text-stone-950 border border-stone-300 font-bold text-xs uppercase tracking-[0.2em] rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <span>BUY NOW</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Delivery Availability Pincode Checker */}
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-800">
                <MapPin className="w-4 h-4 text-[#B89324]" />
                <span>Delivery & Serviceability Checker:</span>
              </div>

              <form onSubmit={handleCheckPincode} className="flex">
                <input
                  type="text"
                  maxLength={6}
                  value={pincodeInput}
                  onChange={(e) => setPincodeInput(e.target.value)}
                  placeholder="Enter 6-digit Pincode"
                  className="bg-white border border-stone-300 text-xs px-3.5 py-2 rounded-l-lg text-stone-900 font-mono focus:outline-none focus:border-stone-600 flex-1 shadow-sm"
                />
                <button
                  type="submit"
                  className="bg-stone-950 hover:bg-[#B89324] text-white px-4 py-2 rounded-r-lg text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                >
                  Check
                </button>
              </form>

              {pincodeResult && (
                <div className="text-xs space-y-1.5 pt-1">
                  {pincodeResult.isServiceable ? (
                    <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 space-y-1">
                      <p className="font-semibold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {pincodeResult.message}
                      </p>
                      <p className="text-[11px] text-stone-600">
                        • Standard Delivery: <strong>{pincodeResult.standardDays}</strong>
                      </p>
                      {pincodeResult.expressAvailable && (
                        <p className="text-[11px] text-[#8C6D14]">
                          • Express Priority: <strong>{pincodeResult.expressDays}</strong> (Available)
                        </p>
                      )}
                      <p className="text-[11px] text-stone-600">
                        • Cash on Delivery: <strong>{pincodeResult.codAvailable ? 'Available' : 'Unavailable'}</strong>
                      </p>
                    </div>
                  ) : (
                    <p className="text-rose-600 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" /> {pincodeResult.message}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Trust Assurances */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-[11px] text-stone-600">
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-200">
                <Truck className="w-4 h-4 text-[#B89324] shrink-0" />
                <span>Complimentary Delivery over ₹1,999</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-200">
                <RotateCcw className="w-4 h-4 text-[#B89324] shrink-0" />
                <span>7-Day Doorstep Size Exchange</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-200">
                <ShieldCheck className="w-4 h-4 text-[#B89324] shrink-0" />
                <span>100% Genuine Italian Textiles</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-200">
                <Sparkles className="w-4 h-4 text-[#B89324] shrink-0" />
                <span>Signature Cedar Gift Packaging</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Detailed Specifications & Accordions */}
        <div className="mt-16 pt-10 border-t border-stone-200">
          <div className="flex border-b border-stone-200 gap-2 sm:gap-6 overflow-x-auto pb-px">
            {[
              { id: 'desc', label: 'Description & Silhouette' },
              { id: 'fabric', label: 'Fabric & Craft' },
              { id: 'fit', label: 'Size & Fit Specs' },
              { id: 'care', label: 'Care Instructions' },
              { id: 'shipping', label: 'Shipping & Returns' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-2 text-xs font-serif uppercase tracking-widest font-bold border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-stone-950 text-stone-950'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-6 text-xs sm:text-sm text-stone-700 leading-relaxed font-sans max-w-4xl">
            {activeTab === 'desc' && (
              <div className="space-y-4">
                <p>{product.description}</p>
                <p>
                  Every seam is reinforced with single-needle thread to maintain structural integrity throughout wear. Designed to be a staple in the modern gentleman's wardrobe.
                </p>
              </div>
            )}

            {activeTab === 'fabric' && (
              <div className="space-y-3">
                <p><strong>Primary Textile:</strong> {product.fabric}</p>
                <p>
                  Sourced from certified European and Egyptian mills adhering to sustainable luxury weaving standards. Our natural fibers offer superior breathability, thermoregulation, and a bespoke drape.
                </p>
              </div>
            )}

            {activeTab === 'fit' && (
              <div className="space-y-3">
                <p><strong>Cut & Silhouette:</strong> {product.fit}</p>
                <p>
                  Engineered to offer an assertive yet comfortable posture. Follow our size guide for true-to-size ordering.
                </p>
              </div>
            )}

            {activeTab === 'care' && (
              <div className="space-y-2">
                <p className="font-semibold text-stone-900 mb-2">Recommended Garment Care:</p>
                <ul className="list-disc pl-5 space-y-1 text-stone-600">
                  {product.care.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-3">
                <p>
                  <strong>Express White-Glove Dispatch:</strong> Orders placed before 2:00 PM are inspected, steam-pressed, and handed to our premium courier partner on the same business day.
                </p>
                <p>
                  <strong>7-Day Returns & Exchanges:</strong> We provide complimentary size exchanges with doorstep pickup. Items must remain unwashed with all original tags attached.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="mt-16 pt-10 border-t border-stone-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold">
                PATRON TESTIMONIALS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-stone-950 font-bold mt-1">
                Verified Reviews ({reviews.length})
              </h2>
            </div>

            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-900 border border-stone-300 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors w-fit"
            >
              {showReviewForm ? 'Cancel Review' : 'Write a Review'}
            </button>
          </div>

          {/* Write a Review Form */}
          {showReviewForm && (
            <form
              onSubmit={handleAddReview}
              className="p-6 rounded-2xl bg-stone-50 border border-stone-300 mb-8 max-w-2xl space-y-4 animate-in fade-in duration-300 shadow-sm"
            >
              <h3 className="text-base font-serif text-stone-950 font-bold">
                Share Your Experience with this Garment
              </h3>

              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-700 font-semibold">Your Rating:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewReviewRating(star)}
                      className="p-1 text-[#B89324]"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= newReviewRating ? 'fill-[#B89324]' : 'text-stone-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  placeholder="e.g. Vikramaditya R."
                  className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2 text-xs text-stone-900 focus:outline-none focus:border-stone-500 shadow-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Review Comments</label>
                <textarea
                  required
                  rows={3}
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="Comment on the fabric feel, fit, drape, and overall experience..."
                  className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2 text-xs text-stone-900 focus:outline-none focus:border-stone-500 shadow-sm"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-stone-950 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm hover:bg-[#B89324]"
              >
                Submit Verified Review
              </button>
            </form>
          )}

          {/* Reviews List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-xl bg-stone-50 border border-stone-200 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1 text-[#B89324]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#B89324]" />
                      ))}
                    </div>
                    <span className="text-[11px] text-stone-400">{rev.date}</span>
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed font-serif italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-stone-900">{rev.userName}</span>
                    {rev.sizePurchased && (
                      <span className="text-stone-500 text-[11px] ml-2 font-sans">
                        ({rev.sizePurchased})
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Verified Buyer
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-10 border-t border-stone-200">
            <div className="mb-8">
              <span className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold">
                COMPLETE YOUR ENSEMBLE
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-stone-950 font-bold mt-1">
                You May Also Admire
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
