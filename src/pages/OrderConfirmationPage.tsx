import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Truck, Download, MapPin } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatPrice, formatDate } from '../utils/formatters';

interface OrderConfirmationPageProps {
  orderId?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({
  orderId,
  onNavigate,
}) => {
  const { orders } = useShop();

  // Find order by id or fallback to latest order
  const order = orders.find((o) => o.id === orderId || o.orderNumber === orderId) || orders[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#F3E0A2', '#AA820A', '#1E293B', '#111827'],
      });
    } catch {
      // ignore
    }
  }, []);

  if (!order) {
    return (
      <div className="min-h-[80vh] bg-white text-stone-900 flex items-center justify-center p-4">
        <div className="text-center max-w-md p-8 rounded-2xl bg-stone-50 border border-stone-200 shadow-sm">
          <p className="text-stone-600">Order not found.</p>
          <button
            onClick={() => onNavigate('home')}
            className="mt-4 px-6 py-2.5 bg-stone-950 text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-[#B89324]"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  const handleDownloadInvoice = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header Card */}
        <div className="text-center p-8 sm:p-12 rounded-3xl bg-stone-50 border border-stone-200 shadow-sm relative overflow-hidden mb-8">
          <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 mx-auto mb-6 shadow-sm animate-in zoom-in-50 duration-500">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs uppercase tracking-[0.3em] text-[#8C6D14] font-semibold font-sans">
            PAYMENT VERIFIED & ORDER RESERVED
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif text-stone-950 font-bold mt-2">
            ORDER CONFIRMED
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-3 max-w-md mx-auto leading-relaxed">
            Thank you, <strong className="text-stone-900">{order.customer.name}</strong>. Your garments have entered the order processing queue.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-stone-300 font-mono text-sm shadow-sm">
            <span className="text-stone-500">Order Reference:</span>
            <strong className="text-stone-950 font-bold">{order.orderNumber}</strong>
          </div>
        </div>

        {/* Order Details & Summary Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-stone-50 border border-stone-200 shadow-sm space-y-8">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-white border border-stone-200 text-xs shadow-sm">
            <div>
              <p className="text-stone-400 uppercase tracking-wider text-[10px]">Order Date</p>
              <p className="font-semibold text-stone-900 mt-0.5">{formatDate(order.createdAt)}</p>
            </div>
            <div>
              <p className="text-stone-400 uppercase tracking-wider text-[10px]">Payment Method</p>
              <p className="font-semibold text-stone-900 mt-0.5 uppercase">{order.paymentMethod}</p>
            </div>
            <div>
              <p className="text-stone-400 uppercase tracking-wider text-[10px]">Estimated Arrival</p>
              <p className="font-semibold text-[#8C6D14] mt-0.5">{formatDate(order.estimatedDelivery)}</p>
            </div>
            <div>
              <p className="text-stone-400 uppercase tracking-wider text-[10px]">Tracking Number</p>
              <p className="font-mono font-semibold text-stone-900 mt-0.5">{order.trackingNumber}</p>
            </div>
          </div>

          {/* Items Purchased List */}
          <div>
            <h3 className="font-serif text-base text-stone-950 font-bold uppercase tracking-wider mb-4 pb-2 border-b border-stone-200">
              Purchased Garments ({order.items.length})
            </h3>
            <div className="divide-y divide-stone-200 space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={item.product.images[0]}
                      alt=""
                      className="w-14 h-18 object-cover rounded-lg bg-stone-200 border border-stone-200"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900">{item.product.name}</h4>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Size: <strong className="text-stone-800">{item.selectedSize}</strong> • Color: <strong className="text-stone-800">{item.selectedColor.name}</strong> • Qty: {item.quantity}
                      </p>
                      <p className="text-[11px] text-stone-400">{item.product.fabric}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-sm font-bold text-stone-950">
                      {formatPrice((item.product.discountPrice || item.product.price) * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address & Cost Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-stone-200 text-xs">
            <div>
              <h4 className="font-serif text-sm text-stone-950 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B89324]" /> Delivery Address
              </h4>
              <p className="text-stone-900 font-semibold">{order.shippingAddress.fullName}</p>
              <p className="text-stone-600 leading-relaxed mt-0.5">
                {order.shippingAddress.houseNo}, {order.shippingAddress.street},<br />
                {order.shippingAddress.area}, {order.shippingAddress.city},<br />
                {order.shippingAddress.state} — <strong className="text-stone-900">{order.shippingAddress.pincode}</strong>
              </p>
              <p className="text-stone-600 mt-1">Phone: {order.shippingAddress.phone}</p>
            </div>

            <div className="space-y-2 bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-mono text-stone-900 font-semibold">{formatPrice(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Privilege Discount ({order.couponCode})</span>
                  <span className="font-mono font-semibold">- {formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>White-Glove Shipping</span>
                <span className="font-mono text-stone-900">
                  {order.shipping === 0 ? <span className="text-emerald-700 font-semibold">COMPLIMENTARY</span> : formatPrice(order.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-stone-950 pt-2 border-t border-stone-200">
                <span className="uppercase tracking-wider font-serif">Total Paid</span>
                <span className="text-lg text-stone-950 font-mono font-extrabold">
                  {formatPrice(order.total)}
                </span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-stone-200">
            <button
              onClick={() => onNavigate('order-tracking', { orderId: order.orderNumber })}
              className="w-full sm:flex-1 py-4 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Truck className="w-4 h-4" /> Track Order Status
            </button>

            <button
              onClick={handleDownloadInvoice}
              className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4" /> Download Receipt
            </button>

            <button
              onClick={() => onNavigate('shop')}
              className="w-full sm:w-auto px-6 py-4 text-stone-600 hover:text-stone-950 text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
