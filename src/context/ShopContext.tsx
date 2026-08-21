import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category, Order, Offer, OrderStatus, Address, CartItem, PaymentMethod } from '../types';
import { products as initialProducts } from '../data/products';
import { categories as initialCategories } from '../data/categories';
import { offers as initialOffers } from '../data/offers';
import { initialOrders } from '../data/mockOrders';
import { generateOrderId, generateTrackingNumber } from '../utils/formatters';
import { useToast } from './ToastContext';

interface ShopContextType {
  products: Product[];
  categories: Category[];
  orders: Order[];
  offers: Offer[];
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  isSizeGuideOpen: boolean;
  openSizeGuide: () => void;
  closeSizeGuide: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Order actions
  createOrder: (orderPayload: {
    customer: { name: string; email: string; phone: string };
    shippingAddress: Address;
    items: CartItem[];
    subtotal: number;
    discount: number;
    shipping: number;
    total: number;
    couponCode?: string;
    paymentMethod: PaymentMethod;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  
  // Admin Product CRUD
  addProduct: (productData: Omit<Product, 'id' | 'slug'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  clearAllProducts: () => void;
  loadSampleProducts: () => void;
  
  // Admin Category CRUD
  addCategory: (categoryData: Omit<Category, 'id' | 'slug'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  
  // Admin Offers CRUD
  addOffer: (offerData: Omit<Offer, 'id'>) => void;
  toggleOfferActive: (id: string) => void;
  deleteOffer: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('jsmartz_products_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('jsmartz_categories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialCategories;
      }
    }
    return initialCategories;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('jsmartz_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialOrders;
      }
    }
    return initialOrders;
  });

  const [offers, setOffers] = useState<Offer[]>(() => {
    const saved = localStorage.getItem('jsmartz_offers');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialOffers;
      }
    }
    return initialOffers;
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { showToast } = useToast();

  useEffect(() => {
    localStorage.setItem('jsmartz_products_v2', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('jsmartz_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('jsmartz_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('jsmartz_offers', JSON.stringify(offers));
  }, [offers]);

  const openQuickView = (product: Product) => setQuickViewProduct(product);
  const closeQuickView = () => setQuickViewProduct(null);

  const openSizeGuide = () => setIsSizeGuideOpen(true);
  const closeSizeGuide = () => setIsSizeGuideOpen(false);

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  const createOrder = (payload: {
    customer: { name: string; email: string; phone: string };
    shippingAddress: Address;
    items: CartItem[];
    subtotal: number;
    discount: number;
    shipping: number;
    total: number;
    couponCode?: string;
    paymentMethod: PaymentMethod;
  }): Order => {
    const orderNumber = generateOrderId();
    const trackingNumber = generateTrackingNumber();
    const now = new Date();
    const nowFormatted = now.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const estDeliveryDate = new Date();
    estDeliveryDate.setDate(estDeliveryDate.getDate() + 3);
    const estDeliveryFormatted = estDeliveryDate.toISOString().split('T')[0];

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: now.toISOString(),
      customer: payload.customer,
      shippingAddress: payload.shippingAddress,
      items: payload.items,
      subtotal: payload.subtotal,
      discount: payload.discount,
      shipping: payload.shipping,
      total: payload.total,
      couponCode: payload.couponCode,
      paymentMethod: payload.paymentMethod,
      paymentStatus: payload.paymentMethod === 'cod' ? 'pending' : 'paid',
      orderStatus: 'placed',
      trackingNumber,
      courierName: 'Bluedart Apex Luxury Express',
      estimatedDelivery: estDeliveryFormatted,
      timeline: [
        {
          status: 'placed',
          title: 'Order Placed',
          description: `Order successfully placed and verified. Payment: ${payload.paymentMethod.toUpperCase()}`,
          timestamp: nowFormatted,
          completed: true,
          current: true,
        },
        {
          status: 'confirmed',
          title: 'Order Confirmed',
          description: 'J SMARTZ master tailor is reserving garments and preparing inspection.',
          timestamp: 'Expected within 2 hours',
          completed: false,
        },
        {
          status: 'packed',
          title: 'Crafted & Gift Packed',
          description: 'Garments packaged in custom breathable cedar dust bags and luxury black box.',
          timestamp: 'Pending',
          completed: false,
        },
        {
          status: 'shipped',
          title: 'Dispatched via Apex Express',
          description: `Will be handed to courier. Tracking ID: ${trackingNumber}.`,
          timestamp: 'Pending',
          completed: false,
        },
        {
          status: 'out_for_delivery',
          title: 'Out for Delivery',
          description: 'Courier agent will arrive with OTP verification.',
          timestamp: 'Pending',
          completed: false,
        },
        {
          status: 'delivered',
          title: 'Delivered',
          description: 'Package handed over to recipient.',
          timestamp: 'Pending',
          completed: false,
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const statusOrder: OrderStatus[] = ['placed', 'confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered'];
    const targetIdx = statusOrder.indexOf(status);

    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;

        const updatedTimeline = order.timeline.map((step) => {
          const stepIdx = statusOrder.indexOf(step.status);
          const isCompleted = stepIdx <= targetIdx;
          const isCurrent = stepIdx === targetIdx;

          return {
            ...step,
            completed: isCompleted,
            current: isCurrent,
            timestamp: isCompleted && step.timestamp.includes('Pending') ? new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : step.timestamp,
          };
        });

        return {
          ...order,
          orderStatus: status,
          timeline: updatedTimeline,
        };
      })
    );

    showToast('Order Status Updated', `Order status changed to ${status.toUpperCase()}`, 'success');
  };

  // Product CRUD
  const addProduct = (data: Omit<Product, 'id' | 'slug'>) => {
    const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newProduct: Product = {
      ...data,
      id: `jsm-${Date.now().toString().slice(-4)}`,
      slug,
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast('Product Created', `${newProduct.name} added to catalog`, 'gold');
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    showToast('Product Updated', 'Product details saved successfully', 'gold');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product Deleted', 'Product removed from catalog', 'info');
  };

  const clearAllProducts = () => {
    setProducts([]);
    localStorage.removeItem('jsmartz_products_v2');
    localStorage.removeItem('jsmartz_products');
    showToast('Catalog Cleared', 'All products removed. Catalog is now empty and ready for your uploads.', 'gold');
  };

  const loadSampleProducts = () => {
    setProducts([]);
    localStorage.removeItem('jsmartz_products_v2');
    localStorage.removeItem('jsmartz_products');
    showToast('Catalog Cleared', 'Catalog is ready for your uploads.', 'info');
  };

  // Category CRUD
  const addCategory = (data: Omit<Category, 'id' | 'slug'>) => {
    const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newCat: Category = {
      ...data,
      id: `cat-${Date.now().toString().slice(-4)}`,
      slug,
    };
    setCategories((prev) => [...prev, newCat]);
    showToast('Category Added', newCat.name, 'gold');
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
    showToast('Category Updated', 'Category updated successfully', 'gold');
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('Category Deleted', 'Category removed', 'info');
  };

  // Offers CRUD
  const addOffer = (data: Omit<Offer, 'id'>) => {
    const newOffer: Offer = {
      ...data,
      id: `off-${Date.now().toString().slice(-4)}`,
    };
    setOffers((prev) => [newOffer, ...prev]);
    showToast('Offer Created', `Code ${newOffer.code} is now active`, 'gold');
  };

  const toggleOfferActive = (id: string) => {
    setOffers((prev) =>
      prev.map((o) => (o.id === id ? { ...o, isActive: !o.isActive } : o))
    );
  };

  const deleteOffer = (id: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
    showToast('Offer Deleted', 'Offer code removed', 'info');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        categories,
        orders,
        offers,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        isSizeGuideOpen,
        openSizeGuide,
        closeSizeGuide,
        isSearchOpen,
        openSearch,
        closeSearch,
        searchQuery,
        setSearchQuery,
        createOrder,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        clearAllProducts,
        loadSampleProducts,
        addCategory,
        updateCategory,
        deleteCategory,
        addOffer,
        toggleOfferActive,
        deleteOffer,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
