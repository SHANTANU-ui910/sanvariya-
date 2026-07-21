'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, MessageCircle, Clock, ArrowUpRight, Sparkles } from 'lucide-react';

const links = {
  quick: [
    { label: 'Home', href: '/' }, { label: 'Pricing', href: '/pricing' },
    { label: 'Book Now', href: '/booking' }, { label: 'Track Order', href: '/track' },
    { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Normal Press', href: '/pricing#normal-press' },
    { label: 'Steam Press', href: '/pricing#steam-press' },
    { label: 'Dry Cleaning', href: '/pricing#dry-cleaning' },
    { label: 'Premium Care', href: '/pricing#premium' },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' }, { label: 'Refund', href: '/refund' }, { label: 'Terms', href: '/terms' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#2D4A3E] text-[#A4C3B2]">
      <div className="container-main py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[#6B9080] flex items-center justify-center">
                <Sparkles size={18} className="text-white" />
              </div>
              <div>
                <span className="block font-semibold text-white">Sanvariya</span>
                <span className="block text-[10px] tracking-widest uppercase text-[#A4C3B2]">Iron Company</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">Premium laundry, steam press & dry cleaning in Indore since 2019.</p>
            <div className="space-y-2.5 text-sm">
              <a href="tel:+916262505014" className="flex items-center gap-2 hover:text-white transition"><Phone size={14} /> +91 6262505014</a>
              <a href="mailto:sanvariya@gmail.com" className="flex items-center gap-2 hover:text-white transition"><Mail size={14} /> sanvariya@gmail.com</a>
              <p className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" /> Amirat Palace Shop 13, Indore 452010</p>
              <p className="flex items-center gap-2"><Clock size={14} /> Mon–Sun · 8 AM – 8 PM</p>
            </div>
          </div>

          {[
            { title: 'Links', items: links.quick },
            { title: 'Services', items: links.services },
            { title: 'Legal', items: links.legal },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.items.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm hover:text-white transition flex items-center gap-1 group">
                      {l.label}<ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#52796F]/40">
        <div className="container-main py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#52796F]">
          <p>© {new Date().getFullYear()} Sanvariya The Iron Company</p>
          <a href="https://wa.me/916262505014" className="flex items-center gap-1.5 hover:text-white transition"><MessageCircle size={13} /> Chat on WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
