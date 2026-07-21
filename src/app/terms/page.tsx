import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Sanvariya',
  description: 'Terms and Conditions for using Sanvariya The Iron Company services.',
};

export default function TermsPage() {
  return (
    <div className="page-shell pb-20">
      <PageHeader
        label="Legal"
        title="Terms & Conditions"
        subtitle="Last updated: July 17, 2026"
      />
      <div className="max-w-3xl mx-auto px-5 sm:px-6 pb-12">
        <div className="card-premium p-8 sm:p-10">
          <div className="space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              By accessing this website and booking our services, you agree to comply with the following Terms and Conditions of <strong className="text-slate-900 dark:text-white">Sanvariya The Iron Company</strong>.
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">1. Scope of Services</h2>
            <p>
              We provide laundry, ironing, steam pressing, dry cleaning, and home pickup/delivery services in Indore. Delivery timelines are estimates and can vary due to weather or operational factors.
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">2. Garment Responsibility</h2>
            <p>
              Customers are required to check pockets for valuables before handing over clothes. We are not responsible for lost items (money, keys, jewelry, etc.) left inside garments.
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">3. Payments</h2>
            <p>
              Payments must be made on delivery or at the time of online checkout. Services will not be handed over without confirmation of payment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
