import ContactContent from '@/components/contact/ContactContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Reach Sanvariya',
  description:
    'Contact Sanvariya The Iron Company. Find phone, email, WhatsApp, address in Indore, business hours, or send an inquiry message.',
};

export default function ContactPage() {
  return <ContactContent />;
}
