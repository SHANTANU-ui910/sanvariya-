import Hero from '@/components/home/Hero';
import TrustStrip from '@/components/home/TrustStrip';
import Features from '@/components/home/Features';
import HowItWorks from '@/components/home/HowItWorks';
import Services from '@/components/home/Services';
import Testimonials from '@/components/home/Testimonials';
import CTABanner from '@/components/home/CTABanner';
import FAQ from '@/components/home/FAQ';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sanvariya The Iron Company | Premium Laundry & Dry Cleaning in Indore',
  description: 'Premium laundry, steam press & dry cleaning in Indore. Doorstep pickup, affordable prices, express delivery. Book online now!',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Features />
      <HowItWorks />
      <Services />
      <Testimonials />
      <CTABanner />
      <FAQ />
    </>
  );
}
