import React, { useState } from 'react';
import {
  ShieldCheck,
  CreditCard,
  QrCode,
  Banknote,
  Sparkles,
  Building,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useShop } from '../context/ShopContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/formatters';
import { checkPincodeDelivery } from '../utils/pincodeValidator';
import { processPayment } from '../utils/paymentGateway';
import { PaymentMethod, Address } from '../types';

interface CheckoutPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { items, subtotal, discount, shipping, total, appliedOffer, clearCart } = useCart();
  const { createOrder } = useShop();
  const { showToast } = useToast();

  // Guest Customer Contact State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Guest Delivery Address State
  const [houseNo, setHouseNo] = useState('');
  const [street, setStreet] = useState('');
  const [area, setArea] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [landmark, setLandmark] = useState('');
  const [addressType, setAddressType] = useState<'home' | 'work' | 'other'>('home');

  // Delivery & Payment State
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  const [isProcessing, setIsProcessing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] bg-white text-stone-900 flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md p-8 rounded-2xl bg-stone-50 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-serif text-stone-950 font-bold mb-2">
            No items in bag for checkout
          </h2>
          <p className="text-xs text-stone-500 mb-6">
            Please add items to your shopping bag before proceeding to checkout.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="px-6 py-3 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-all"
          >
            Explore Menswear
          </button>
        </div>
      </div>
    );
  }

  const handlePincodeChange = (val: string) => {
    setPincode(val);
    if (val.length === 6) {
      const res = checkPincodeDelivery(val);
      if (res.isServiceable) {
        if (res.city) setCity(res.city);
        if (res.state) setState(res.state);
      }
    }
  };

  const finalDeliveryFee = deliveryMethod === 'express' ? shipping + 150 : shipping;
  const finalOrderTotal = total + (deliveryMethod === 'express' ? 150 : 0);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !houseNo.trim() || !street.trim() || !pincode.trim() || !city.trim() || !state.trim()) {
      showToast('Incomplete Address', 'Please complete all required fields.', 'info');
      return;
    }

    setIsProcessing(true);

    try {
      const payRes = await processPayment(
        {
          orderId: `JSM-${Date.now()}`,
          amount: finalOrderTotal,
          customer: {
            name,
            email: email || 'guest@jsmartz.com',
            phone,
          },
        },
        paymentMethod,
        upiId
      );

      if (!payRes.success) {
        showToast('Payment Unsuccessful', payRes.error || 'Payment authorization failed.', 'info');
        setIsProcessing(false);
        return;
      }

      const shippingAddress: Address = {
        id: `addr-${Date.now()}`,
        fullName: name,
        phone,
        houseNo,
        street,
        area,
        city,
        state,
        pincode,
        landmark,
        type: addressType,
        isDefault: true,
      };

      const newOrder = createOrder({
        customer: {
          name,
          email: email || 'guest@jsmartz.com',
          phone,
        },
        shippingAddress,
        items,
        subtotal,
        discount,
        shipping: finalDeliveryFee,
        total: finalOrderTotal,
        couponCode: appliedOffer?.code,
        paymentMethod,
      });

      clearCart();
      showToast('Order Confirmed!', `Your order ${newOrder.id} has been recorded.`, 'gold');
      onNavigate('order-confirmation', { orderId: newOrder.id });
    } catch {
      showToast('Order Processing Error', 'An unexpected error occurred.', 'info');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-1">
            GUEST CHECKOUT
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold">
            Complete Your Order
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            No customer account required. Enter delivery details and proceed securely.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Multi-Step Checkout Form (Col 8) */}
            <div className="lg:col-span-8 space-y-8">
              {/* Step 1: Customer Contact Details */}
              <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-4 shadow-sm">
                <div className="flex items-center gap-3 pb-3 border-b border-stone-200">
                  <div className="w-7 h-7 rounded-full bg-stone-950 text-white font-bold text-xs flex items-center justify-center">
                    1
                  </div>
                  <h2 className="font-serif text-lg text-stone-950 font-bold uppercase tracking-wider">
                    Customer & Contact Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aditya Sharma"
                      className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-600 shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Mobile Number (with WhatsApp updates) *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 font-mono focus:outline-none focus:border-stone-600 shadow-sm"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address (Optional — for invoice & tracking)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aditya.sharma@example.com"
                      className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-600 shadow-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Delivery Address */}
              <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-4 shadow-sm">
                <div className="flex items-center gap-3 pb-3 border-b border-stone-200">
                  <div className="w-7 h-7 rounded-full bg-stone-950 text-white font-bold text-xs flex items-center justify-center">
                    2
                  </div>
                  <h2 className="font-serif text-lg text-stone-950 font-bold uppercase tracking-wider">
                    Shipping & Delivery Address
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">House / Door / Suite Number *</label>
                    <input
                      type="text"
                      required
                      value={houseNo}
                      onChange={(e) => setHouseNo(e.target.value)}
                      placeholder="e.g. Villa 42 / Flat 802"
                      className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-600 shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Street / Building Name *</label>
                    <input
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="e.g. Palm Meadows, 100 Ft Road"
                      className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-600 shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Area / Locality *</label>
                    <input
                      type="text"
                      required
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. Whitefield / Indiranagar"
                      className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-600 shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Landmark (Optional)</label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="e.g. Near Forum Mall"
                      className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-600 shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Pincode *</label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={pincode}
                      onChange={(e) => handlePincodeChange(e.target.value)}
                      placeholder="560066"
                      className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 font-mono focus:outline-none focus:border-stone-600 shadow-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">City *</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bengaluru"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-600 shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">State *</label>
                      <input
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        placeholder="Karnataka"
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-600 shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Address Type Tag */}
                <div className="flex items-center gap-3 pt-2">
                  <span className="text-xs text-stone-700 font-semibold">Address Type:</span>
                  {(['home', 'work', 'other'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setAddressType(type)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors ${
                        addressType === type
                          ? 'bg-stone-950 text-white font-bold'
                          : 'bg-white border border-stone-300 text-stone-700 hover:border-stone-500'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Delivery Speed */}
              <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-4 shadow-sm">
                <div className="flex items-center gap-3 pb-3 border-b border-stone-200">
                  <div className="w-7 h-7 rounded-full bg-stone-950 text-white font-bold text-xs flex items-center justify-center">
                    3
                  </div>
                  <h2 className="font-serif text-lg text-stone-950 font-bold uppercase tracking-wider">
                    Delivery Speed & Packaging
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    onClick={() => setDeliveryMethod('standard')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      deliveryMethod === 'standard'
                        ? 'border-stone-950 bg-white ring-2 ring-stone-950/20 shadow-sm'
                        : 'border-stone-200 bg-white/60 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif font-bold text-sm text-stone-950">
                        Standard White-Glove
                      </span>
                      <span className="font-mono text-xs text-[#8C6D14] font-bold">
                        {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      Delivery in 2-3 Business Days. Steam-pressed in bespoke breathable cedar dust garment bag.
                    </p>
                  </div>

                  <div
                    onClick={() => setDeliveryMethod('express')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      deliveryMethod === 'express'
                        ? 'border-stone-950 bg-white ring-2 ring-stone-950/20 shadow-sm'
                        : 'border-stone-200 bg-white/60 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif font-bold text-sm text-stone-950 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#B89324]" /> Priority Express
                      </span>
                      <span className="font-mono text-xs text-[#8C6D14] font-bold">+₹150</span>
                    </div>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      Next-Day Guaranteed Priority Dispatch with live real-time tracking.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 4: Payment Method Selection */}
              <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-4 shadow-sm">
                <div className="flex items-center gap-3 pb-3 border-b border-stone-200">
                  <div className="w-7 h-7 rounded-full bg-stone-950 text-white font-bold text-xs flex items-center justify-center">
                    4
                  </div>
                  <h2 className="font-serif text-lg text-stone-950 font-bold uppercase tracking-wider">
                    Payment Method
                  </h2>
                </div>

                {/* Payment Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-1.5 ${
                      paymentMethod === 'upi'
                        ? 'border-stone-950 bg-stone-950 text-white font-bold shadow-sm'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    <QrCode className="w-5 h-5" />
                    <span>UPI / QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-1.5 ${
                      paymentMethod === 'card'
                        ? 'border-stone-950 bg-stone-950 text-white font-bold shadow-sm'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>Cards</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-1.5 ${
                      paymentMethod === 'netbanking'
                        ? 'border-stone-950 bg-stone-950 text-white font-bold shadow-sm'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    <Building className="w-5 h-5" />
                    <span>Net Banking</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-1.5 ${
                      paymentMethod === 'cod'
                        ? 'border-stone-950 bg-stone-950 text-white font-bold shadow-sm'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    <Banknote className="w-5 h-5" />
                    <span>Cash on Delivery</span>
                  </button>
                </div>

                {/* Sub-panels based on selected payment */}
                <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-3 shadow-sm">
                  {paymentMethod === 'upi' && (
                    <div className="space-y-3">
                      <p className="text-xs text-stone-600">
                        Pay via Google Pay, PhonePe, Paytm, BHIM, or your direct UPI ID.
                      </p>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">Enter UPI ID</label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="e.g. mobile@upi"
                          className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2 text-xs text-stone-900 font-mono focus:outline-none focus:border-stone-600"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">Card Number</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4532 0000 0000 0000"
                          className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2 text-xs text-stone-900 font-mono focus:outline-none focus:border-stone-600"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-stone-700 mb-1">Expiry (MM/YY)</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM/YY"
                            className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2 text-xs text-stone-900 font-mono focus:outline-none focus:border-stone-600"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-stone-700 mb-1">CVV</label>
                          <input
                            type="password"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            placeholder="•••"
                            className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2 text-xs text-stone-900 font-mono focus:outline-none focus:border-stone-600"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-stone-700">Select Bank</label>
                      <select
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2 text-xs text-stone-900 focus:outline-none focus:border-stone-600"
                      >
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="State Bank of India">State Bank of India (SBI)</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                      </select>
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-300 text-stone-800 text-xs">
                      <p className="font-semibold">Cash / Card on Delivery Verified</p>
                      <p className="text-[11px] text-stone-500 mt-0.5">
                        Pay via Cash, QR, or Card upon delivery at your doorstep.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Sticky Order Summary (Col 4) */}
            <div className="lg:col-span-4 sticky top-24 space-y-6">
              <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 shadow-sm space-y-6">
                <h2 className="font-serif text-lg text-stone-950 font-bold uppercase tracking-wider pb-4 border-b border-stone-200">
                  Order Summary
                </h2>

                {/* Items preview list */}
                <div className="max-h-60 overflow-y-auto space-y-3 divide-y divide-stone-200">
                  {items.map((item) => (
                    <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.product.images[0]}
                          alt=""
                          className="w-12 h-14 object-cover rounded bg-stone-200 border border-stone-200"
                        />
                        <div>
                          <p className="font-semibold text-stone-900 line-clamp-1">{item.product.name}</p>
                          <p className="text-[11px] text-stone-500">
                            Size: {item.selectedSize} • Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-stone-900 font-bold">
                        {formatPrice((item.product.discountPrice || item.product.price) * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2.5 text-xs text-stone-600 pt-4 border-t border-stone-200">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-stone-900 font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Privilege Discount ({appliedOffer?.code})</span>
                      <span className="font-mono font-semibold">- {formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping ({deliveryMethod === 'express' ? 'Priority Express' : 'Standard'})</span>
                    <span className="font-mono text-stone-900">
                      {finalDeliveryFee === 0 ? <span className="text-emerald-700 font-semibold">FREE</span> : formatPrice(finalDeliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-stone-950 pt-3 border-t border-stone-200">
                    <span className="uppercase tracking-wider font-serif">Total Amount</span>
                    <span className="text-xl text-stone-950 font-mono font-extrabold">
                      {formatPrice(finalOrderTotal)}
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Authorizing Order...
                    </span>
                  ) : (
                    <span>Confirm & Pay {formatPrice(finalOrderTotal)}</span>
                  )}
                </button>

                <div className="text-[11px] text-stone-500 text-center space-y-1 pt-1">
                  <p className="flex items-center justify-center gap-1 text-[#8C6D14] font-semibold">
                    <ShieldCheck className="w-4 h-4" /> Bank-Level 256-Bit SSL Protected
                  </p>
                  <p>Order ID & invoice will be generated immediately upon confirmation.</p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
