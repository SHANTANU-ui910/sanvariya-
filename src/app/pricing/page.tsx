import PriceTable from '@/components/pricing/PriceTable';
import PageHeader from '@/components/ui/PageHeader';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing | Transparent Laundry Prices',
  description:
    'View complete price list for normal press, steam press, dry cleaning and premium dry cleaning services. Affordable rates starting from ₹7.',
};

export default function PricingPage() {
  return (
    <div className="page-shell pb-0">
      <PageHeader
        label="Pricing"
        title={
          <>
            Complete <span className="text-[#52796F] dark:text-[#A4C3B2]">price list</span>
          </>
        }
        subtitle="All prices are per piece, fully inclusive. No hidden charges. Browse by category or search any garment."
      />
      <PriceTable />
    </div>
  );
}
