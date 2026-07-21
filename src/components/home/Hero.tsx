'use client';

import Link from 'next/link';
import { ArrowRight, Star, MapPin, Clock, Check, Shirt, Wind, Droplets, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const perks = ['Free doorstep pickup & delivery', 'Fabric-safe eco-friendly care', 'Affordable rates from ₹7/piece'];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero dark:bg-hero-dark py-16 sm:py-20 lg:py-28">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-10 w-[600px] h-[600px] rounded-full bg-[#A4C3B2]/20 dark:bg-[#52796F]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] rounded-full bg-[#F3E8E2]/70 dark:bg-[#52796F]/5 blur-[100px] pointer-events-none" />

      <div className="container-main relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text & CTAs */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            {/* Trust rating badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-[#252019]/80 border border-[#E7E5E4] dark:border-[#44403C] shadow-sm mb-6 backdrop-blur-sm">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={11} className="text-amber-400 fill-amber-400 -mr-0.5" />
                ))}
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#57534E] dark:text-[#A8A29E]">
                4.8 rating · 2,500+ happy customers in Indore
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#1C1917] dark:text-white leading-[1.08] tracking-tight mb-6">
              Fresh, folded &{' '}
              <span className="relative inline-block text-gradient-brand">
                flawless
              </span>
              {' '}— every time.
            </h1>

            {/* Paragraph */}
            <p className="text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] leading-relaxed mb-8">
              Indore&apos;s premium steam press, dry cleaning, and laundry service with free doorstep pickup. Your garments deserve professional, spa-level care.
            </p>

            {/* Perks list */}
            <ul className="space-y-3.5 mb-10">
              {perks.map((p, idx) => (
                <motion.li 
                  key={p} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="flex items-center gap-3 text-sm font-medium text-[#44403C] dark:text-[#D6D3D1]"
                >
                  <span className="w-5 h-5 rounded-full bg-gradient-to-r from-[#6B9080] to-[#52796F] flex items-center justify-center shrink-0 shadow-sm">
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </span>
                  {p}
                </motion.li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link href="/booking" className="btn-primary flex items-center gap-2 group">
                Book Free Pickup 
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/pricing" className="btn-secondary">
                See Pricing List
              </Link>
            </div>

            {/* Contacts info */}
            <div className="flex flex-wrap gap-5 text-xs font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E]">
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-[#52796F]" /> Amirat Palace, Indore
              </span>
              <span className="flex items-center gap-2">
                <Clock size={14} className="text-[#52796F]" /> Open 8 AM – 8 PM Daily
              </span>
            </div>
          </motion.div>

          {/* Right Column: Visual layered dashboard card system */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative lg:pl-6 h-full flex items-center justify-center"
          >
            {/* Glowing background halo */}
            <div className="absolute inset-0 bg-[#52796F]/10 dark:bg-[#A4C3B2]/5 blur-3xl rounded-full scale-75 -z-10 animate-pulse" />

            {/* Complex Console Graphics */}
            <div className="w-full relative max-w-md">
              
              {/* Overlapping Card 1: Main Control Panel */}
              <div className="rounded-[2.25rem] overflow-hidden bg-gradient-to-br from-[#2D4A3E] via-[#21372E] to-[#12201A] p-7 sm:p-9 text-white shadow-2xl relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none" />
                
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <span className="text-[#A4C3B2] text-[10px] font-bold uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-md">
                      ✨ Sanvariya Smart Care
                    </span>
                    <p className="text-white text-2xl sm:text-3xl font-extrabold tracking-tight mt-3 leading-tight">
                      Professional<br />Garment Care
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#A4C3B2]">
                    <Shirt size={24} />
                  </div>
                </div>

                {/* Counter statistics bar */}
                <div className="grid grid-cols-3 gap-3 bg-black/25 rounded-2xl p-4 border border-white/5">
                  {[
                    { val: '2.5K+', label: 'Clients' },
                    { val: '50K+', label: 'Garments' },
                    { val: '24hr', label: 'Express Delivery' },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <p className="text-white font-extrabold text-sm sm:text-base">{s.val}</p>
                      <p className="text-[#A4C3B2] text-[8px] uppercase tracking-wider font-bold mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Overlapping Card 2: Interactive Glass Panel (floating bottom right) */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -right-4 sm:-right-8 bg-white/85 dark:bg-[#252019]/90 border border-white/60 dark:border-white/15 rounded-2xl p-4 shadow-xl backdrop-blur-md max-w-[200px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-[#52796F] dark:text-[#A4C3B2] uppercase tracking-wider">Status</p>
                    <p className="text-[11px] font-black text-[#1C1917] dark:text-white mt-0.5">100% Insured</p>
                  </div>
                </div>
              </motion.div>

              {/* Overlapping Card 3: Interactive Glass Panel (floating top left) */}
              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-6 -left-4 sm:-left-8 bg-white/85 dark:bg-[#252019]/90 border border-white/60 dark:border-white/15 rounded-2xl p-4 shadow-xl backdrop-blur-md max-w-[210px] flex flex-col gap-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping absolute" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 relative" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Live Pressing</span>
                </div>
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#E8F0EC] dark:bg-[#52796F]/20 flex items-center justify-center text-[#52796F]">
                    <Wind size={14} />
                  </div>
                  <div>
                    <p className="text-[11px] font-black text-[#1C1917] dark:text-white">Premium Steam</p>
                    <p className="text-[9px] text-[#78716C] dark:text-[#A8A29E]">Fabric-safe vacuum press</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
