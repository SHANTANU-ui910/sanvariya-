import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';

export const metadata: Metadata = {
  title: 'Refund Policy | Sanvariya',
  description: 'Refund & Cancellation Policy for Sanvariya The Iron Company laundry services.',
};

export default function RefundPage() {
  return (
    <div className="page-shell pb-20">
      <PageHeader
        label="Legal"
        title="Refund & Cancellation Policy"
        subtitle="Last updated: July 17, 2026"
      />
      <div className="max-w-3xl mx-auto px-5 sm:px-6 pb-12">
        <div className="card-premium p-8 sm:p-10">
          <div className="space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Order Cancellations</h2>
            <p>
              You can cancel your pickup request at any time before the driver arrives at your address. Once clothes are picked up, cancellations are not permitted.
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">2. Damage Policy</h2>
            <p>
              We handle every garment with extreme care. In the rare event of damage occurring during ironing, pressing, or dry cleaning due to our negligence, we will investigate and compensate up to a maximum of 5 times the service fee charged for that item, or the market value of the item, whichever is lower.
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">3. Refunds</h2>
            <p>
              Refunds for online payments are processed to the original payment source within 5–7 working days in the event of cancellation or disputed service quality verified by our inspection team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
