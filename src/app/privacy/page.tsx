import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';

export const metadata: Metadata = {
  title: 'Privacy Policy | Sanvariya',
  description: 'Privacy Policy for Sanvariya The Iron Company laundry services.',
};

export default function PrivacyPage() {
  return (
    <div className="page-shell pb-20">
      <PageHeader
        label="Legal"
        title="Privacy Policy"
        subtitle="Last updated: July 17, 2026"
      />
      <div className="max-w-3xl mx-auto px-5 sm:px-6 pb-12">
        <div className="card-premium p-8 sm:p-10">
          <div className="space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              At <strong className="text-slate-900 dark:text-white">Sanvariya The Iron Company</strong>, we prioritize your privacy. This policy explains what information we collect, how we use it, and how we keep it safe when you use our website or services.
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">1. Information We Collect</h2>
            <p>
              When you book an order or contact us, we collect your name, phone number, physical address, and service preferences to process your booking and deliver doorstep laundry services.
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">2. How We Use Information</h2>
            <p>
              We use your details to schedule pickups/deliveries, process secure payments, send order tracking updates (via SMS/WhatsApp), and provide customer support.
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">3. Security</h2>
            <p>
              Your security is vital to us. All online payments are handled securely through 256-bit encrypted SSL connections via Razorpay. We never store credit/debit card numbers on our servers.
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">4. Contact Us</h2>
            <p>
              If you have any questions about this policy, please contact us at: <strong>sanvariya@gmail.com</strong> or call <strong>+91 6262505014</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
