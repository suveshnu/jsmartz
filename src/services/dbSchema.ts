/**
 * J SMARTZ MENSWEAR — ENTERPRISE DATABASE SCHEMA ARCHITECTURE
 * 
 * Target ORMs: Prisma / PostgreSQL / Supabase / MongoDB
 * Supports full relational integrity across customer, catalog, checkout, order tracking, and inventory.
 */

export interface DBUser {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  phone: string;
  role: 'customer' | 'admin' | 'staff';
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DBAddress {
  id: string;
  userId: string;
  fullName: string;
  phone: string;
  houseNo: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  type: 'home' | 'work' | 'other';
  isDefault: boolean;
  createdAt: string;
}

export interface DBCategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  itemCount: number;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface DBProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  categoryId: string;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  fabric: string;
  fit: string;
  inStock: boolean;
  featured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  collection: string;
  careInstructions: string[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface DBProductImage {
  id: string;
  productId: string;
  url: string;
  altText: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface DBProductVariant {
  id: string;
  productId: string;
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';
  colorName: string;
  colorHex: string;
  stock: number;
  reservedStock: number;
}

export interface DBCartItem {
  id: string;
  userId?: string;
  sessionId?: string;
  productId: string;
  size: string;
  colorName: string;
  quantity: number;
  unitPrice: number;
  addedAt: string;
}

export interface DBWishlistItem {
  id: string;
  userId: string;
  productId: string;
  addedAt: string;
}

export interface DBOrder {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: DBAddress;
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  shippingFee: number;
  total: number;
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  paymentStatus: 'pending' | 'authorized' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'placed' | 'confirmed' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';
  trackingNumber?: string;
  carrierName?: string;
  estimatedDelivery: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DBOrderItem {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  productImage: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
}

export interface DBPaymentTransaction {
  id: string;
  orderId: string;
  paymentGateway: 'razorpay' | 'cash_on_delivery';
  gatewayOrderId?: string;
  gatewayPaymentId?: string;
  gatewaySignature?: string;
  amount: number;
  currency: 'INR';
  status: 'created' | 'success' | 'failed';
  verifiedAt?: string;
  rawPayload?: Record<string, any>;
  createdAt: string;
}

export interface DBOffer {
  id: string;
  code: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minSpend: number;
  maxDiscount?: number;
  validUntil: string;
  isActive: boolean;
  badge?: string;
  usageLimit?: number;
  usedCount: number;
}

export interface DBReview {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  sizePurchased: string;
  verifiedPurchase: boolean;
  createdAt: string;
}
