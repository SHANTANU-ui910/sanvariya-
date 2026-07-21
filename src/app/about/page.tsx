import type { Metadata } from 'next';
import AboutContent from '@/components/about/AboutContent';

export const metadata: Metadata = {
  title: 'About Us | Our Story',
  description:
    'Learn about Sanvariya The Iron Company — your trusted premium laundry partner in Indore. Our story, values, and commitment to quality.',
};

export default function AboutPage() {
  return <AboutContent />;
}
