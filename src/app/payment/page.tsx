import { Suspense } from 'react';
import PaymentGateway from '@/components/payment/PaymentGateway';
import PageHeader from '@/components/ui/PageHeader';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Secure Payment | Sanvariya',
  description: 'Pay securely for your laundry order via UPI, Credit/Debit Card, Net Banking.',
};

export default function PaymentPage() {
  return (
    <div className="page-shell pb-20">
      <PageHeader
        label="Secure Payment"
        title={<>Complete your <span className="text-gradient-brand">payment</span></>}
        subtitle="256-bit SSL Encrypted · Powered by Razorpay"
      />
      <Suspense fallback={<div className="text-center py-20 text-slate-400">Loading payment...</div>}>
        <PaymentGateway />
      </Suspense>
    </div>
  );
}
