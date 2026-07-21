'use client';

import { Shield, Timer, Leaf, Heart, Truck, Sparkles } from 'lucide-react';

const items = [
  { icon: Shield, text: 'Fabric-safe process' },
  { icon: Timer, text: '24-hour express' },
  { icon: Leaf, text: 'Eco detergents' },
  { icon: Heart, text: '2,500+ happy clients' },
  { icon: Truck, text: 'Free pickup' },
  { icon: Sparkles, text: 'Premium finish' },
];

export default function TrustStrip() {
  const loop = [...items, ...items];
  return (
    <div className="bg-[#2D4A3E] py-3.5 overflow-hidden">
      <div className="animate-marquee flex w-max">
        {loop.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="flex items-center gap-2.5 px-10 text-sm text-[#A4C3B2] whitespace-nowrap">
              <Icon size={14} />
              {item.text}
              <span className="text-[#52796F]">✦</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
