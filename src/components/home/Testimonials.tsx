'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  { name: 'Priya Sharma', area: 'Vijay Nagar', text: 'My silk saree came back looking brand new. Excellent steam press and on-time delivery.', service: 'Steam Press' },
  { name: 'Rahul Verma', area: 'Palasia', text: 'Best dry cleaning in Indore. My sherwani before the wedding was absolutely perfect.', service: 'Premium' },
  { name: 'Anita Patel', area: 'Scheme 54', text: 'Doorstep pickup is so convenient. They came on time and delivered the next day.', service: 'Pickup' },
  { name: 'Suresh Joshi', area: 'Vijay Nagar', text: 'Affordable and top quality. My office shirts look crisp every single week.', service: 'Normal Press' },
  { name: 'Kavya Mishra', area: 'Rau', text: 'Wedding lehenga cleaned perfectly. Colours vibrant, zero damage. Worth it!', service: 'Premium' },
  { name: 'Deepak Rawat', area: 'Nipania', text: 'Fast, reliable, affordable. Using Sanvariya for 2 years. Never disappointed.', service: 'Dry Clean' },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-white-section">
      <div className="container-main">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-lg">
            <p className="eyebrow">Reviews</p>
            <h2 className="section-title">Stories from Indore</h2>
            <p className="section-subtitle">Real feedback from families and professionals who trust us.</p>
          </div>
          <div className="flex items-center gap-4 px-6 py-5 rounded-2xl bg-[#FBF8F4] dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C]">
            <span className="text-4xl font-bold text-[#2D4A3E] dark:text-white">4.8</span>
            <div>
              <div className="flex gap-0.5 mb-1">{[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-amber-400 fill-amber-400" />)}</div>
              <p className="text-xs text-[#78716C]">247+ Google reviews</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.blockquote 
              key={r.name} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="card p-6 flex flex-col hover:border-[#6B9080] transition-all duration-300"
            >
              <div className="flex justify-between mb-4">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map(j => (
                    <Star key={j} size={12} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <Quote size={20} className="text-[#A4C3B2]/30 dark:text-[#52796F]/30" />
              </div>
              <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed flex-1 mb-6 font-medium italic">&ldquo;{r.text}&rdquo;</p>
              <footer className="flex items-center justify-between pt-4 border-t border-[#F5F5F4] dark:border-[#44403C]/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6B9080] to-[#52796F] flex items-center justify-center text-white text-[11px] font-black shadow-sm">
                    {r.name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <cite className="not-italic text-sm font-bold text-[#1C1917] dark:text-white block">{r.name}</cite>
                    <p className="text-[10px] text-[#78716C] dark:text-[#A8A29E] font-medium mt-0.5">{r.area}</p>
                  </div>
                </div>
                <span className="text-[9px] font-black uppercase tracking-wider text-[#52796F] dark:text-[#A4C3B2] bg-[#E8F0EC] dark:bg-[#52796F]/20 px-2.5 py-1 rounded-full">
                  {r.service}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
