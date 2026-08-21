import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { CartItem, Product, ProductColor, SizeOption, Offer } from '../types';
import { offers } from '../data/offers';
import { useToast } from './ToastContext';

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, selectedSize: SizeOption, selectedColor: ProductColor, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  appliedOffer: Offer | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  totalItemsCount: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('jsmartz_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedOffer, setAppliedOffer] = useState<Offer | null>(() => {
    const saved = localStorage.getItem('jsmartz_applied_coupon');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const { showToast } = useToast();
  const freeShippingThreshold = 1999;

  useEffect(() => {
    localStorage.setItem('jsmartz_cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (appliedOffer) {
      localStorage.setItem('jsmartz_applied_coupon', JSON.stringify(appliedOffer));
    } else {
      localStorage.removeItem('jsmartz_applied_coupon');
    }
  }, [appliedOffer]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (
    product: Product,
    selectedSize: SizeOption,
    selectedColor: ProductColor,
    quantity: number = 1
  ) => {
    const itemId = `${product.id}-${selectedSize}-${selectedColor.name}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { id: itemId, product, selectedSize, selectedColor, quantity }];
    });

    showToast(
      'Added to Luxury Bag',
      `${product.name} (${selectedSize} / ${selectedColor.name})`,
      'gold'
    );
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
    showToast('Removed from Bag', 'Item removed from your shopping bag', 'info');
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedOffer(null);
  };

  // Pricing calculations
  const subtotal = useMemo(() => {
    return items.reduce((acc, item) => {
      const price = item.product.discountPrice || item.product.price;
      return acc + price * item.quantity;
    }, 0);
  }, [items]);

  const discount = useMemo(() => {
    if (!appliedOffer) return 0;
    if (subtotal < appliedOffer.minSpend) return 0;

    if (appliedOffer.discountType === 'percentage') {
      return Math.round((subtotal * appliedOffer.discountValue) / 100);
    } else {
      return appliedOffer.discountValue;
    }
  }, [subtotal, appliedOffer]);

  const shipping = useMemo(() => {
    if (subtotal === 0) return 0;
    if (subtotal >= freeShippingThreshold || appliedOffer?.code === 'FREESHIP') return 0;
    return 199;
  }, [subtotal, appliedOffer]);

  const total = useMemo(() => {
    const calculated = subtotal - discount + shipping;
    return calculated > 0 ? calculated : 0;
  }, [subtotal, discount, shipping]);

  const totalItemsCount = useMemo(() => {
    return items.reduce((acc, item) => acc + item.quantity, 0);
  }, [items]);

  const freeShippingRemaining = useMemo(() => {
    const diff = freeShippingThreshold - subtotal;
    return diff > 0 ? diff : 0;
  }, [subtotal]);

  const applyCoupon = (code: string): { success: boolean; message: string } => {
    const cleanCode = code.trim().toUpperCase();
    const foundOffer = offers.find((o) => o.code === cleanCode && o.isActive);

    if (!foundOffer) {
      return { success: false, message: 'Invalid or expired promotional code.' };
    }

    if (subtotal < foundOffer.minSpend) {
      return {
        success: false,
        message: `This coupon requires a minimum spend of ₹${foundOffer.minSpend.toLocaleString('en-IN')}.`,
      };
    }

    setAppliedOffer(foundOffer);
    showToast(
      'Privilege Applied',
      `Coupon ${foundOffer.code} successfully applied!`,
      'success'
    );
    return { success: true, message: `Coupon applied: ${foundOffer.title}` };
  };

  const removeCoupon = () => {
    setAppliedOffer(null);
    showToast('Coupon Removed', 'Promotional discount removed', 'info');
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        appliedOffer,
        applyCoupon,
        removeCoupon,
        subtotal,
        discount,
        shipping,
        total,
        totalItemsCount,
        freeShippingThreshold,
        freeShippingRemaining,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
