'use client';

import { motion } from 'framer-motion';
import { Shirt, Wind, Sparkles, Truck, Zap, IndianRupee } from 'lucide-react';
import Link from 'next/link';

const features = [
  { icon: Shirt, title: 'Normal Iron', desc: 'Crisp ironing for shirts, trousers & everyday wear.', price: '₹7+' },
  { icon: Wind, title: 'Steam Press', desc: 'Vacuum steam for suits, sarees & delicate fabrics.', price: '₹15+' },
  { icon: Sparkles, title: 'Dry Cleaning', desc: 'Deep cleaning for premium and delicate garments.', price: '₹9+' },
  { icon: Truck, title: 'Free Pickup', desc: 'Doorstep collection & delivery at no extra cost.', price: 'Free' },
  { icon: Zap, title: 'Express 24hr', desc: 'Same-city urgent delivery when you need it fast.', price: 'Fast' },
  { icon: IndianRupee, title: 'Fair Pricing', desc: 'Transparent per-piece rates, zero hidden fees.', price: 'Honest' },
];

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-white-section">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow justify-center">
            <span className="w-8 h-px bg-[#A4C3B2]/50" />
            Why choose us
            <span className="w-8 h-px bg-[#A4C3B2]/50" />
          </p>
          <h2 className="section-title text-center">Care that shows in every fold</h2>
          <p className="section-subtitle mx-auto text-center">From daily office wear to wedding lehengas — expert handling for every fabric.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div 
                key={f.title} 
                initial={{ opacity: 0, y: 24 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group card p-7 hover:border-[#6B9080] dark:hover:border-[#A4C3B2] hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F0EC] dark:bg-[#52796F]/20 flex items-center justify-center text-[#52796F] dark:text-[#A4C3B2] group-hover:bg-[#52796F] group-hover:text-white dark:group-hover:bg-[#6B9080] dark:group-hover:text-white transition-all duration-300 shadow-sm group-hover:scale-105">
                    <Icon size={20} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#52796F] dark:text-[#A4C3B2] bg-[#E8F0EC] dark:bg-[#52796F]/20 px-3 py-1 rounded-full">
                    {f.price}
                  </span>
                </div>
                <h3 className="font-bold text-[#1C1917] dark:text-white text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-[#78716C] dark:text-[#A8A29E] leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-14">
          <Link href="/booking" className="btn-outline hover:bg-[#52796F] hover:text-white transition-all">Start your first order</Link>
        </div>
      </div>
    </section>
  );
}
