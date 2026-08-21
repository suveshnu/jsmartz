/**
 * Format currency in Indian Rupees (INR)
 */
export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Calculate percentage discount
 */
export const calculateDiscountPercentage = (mrp: number, discountPrice: number): number => {
  if (!mrp || mrp <= discountPrice) return 0;
  return Math.round(((mrp - discountPrice) / mrp) * 100);
};

/**
 * Format human readable date
 */
export const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return dateString;
  }
};

/**
 * Generate a unique, professional J SMARTZ Order ID
 */
export const generateOrderId = (): string => {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `JSM-${randomNum}`;
};

/**
 * Generate tracking number
 */
export const generateTrackingNumber = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'EXP-';
  for (let i = 0; i < 9; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};
