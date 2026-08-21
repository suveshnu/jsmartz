export type SizeOption = 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductSizeStock {
  size: SizeOption;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categoryName: string;
  price: number; // MRP in INR
  discountPrice: number; // Current selling price in INR
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  primaryImage?: string;
  description: string;
  fabric: string;
  fit: string;
  pattern?: string;
  colors: ProductColor[];
  sizes: ProductSizeStock[];
  inStock: boolean;
  featured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  collection: string;
  sku: string;
  care: string[];
  tags: string[];
  status?: 'published' | 'draft' | 'archived' | 'out_of_stock';
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  itemCount: number;
  featured: boolean;
}

export interface CartItem {
  id: string; // unique item key combining prod id + size + color
  product: Product;
  selectedSize: SizeOption;
  selectedColor: ProductColor;
  quantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  houseNo: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault?: boolean;
  type: 'home' | 'work' | 'other';
}

export type OrderStatus = 'placed' | 'confirmed' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';
export type PaymentMethod = 'upi' | 'card' | 'cod' | 'netbanking';
export type PaymentStatus = 'paid' | 'pending' | 'failed';

export interface OrderTimelineStep {
  status: OrderStatus;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
  current?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  shippingAddress: Address;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  couponCode?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  trackingNumber: string;
  courierName: string;
  estimatedDelivery: string;
  timeline: OrderTimelineStep[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  avatar?: string;
  addresses: Address[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  sizePurchased?: string;
}

export interface Offer {
  id: string;
  code: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minSpend: number;
  validUntil: string;
  isActive: boolean;
  badge: string;
  bannerImage?: string;
}

export interface FilterState {
  categories: string[];
  sizes: SizeOption[];
  colors: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  rating: number | null;
  collection: string | null;
  sortBy: 'featured' | 'newest' | 'price-low' | 'price-high' | 'popular' | 'rating';
}
