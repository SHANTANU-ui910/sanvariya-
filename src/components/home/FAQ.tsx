'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircle, Phone } from 'lucide-react';

const faqs = [
  { q: 'How quickly will I get my clothes back?', a: 'Standard delivery is 24–48 hours. Express same-day delivery is available within Indore.' },
  { q: 'Is doorstep pickup really free?', a: 'Yes, completely free across Indore. Book online or WhatsApp us at 6262505014.' },
  { q: 'What steam press services do you offer?', a: 'Professional steam pressing from ₹15/shirt — ideal for formal wear, silk and delicate fabrics.' },
  { q: 'Can you handle lehengas and sherwanis?', a: 'Absolutely. Premium dry cleaning for high-value garments starting from ₹150 with utmost care.' },
  { q: 'What payment methods do you accept?', a: 'Cash on delivery, UPI, credit/debit cards, net banking, and QR payments.' },
  { q: 'Is there a minimum order?', a: "No minimum — whether it's one shirt or your whole family's laundry, we're happy to help." },
];

function Item({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className={`rounded-2xl border transition-all ${open ? 'border-[#A4C3B2] bg-[#E8F0EC]/50 dark:bg-[#52796F]/10' : 'border-[#E7E5E4] dark:border-[#44403C] bg-white dark:bg-[#252019]'}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer">
        <span className={`text-sm font-semibold ${open ? 'text-[#52796F]' : 'text-[#2D4A3E] dark:text-white'}`}>{faq.q}</span>
        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${open ? 'bg-[#6B9080] text-white' : 'bg-[#F3E8E2] dark:bg-[#44403C] text-[#78716C]'}`}>
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <p className="px-5 pb-5 text-sm text-[#78716C] leading-relaxed border-t border-[#A4C3B2]/30 pt-4 mx-5">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-soft">
      <div className="container-main">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">
              <span className="w-8 h-px bg-[#A4C3B2]/50" />
              FAQ
            </p>
            <h2 className="section-title">Got questions?</h2>
            <p className="section-subtitle mb-8">Everything about our services, delivery, and pricing.</p>
            <div className="rounded-3xl p-6 bg-gradient-to-br from-[#2D4A3E] via-[#21372E] to-[#12201A] text-white shadow-xl relative overflow-hidden border border-white/5">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />
              <p className="font-extrabold text-lg mb-1 tracking-tight">Need immediate help?</p>
              <p className="text-sm text-[#A4C3B2] mb-6 font-medium">We reply within minutes on WhatsApp and Call.</p>
              <div className="flex gap-3">
                <a href="https://wa.me/916262505014" target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-[#25D366] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:brightness-105 transition shadow-md shadow-[#25D366]/20">
                  <MessageCircle size={14} /> WhatsApp
                </a>
                <a href="tel:+916262505014"
                  className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-white/10 text-white border border-white/15 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/20 transition">
                  <Phone size={14} /> Call
                </a>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => <Item key={faq.q} faq={faq} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
