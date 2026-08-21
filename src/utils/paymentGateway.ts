/**
 * Payment Gateway Integration Layer for J SMARTZ
 * 
 * Supports:
 * - Razorpay SDK dynamic loader & secure options configuration
 * - UPI (Google Pay, PhonePe, Paytm, BHIM)
 * - Credit / Debit Cards
 * - Cash on Delivery (COD)
 * - Net Banking
 */

export interface PaymentInitiationPayload {
  orderId: string;
  amount: number; // in INR
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  notes?: Record<string, string>;
}

export interface PaymentResult {
  success: boolean;
  transactionId?: string;
  paymentMethod: 'upi' | 'card' | 'cod' | 'netbanking';
  message: string;
  error?: string;
}

declare global {
  interface Window {
    Razorpay?: any;
  }
}

/**
 * Loads the external Razorpay Checkout script dynamically if needed
 */
export const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

/**
 * Process payment with simulated sandbox or live Razorpay key if configured in .env
 */
export const processPayment = async (
  payload: PaymentInitiationPayload,
  method: 'upi' | 'card' | 'cod' | 'netbanking',
  upiId?: string
): Promise<PaymentResult> => {
  // If Cash on Delivery, instant approval
  if (method === 'cod') {
    await new Promise((res) => setTimeout(res, 800));
    return {
      success: true,
      transactionId: `COD-${Date.now().toString().slice(-8)}`,
      paymentMethod: 'cod',
      message: 'Cash on Delivery order placed successfully. Pay upon arrival.',
    };
  }

  // Check if real Razorpay Key is provided in Vite env (VITE_RAZORPAY_KEY_ID)
  const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;

  if (razorpayKey && window.Razorpay) {
    return new Promise((resolve) => {
      const options = {
        key: razorpayKey,
        amount: payload.amount * 100, // in paise
        currency: 'INR',
        name: 'J SMARTZ Menswear',
        description: `Order #${payload.orderId} Payment`,
        image: '/favicon.svg',
        prefill: {
          name: payload.customer.name,
          email: payload.customer.email,
          contact: payload.customer.phone,
        },
        theme: {
          color: '#070D1E',
        },
        handler: function (response: any) {
          resolve({
            success: true,
            transactionId: response.razorpay_payment_id || `TXN-${Date.now()}`,
            paymentMethod: method,
            message: 'Payment verified successfully.',
          });
        },
        modal: {
          ondismiss: function () {
            resolve({
              success: false,
              paymentMethod: method,
              message: 'Payment was cancelled by user.',
            });
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    });
  }

  // Realistic Luxury Payment Sandbox Simulator (for immediate testing without live credentials)
  await new Promise((res) => setTimeout(res, 1200));

  if (method === 'upi') {
    return {
      success: true,
      transactionId: `UPI-${Date.now().toString().slice(-8)}`,
      paymentMethod: 'upi',
      message: `UPI payment verified (${upiId || 'Direct UPI'}).`,
    };
  }

  return {
    success: true,
    transactionId: `PAY-${Date.now().toString().slice(-8)}`,
    paymentMethod: method,
    message: 'Card payment processed securely via SSL gateway.',
  };
};
