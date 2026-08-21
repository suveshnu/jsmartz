import React, { useState } from 'react';
import { Search, Package, CheckCircle2, MapPin } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatPrice, formatDate } from '../utils/formatters';

interface OrderTrackingPageProps {
  initialOrderId?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({
  initialOrderId = '',
  onNavigate,
}) => {
  const { orders } = useShop();

  const [orderIdInput, setOrderIdInput] = useState(initialOrderId || (orders[0]?.orderNumber ?? ''));
  const [phoneInput, setPhoneInput] = useState('');
  const [hasSearched, setHasSearched] = useState(!!initialOrderId || orders.length > 0);

  const [selectedOrder, setSelectedOrder] = useState<any>(() => {
    if (initialOrderId) {
      return (
        orders.find(
          (o) =>
            o.orderNumber.toLowerCase() === initialOrderId.toLowerCase() ||
            o.id.toLowerCase() === initialOrderId.toLowerCase()
        ) || orders[0]
      );
    }
    return orders[0] || null;
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = orderIdInput.trim().toLowerCase();
    const cleanPhone = phoneInput.trim().replace(/\s+/g, '');

    const found = orders.find((o) => {
      const matchId =
        !cleanId ||
        o.orderNumber.toLowerCase() === cleanId ||
        o.id.toLowerCase() === cleanId ||
        o.orderNumber.toLowerCase().includes(cleanId);

      const matchPhone =
        !cleanPhone ||
        o.customer.phone.replace(/\s+/g, '').includes(cleanPhone) ||
        o.shippingAddress.phone.replace(/\s+/g, '').includes(cleanPhone);

      return matchId && matchPhone;
    });

    setSelectedOrder(found || null);
    setHasSearched(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold uppercase">Delivered</span>;
      case 'out_for_delivery':
        return <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-xs font-bold uppercase">Out for Delivery</span>;
      case 'shipped':
        return <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 border border-sky-300 text-xs font-bold uppercase">Shipped in Transit</span>;
      case 'packed':
        return <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 border border-purple-300 text-xs font-bold uppercase">Crafted & Packed</span>;
      case 'confirmed':
        return <span className="px-3 py-1 rounded-full bg-gold-100 text-[#8C6D14] border border-gold-300 text-xs font-bold uppercase">Order Confirmed</span>;
      default:
        return <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-700 border border-stone-300 text-xs font-bold uppercase">Order Placed</span>;
    }
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-1">
            LOGISTICS & CONCIERGE
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold">
            Live Order Tracking
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-2">
            Enter your J SMARTZ Order ID and phone number to view real-time delivery status. No account login required.
          </p>
        </div>

        {/* Public Guest Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
          <div className="flex flex-col sm:flex-row gap-2 bg-stone-50 border border-stone-300 rounded-2xl p-2 shadow-sm">
            <div className="flex-1 relative">
              <input
                type="text"
                value={orderIdInput}
                onChange={(e) => setOrderIdInput(e.target.value)}
                placeholder="Order ID (e.g. JSM-849201)"
                className="w-full bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-500 font-mono shadow-sm"
              />
            </div>
            <div className="flex-1 relative">
              <input
                type="text"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="Phone Number (optional)"
                className="w-full bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-500 font-mono shadow-sm"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shrink-0 flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Search className="w-3.5 h-3.5" /> Track Order
            </button>
          </div>
        </form>

        {/* Tracking Details */}
        {selectedOrder ? (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Status Summary Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-stone-50 border border-stone-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-lg font-bold text-stone-950">
                      {selectedOrder.orderNumber}
                    </span>
                    {getStatusBadge(selectedOrder.orderStatus)}
                  </div>
                  <p className="text-xs text-stone-500 mt-1">
                    Customer: <strong className="text-stone-900">{selectedOrder.customer.name}</strong> • Placed on {formatDate(selectedOrder.createdAt)}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xs text-stone-500">Estimated Delivery Date:</p>
                  <p className="font-serif text-lg font-bold text-[#8C6D14]">
                    {formatDate(selectedOrder.estimatedDelivery)}
                  </p>
                </div>
              </div>

              {/* Courier & Tracking Meta */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-b border-stone-200 text-xs">
                <div>
                  <p className="text-stone-400 text-[10px] uppercase tracking-wider">Courier Partner</p>
                  <p className="text-stone-900 font-semibold mt-0.5">{selectedOrder.courierName || 'BlueDart Express'}</p>
                </div>
                <div>
                  <p className="text-stone-400 text-[10px] uppercase tracking-wider">Tracking Reference</p>
                  <p className="text-stone-900 font-mono font-bold mt-0.5">{selectedOrder.trackingNumber || 'BD-8492019-IN'}</p>
                </div>
                <div>
                  <p className="text-stone-400 text-[10px] uppercase tracking-wider">Payment Status</p>
                  <p className="text-emerald-700 font-semibold mt-0.5 uppercase">
                    {selectedOrder.paymentStatus} ({selectedOrder.paymentMethod})
                  </p>
                </div>
              </div>

              {/* 6-Stage Interactive Progress Timeline */}
              <div className="pt-8 pb-4">
                <h3 className="text-xs font-serif uppercase tracking-[0.2em] text-[#8C6D14] font-bold mb-8">
                  Dispatch & Delivery Progress
                </h3>

                <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
                  {selectedOrder.timeline.map((step: any, idx: number) => (
                    <div key={idx} className="relative flex items-start gap-4 group">
                      {/* Step Circle */}
                      <div
                        className={`absolute -left-6 sm:-left-8 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center transition-all ${
                          step.completed
                            ? 'bg-stone-950 text-white ring-4 ring-stone-950/10 shadow-sm'
                            : step.current
                            ? 'bg-white border-2 border-[#B89324] text-[#B89324] ring-4 ring-[#B89324]/20 animate-pulse'
                            : 'bg-stone-100 border border-stone-300 text-stone-400'
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-current" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <p
                            className={`text-sm font-serif font-bold ${
                              step.completed
                                ? 'text-stone-900'
                                : step.current
                                ? 'text-[#8C6D14]'
                                : 'text-stone-400'
                            }`}
                          >
                            {step.title}
                          </p>
                          <span className="text-[11px] text-stone-500 font-mono">
                            {step.date ? formatDate(step.date) : 'Pending'}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 mt-1">{step.description}</p>
                        {step.location && (
                          <p className="text-[11px] text-[#8C6D14] flex items-center gap-1 mt-1 font-mono">
                            <MapPin className="w-3 h-3" /> {step.location}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Items & Delivery Address Card */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Items List */}
              <div className="md:col-span-7 p-6 rounded-3xl bg-stone-50 border border-stone-200 space-y-4 shadow-sm">
                <h3 className="text-xs font-serif uppercase tracking-[0.2em] text-stone-900 font-bold pb-2 border-b border-stone-200">
                  Ordered Garments ({selectedOrder.items.length})
                </h3>
                <div className="divide-y divide-stone-200">
                  {selectedOrder.items.map((item: any) => (
                    <div key={item.id} className="py-3 flex items-center gap-3">
                      <img
                        src={item.product.images[0] || item.product.primaryImage}
                        alt=""
                        className="w-12 h-14 object-cover rounded-lg bg-stone-200 border border-stone-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-stone-900 truncate">
                          {item.product.name}
                        </p>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          Size: <strong className="text-stone-900">{item.selectedSize}</strong> • Color: {item.selectedColor.name} • Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="text-xs font-mono font-bold text-stone-950">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-stone-200 flex justify-between text-xs font-bold">
                  <span className="text-stone-600 uppercase tracking-wider">Total Paid</span>
                  <span className="text-stone-950 font-mono text-sm">{formatPrice(selectedOrder.total)}</span>
                </div>
              </div>

              {/* Delivery Address Details */}
              <div className="md:col-span-5 p-6 rounded-3xl bg-stone-50 border border-stone-200 space-y-3 text-xs shadow-sm">
                <h3 className="text-xs font-serif uppercase tracking-[0.2em] text-stone-900 font-bold pb-2 border-b border-stone-200">
                  Delivery Destination
                </h3>
                <p className="font-semibold text-stone-900">{selectedOrder.shippingAddress.fullName}</p>
                <p className="text-stone-600 leading-relaxed">
                  {selectedOrder.shippingAddress.houseNo}, {selectedOrder.shippingAddress.street}<br />
                  {selectedOrder.shippingAddress.area}, {selectedOrder.shippingAddress.city}<br />
                  {selectedOrder.shippingAddress.state} — <span className="font-mono text-stone-900">{selectedOrder.shippingAddress.pincode}</span>
                </p>
                <p className="text-[11px] text-stone-500 font-mono pt-1">
                  Recipient Contact: {selectedOrder.shippingAddress.phone}
                </p>
              </div>
            </div>
          </div>
        ) : (
          hasSearched && (
            <div className="text-center py-16 px-4 rounded-3xl bg-stone-50 border border-stone-200 max-w-md mx-auto space-y-4 shadow-sm">
              <Package className="w-12 h-12 text-stone-400 mx-auto" />
              <h3 className="font-serif text-xl text-stone-900 font-bold">No Order Record Found</h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                We could not find an order matching <span className="font-mono text-stone-900">"{orderIdInput}"</span>. Please double-check your Order ID or contact showroom concierge.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-5 py-2.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
                >
                  Contact Concierge (+91 63740 83753)
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
