'use client';

import { motion } from 'framer-motion';
import { Calendar, Truck, Sparkles, Package } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { icon: Calendar, title: 'Book online', desc: 'Choose your service and schedule a free pickup in 2 minutes.' },
  { icon: Truck, title: 'We collect', desc: 'Our team arrives at your door at the time you pick.' },
  { icon: Sparkles, title: 'Expert care', desc: 'Washed, steam-pressed or dry cleaned with precision.' },
  { icon: Package, title: 'Fresh delivery', desc: 'Neatly packed clothes back within 24–48 hours.' },
];

export default function HowItWorks() {
  return (
    <section className="py-24 lg:py-32 bg-soft relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh pointer-events-none" />
      <div className="container-main relative">
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="eyebrow justify-center">
            <span className="w-8 h-px bg-[#A4C3B2]/50" />
            Simple process
            <span className="w-8 h-px bg-[#A4C3B2]/50" />
          </p>
          <h2 className="section-title text-center">How it works</h2>
          <p className="section-subtitle mx-auto text-center">Four easy steps from your wardrobe to spotless perfection.</p>
        </div>

        <div className="relative">
          {/* Timeline Connector Line */}
          <div className="absolute top-8 left-[12%] right-[12%] h-0.5 border-t border-dashed border-[#6B9080]/30 dark:border-[#44403C]/40 hidden lg:block -z-10" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-14 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={step.title} 
                  initial={{ opacity: 0, y: 24 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative text-center group"
                >
                  <div className="inline-flex relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] flex items-center justify-center text-[#52796F] dark:text-[#A4C3B2] shadow-md mx-auto group-hover:scale-105 group-hover:bg-[#E8F0EC] dark:group-hover:bg-[#52796F]/25 transition-all duration-300">
                      <Icon size={24} className="transition-transform group-hover:rotate-6 duration-300" />
                    </div>
                    <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-[#C9785C] text-white text-xs font-bold flex items-center justify-center shadow-md border-2 border-white dark:border-[#1A1614]">{i + 1}</span>
                  </div>
                  <h3 className="font-bold text-[#1C1917] dark:text-white mb-2 text-base">{step.title}</h3>
                  <p className="text-sm text-[#78716C] dark:text-[#A8A29E] leading-relaxed px-4">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <Link href="/booking" className="btn-primary">Schedule pickup</Link>
        </div>
      </div>
    </section>
  );
}
