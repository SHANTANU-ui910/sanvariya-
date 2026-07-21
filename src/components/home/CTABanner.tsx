'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTABanner() {
  return (
    <section className="py-20 lg:py-24">
      <div className="container-main">
        <motion.div 
          initial={{ opacity: 0, y: 24 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#52796F] via-[#2D4A3E] to-[#12201A] px-8 py-16 sm:px-14 sm:py-20 text-center shadow-xl shadow-[#2D4A3E]/10"
        >
          {/* Glowing Background sheens */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#A4C3B2]/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#A4C3B2] text-[10px] font-bold uppercase tracking-wider mb-6 border border-white/10 backdrop-blur-sm">
              <Sparkles size={12} /> Free doorstep pickup across Indore
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 max-w-2xl mx-auto leading-[1.1] tracking-tight">
              Ready for clothes that feel brand new?
            </h2>
            <p className="text-[#A4C3B2] text-sm sm:text-base mb-10 max-w-lg mx-auto font-medium">
              Book your dry cleaning or steam press in under 2 minutes. We collect, care for, and deliver them fresh to your door.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <Link href="/booking" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#2D4A3E] hover:bg-[#FBF8F4] rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-black/10 hover:-translate-y-0.5 duration-200">
                Book Free Pickup <ArrowRight size={15} />
              </Link>
              <Link href="/pricing" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/25 hover:bg-white/20 rounded-xl font-bold text-xs uppercase tracking-wider transition hover:-translate-y-0.5 duration-200">
                View Pricing List
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
