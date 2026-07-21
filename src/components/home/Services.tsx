'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Check, Crown } from 'lucide-react';
import { PRICE_CATEGORIES, HOME_PRICING_HIGHLIGHTS } from '@/lib/pricing';

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-mint-soft">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow justify-center">
            <span className="w-8 h-px bg-[#A4C3B2]" />Pricing<span className="w-8 h-px bg-[#A4C3B2]" />
          </p>
          <h2 className="section-title text-center">Simple, honest rates</h2>
          <p className="section-subtitle mx-auto text-center">
            Per-piece pricing you can trust. No surprises at checkout.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 items-stretch">
          {PRICE_CATEGORIES.map((plan, i) => {
            const items = HOME_PRICING_HIGHLIGHTS[plan.id];
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`flex flex-col rounded-3xl overflow-hidden transition-all duration-300 ${
                  plan.featured 
                    ? 'border-2 border-[#52796F] dark:border-[#6B9080] shadow-xl shadow-[#52796F]/10 dark:shadow-[#52796F]/5 scale-[1.02] bg-white dark:bg-[#252019] z-10' 
                    : 'card'
                }`}
              >
                {plan.featured && (
                  <div className="bg-[#52796F] dark:bg-[#6B9080] text-white text-center text-[9px] font-black uppercase tracking-widest py-2.5">
                    Most Popular
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <span 
                    className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider mb-4 px-2.5 py-1 rounded-md w-fit"
                    style={{ backgroundColor: plan.accentLight, color: plan.accent }}
                  >
                    {plan.id === 'premium' && <Crown size={10} />}
                    {plan.badge}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">{plan.label}</h3>
                  <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-1 mb-1 font-medium">{plan.tagline}</p>
                  <p className="text-3xl font-black mt-3 mb-5 tracking-tight" style={{ color: plan.accent }}>
                    {plan.startingPrice}
                    <span className="text-[10px] text-[#78716C] dark:text-[#A8A29E] font-bold uppercase tracking-widest ml-1">starting</span>
                  </p>
                  <ul className="space-y-3.5 flex-1 mb-6 border-t border-[#F5F5F4] dark:border-[#44403C]/50 pt-5">
                    {items.map((item) => (
                      <li key={item.name} className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-[#57534E] dark:text-[#A8A29E] min-w-0">
                          <Check size={13} className="text-[#52796F] dark:text-[#A4C3B2] shrink-0" />
                          <span className="truncate font-medium">{item.name}</span>
                        </span>
                        <span className="font-bold text-[#1C1917] dark:text-white shrink-0 ml-2">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/pricing#${plan.id}`}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                      plan.featured
                        ? 'bg-[#52796F] text-white hover:bg-[#2D4A3E] shadow-md shadow-[#52796F]/15'
                        : 'bg-[#E8F0EC] dark:bg-[#52796F]/20 text-[#52796F] dark:text-[#A4C3B2] hover:bg-[#52796F] hover:text-white dark:hover:bg-[#52796F]/40'
                    }`}
                  >
                    Full price list <ArrowRight size={13} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <Link href="/booking" className="btn-accent">
            Book free pickup <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
