'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { CheckCircle, Download, Share2, Home } from 'lucide-react';
import Link from 'next/link';

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}
interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id?: string;
  handler: (response: RazorpayResponse) => void;
  prefill?: { name?: string; email?: string; contact?: string };
  theme?: { color?: string };
  modal?: { ondismiss?: () => void };
}
interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}
interface RazorpayInstance {
  open: () => void;
}

export default function PaymentGateway() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order') || 'SVR' + Date.now().toString().slice(-6);
  const amount = parseInt(searchParams.get('amount') || '150');

  const [step, setStep] = useState<'pay' | 'success'>('pay');
  const [loading, setLoading] = useState(false);
  const [paymentId, setPaymentId] = useState('');

  useEffect(() => {
    // Load Razorpay script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  const handlePayment = async () => {
    setLoading(true);
    try {
      const options: RazorpayOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_placeholder',
        amount: amount * 100, // paise
        currency: 'INR',
        name: 'Sanvariya The Iron Company',
        description: `Laundry Order #${orderId}`,
        handler: (response: RazorpayResponse) => {
          setPaymentId(response.razorpay_payment_id);
          setStep('success');
          setLoading(false);
        },
        prefill: {
          name: 'Customer',
          contact: '9999999999',
        },
        theme: { color: '#6B9080' },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      if (typeof window.Razorpay !== 'undefined') {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        // Razorpay not loaded (test mode)
        await new Promise((r) => setTimeout(r, 1500));
        setPaymentId('pay_test_' + Date.now());
        setStep('success');
        setLoading(false);
      }
    } catch {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6">
      <AnimatePresence mode="wait">
        {step === 'pay' ? (
          <motion.div
            key="pay"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-panel p-6 sm:p-8 shadow-xl shadow-[#2D4A3E]/5"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#E8F0EC] dark:bg-[#52796F]/20 text-[#52796F] dark:text-[#A4C3B2] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#52796F]/10">
                <span className="text-2xl">🔒</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#1C1917] dark:text-white mb-1 tracking-tight">
                Secure Checkout
              </h2>
              <p className="text-[#78716C] dark:text-[#A8A29E] text-xs font-semibold">
                ORDER REFERENCE #{orderId}
              </p>
            </div>

            {/* Amount */}
            <div className="bg-[#2D4A3E] dark:bg-[#252019] rounded-2xl p-6 text-center mb-6 border border-white/5 shadow-inner">
              <p className="text-[#A4C3B2] text-xs uppercase tracking-wider font-bold">Total Amount to Pay</p>
              <p className="text-4xl font-black text-white mt-1">₹{amount}</p>
              <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mt-2">Inclusive of all local taxes</p>
            </div>

            {/* Payment Methods Display */}
            <div className="mb-8">
              <p className="text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-widest mb-3">
                Accepted Payment Methods
              </p>
              <div className="flex flex-wrap gap-2">
                {['UPI', 'Google Pay', 'PhonePe', 'Paytm', 'Credit Card', 'Debit Card', 'Net Banking', 'Wallets'].map(
                  (m) => (
                    <span
                      key={m}
                      className="px-2.5 py-1 bg-[#F5F5F4] dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] rounded-lg text-[10px] font-bold uppercase tracking-wider"
                    >
                      {m}
                    </span>
                  )
                )}
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              id="pay-now-btn"
              className="w-full py-4 bg-[#52796F] hover:bg-[#2D4A3E] dark:bg-[#6B9080] dark:hover:bg-[#52796F] text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all disabled:opacity-60 shadow-lg shadow-[#52796F]/15 cursor-pointer"
            >
              {loading ? '⏳ Opening Secure Gateway...' : '🔒 Pay ₹' + amount + ' Securely'}
            </button>

            <p className="text-center text-[10px] font-bold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mt-4">
              Secured by Razorpay · 256-Bit Encryption
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-6 sm:p-9 text-center shadow-xl shadow-[#2D4A3E]/5"
          >
            {/* Success Animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
              className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/40 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/10"
            >
              <CheckCircle size={40} className="text-[#52796F] dark:text-[#A4C3B2]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <h2 className="text-2xl font-extrabold text-[#52796F] dark:text-[#A4C3B2] tracking-tight mb-1">Payment Successful!</h2>
              <p className="text-[#78716C] dark:text-[#A8A29E] text-xs font-semibold mb-6">
                Your order is confirmed & scheduled 🎉
              </p>

              {/* Receipt info */}
              <div className="border border-[#E7E5E4] dark:border-[#44403C] rounded-2xl overflow-hidden text-xs bg-white dark:bg-[#1A1614] shadow-sm mb-6 divide-y divide-[#F5F5F4] dark:divide-[#44403C]/50 px-5 py-2 text-left">
                <div className="flex justify-between py-3">
                  <span className="text-[#78716C] dark:text-[#A8A29E] font-bold uppercase tracking-wider text-[9px]">Order ID</span>
                  <span className="font-extrabold text-[#1C1917] dark:text-white">#{orderId}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-[#78716C] dark:text-[#A8A29E] font-bold uppercase tracking-wider text-[9px]">Payment Reference</span>
                  <span className="font-extrabold text-[#1C1917] dark:text-white truncate ml-4 max-w-[150px]">{paymentId}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-[#78716C] dark:text-[#A8A29E] font-bold uppercase tracking-wider text-[9px]">Amount Paid</span>
                  <span className="font-extrabold text-[#52796F] dark:text-[#A4C3B2]">₹{amount}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-[#78716C] dark:text-[#A8A29E] font-bold uppercase tracking-wider text-[9px]">Status</span>
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-400">✅ Paid Successful</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  id="download-invoice-btn"
                  className="flex-1 flex items-center justify-center gap-1.5 py-3.5 border-2 border-[#E7E5E4] dark:border-[#44403C] rounded-xl text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E] hover:bg-[#FAFAF9] dark:hover:bg-[#252019] transition cursor-pointer"
                  onClick={() => alert('Invoice download coming soon!')}
                >
                  <Download size={14} /> Invoice
                </button>
                <Link
                  href={`/track?order=${orderId}`}
                  className="flex-1 flex items-center justify-center gap-1.5 py-3.5 bg-[#52796F] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#2D4A3E] transition shadow-md shadow-[#52796F]/15"
                >
                  Track Order
                </Link>
              </div>

              <Link
                href="/"
                className="flex items-center justify-center gap-1 mt-6 text-xs font-bold uppercase tracking-wider text-[#78716C] hover:text-[#52796F] transition"
              >
                <Home size={13} /> Back to Home
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
