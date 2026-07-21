import BookingForm from '@/components/booking/BookingForm';
import PageHeader from '@/components/ui/PageHeader';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book a Service | Free Doorstep Pickup',
  description:
    'Book laundry, steam press or dry cleaning with free doorstep pickup in Indore. Easy 4-step booking process.',
};

export default function BookingPage() {
  return (
    <div className="page-shell pb-20">
      <PageHeader
        label="Book a Service"
        title={<>Schedule your <span className="text-[#52796F] dark:text-[#A4C3B2]">free pickup</span></>}
        subtitle="Fill in the details below. We'll collect your clothes right from your door."
      />
      <BookingForm />
    </div>
  );
}
