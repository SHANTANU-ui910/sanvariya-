import OrderTracker from '@/components/track/OrderTracker';
import PageHeader from '@/components/ui/PageHeader';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Track Your Order | Sanvariya',
  description: 'Track the status of your laundry order in real time. Enter your Order ID or phone number.',
};

export default function TrackPage() {
  return (
    <div className="page-shell pb-20">
      <PageHeader
        label="Order Tracking"
        title={<>Track your <span className="text-gradient-brand">order</span></>}
        subtitle="Enter your Order ID to see live status updates at every stage."
      />
      <OrderTracker />
    </div>
  );
}
