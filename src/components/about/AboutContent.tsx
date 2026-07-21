'use client';

import { motion } from 'framer-motion';
import { Shield, Star, Truck, Heart, Award, Users, ArrowRight, MapPin, Phone, Clock } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';
import PageHeader from '@/components/ui/PageHeader';

const values = [
  { icon: Shield, title: 'Quality First', desc: 'Professional-grade equipment and premium detergents for every order.', color: '#52796F' },
  { icon: Star, title: 'Expert Staff', desc: 'Trained team handling your clothes with expertise and genuine care.', color: '#2D4A3E' },
  { icon: Truck, title: 'Doorstep Service', desc: 'Free pickup & delivery from your home or office — zero hassle.', color: '#6B9080' },
  { icon: Heart, title: 'Customer Love', desc: '2,500+ happy customers trust us with their most precious garments.', color: '#C9785C' },
  { icon: Award, title: 'Premium Results', desc: 'Crisp, clean, fresh clothes — guaranteed satisfaction every time.', color: '#52796F' },
  { icon: Users, title: 'Community Trust', desc: 'Proudly serving Indore since 2019. Five years of excellence.', color: '#2D4A3E' },
];

const stats = [
  { value: 2500, label: 'Happy Customers', suffix: '+' },
  { value: 50000, label: 'Garments Cleaned', suffix: '+' },
  { value: 5, label: 'Years Experience', suffix: '+' },
  { value: 98, label: 'Satisfaction Rate', suffix: '%' },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 20);
    return () => clearInterval(timer);
  }, [target, inView]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function AboutContent() {
  return (
    <div className="page-shell pb-24">
      <PageHeader
        label="Our Story"
        title={<>About <span className="text-[#52796F] dark:text-[#A4C3B2]">Sanvariya</span></>}
        subtitle="Indore's most trusted premium laundry & dry cleaning service since 2019."
      />

      <section className="py-16 lg:py-20 bg-white-section">
        <div className="container-main">
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-16 items-start">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1917] dark:text-white mb-6">
                From a small press shop to Indore&apos;s trusted laundry partner
              </h2>
              <div className="space-y-4 text-[#57534E] dark:text-[#A8A29E] text-sm leading-relaxed">
                <p>
                  Founded in 2019, <strong className="text-[#1C1917] dark:text-white">Sanvariya The Iron Company</strong> began with a simple mission: give the people of Indore access to truly professional laundry services without the premium price tag.
                </p>
                <p>
                  What started as a small press shop at <strong className="text-[#1C1917] dark:text-white">Amirat Palace, Indore</strong> has grown into a full-service laundry company trusted by thousands of families, professionals, and businesses.
                </p>
                <p>
                  We specialise in <strong className="text-[#1C1917] dark:text-white">normal pressing, steam press, dry cleaning,</strong> and <strong className="text-[#1C1917] dark:text-white">premium care</strong> for luxury garments — lehengas, sherwanis, woollen coats, and more.
                </p>
                <p>
                  Our <strong className="text-[#1C1917] dark:text-white">doorstep pickup & delivery</strong> means you never have to step out. We come to you, clean your clothes with professional care, and deliver them back — fresh, crisp, and on time.
                </p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-4">
              {[
                { icon: MapPin, title: 'Location', desc: 'Amirat Palace Shop 13, Indore 452010' },
                { icon: Phone, title: 'Contact', desc: '+91 6262505014' },
                { icon: Clock, title: 'Hours', desc: 'Mon – Sun: 8 AM – 8 PM' },
              ].map((item) => (
                <div key={item.title} className="card p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F0EC] dark:bg-[#52796F]/20 flex items-center justify-center text-[#52796F] shrink-0">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[#1C1917] dark:text-white">{item.title}</p>
                    <p className="text-sm text-[#78716C] dark:text-[#A8A29E]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gradient-to-br from-[#52796F] to-[#2D4A3E] text-white">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <div className="text-3xl sm:text-4xl font-bold mb-1 tabular-nums">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-[#A4C3B2] text-xs font-semibold uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-soft">
        <div className="container-main">
          <div className="max-w-xl mb-14">
            <p className="eyebrow">Our Values</p>
            <h2 className="section-title">Why choose Sanvariya?</h2>
            <p className="section-subtitle">The principles behind every fold, press, and delivery.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="card p-7 group">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-105" style={{ background: `${v.color}18`, color: v.color }}>
                    <Icon size={22} />
                  </div>
                  <h3 className="font-bold text-[#1C1917] dark:text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-[#78716C] dark:text-[#A8A29E] leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white-section">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="container-main text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1917] dark:text-white mb-4">Ready for spotless clothes?</h2>
          <p className="text-[#78716C] dark:text-[#A8A29E] text-sm mb-8 max-w-md mx-auto">
            Book a free doorstep pickup and experience premium laundry care.
          </p>
          <Link href="/booking" className="btn-primary inline-flex">
            Book Free Pickup <ArrowRight size={15} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
