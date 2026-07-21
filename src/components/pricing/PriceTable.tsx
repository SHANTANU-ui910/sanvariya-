'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Search, Shirt, Wind, Droplets, Crown, ArrowRight, Truck, Sparkles } from 'lucide-react';
import {
  PRICE_CATEGORIES,
  PRICE_ITEMS,
  getCategoryMeta,
  getItemsByCategory,
  type PriceCategory,
} from '@/lib/pricing';

type FilterCategory = 'all' | PriceCategory;

const CATEGORY_ICONS: Record<PriceCategory, typeof Shirt> = {
  'normal-press': Shirt,
  'steam-press': Wind,
  'dry-cleaning': Droplets,
  premium: Crown,
};

export default function PriceTable() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [search, setSearch] = useState('');

  // Scroll to hash anchor on load (footer links)
  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as PriceCategory;
    if (hash && PRICE_CATEGORIES.some((c) => c.id === hash)) {
      setActiveCategory(hash);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, []);

  const filtered = useMemo(() => {
    return PRICE_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const groupedCategories = useMemo(() => {
    if (activeCategory !== 'all') return [activeCategory];
    return PRICE_CATEGORIES.map((c) => c.id);
  }, [activeCategory]);

  const showGrouped = activeCategory === 'all' && !search;

  return (
    <div className="container-main pb-20 lg:pb-28">
      {/* Quick stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
        {[
          { icon: Sparkles, label: 'Starting from', value: '₹7' },
          { icon: Shirt, label: 'Garment types', value: `${PRICE_ITEMS.length}+` },
          { icon: Truck, label: 'Pickup & delivery', value: 'Free' },
          { icon: Wind, label: 'Express option', value: '24 hr' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-[#252019] rounded-2xl border border-[#E7E5E4] dark:border-[#44403C] p-4 sm:p-5 text-center"
          >
            <stat.icon size={18} className="text-[#52796F] mx-auto mb-2" />
            <p className="text-lg sm:text-xl font-bold text-[#1C1917] dark:text-white">{stat.value}</p>
            <p className="text-[11px] text-[#78716C] dark:text-[#A8A29E] mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Category cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {PRICE_CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id];
          const count = getItemsByCategory(cat.id).length;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(isActive ? 'all' : cat.id)}
              className={`text-left rounded-2xl p-5 border-2 transition-all cursor-pointer ${
                isActive
                  ? 'border-[#52796F] bg-[#E8F0EC] dark:bg-[#52796F]/15 shadow-md'
                  : 'border-[#E7E5E4] dark:border-[#44403C] bg-white dark:bg-[#252019] hover:border-[#A4C3B2]'
              }`}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: cat.accentLight, color: cat.accent }}
              >
                <Icon size={20} />
              </div>
              <p className="font-bold text-[#1C1917] dark:text-white">{cat.label}</p>
              <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-0.5 mb-2">{cat.tagline}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold" style={{ color: cat.accent }}>
                  from {cat.startingPrice}
                </span>
                <span className="text-[10px] text-[#78716C]">{count} items</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Search + filter pills */}
      <div className="sticky top-16 lg:top-[4.5rem] z-30 bg-[#FBF8F4]/95 dark:bg-[#1A1614]/95 backdrop-blur-md py-4 -mx-1 px-1 mb-6">
        <div className="relative mb-3">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78716C]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search garments — shirt, saree, blazer…"
            className="input-modern pl-12"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#52796F] text-white'
                : 'bg-white dark:bg-[#252019] text-[#57534E] dark:text-[#A8A29E] border border-[#E7E5E4] dark:border-[#44403C]'
            }`}
          >
            All ({PRICE_ITEMS.length})
          </button>
          {PRICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#52796F] text-white'
                  : 'bg-white dark:bg-[#252019] text-[#57534E] dark:text-[#A8A29E] border border-[#E7E5E4] dark:border-[#44403C]'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="font-semibold text-[#1C1917] dark:text-white mb-1">No garments found</p>
          <p className="text-sm text-[#78716C]">Try a different search or category filter.</p>
        </div>
      ) : showGrouped ? (
        <div className="space-y-12">
          {groupedCategories.map((catId) => {
            const meta = getCategoryMeta(catId);
            const items = getItemsByCategory(catId).filter((item) =>
              item.name.toLowerCase().includes(search.toLowerCase())
            );
            if (items.length === 0) return null;
            const Icon = CATEGORY_ICONS[catId];
            return (
              <section key={catId} id={catId} className="scroll-mt-36">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: meta.accentLight, color: meta.accent }}
                  >
                    <Icon size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#1C1917] dark:text-white">{meta.label}</h2>
                    <p className="text-sm text-[#78716C] dark:text-[#A8A29E]">{meta.description}</p>
                  </div>
                  <span className="ml-auto text-sm font-bold hidden sm:block" style={{ color: meta.accent }}>
                    from {meta.startingPrice}
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {items.map((item) => (
                    <PriceCard key={`${catId}-${item.name}`} name={item.name} price={item.price} accent={meta.accent} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((item, i) => {
            const meta = getCategoryMeta(item.category);
            return (
              <PriceCard
                key={`${item.category}-${item.name}-${i}`}
                name={item.name}
                price={item.price}
                accent={meta.accent}
                category={meta.shortLabel}
              />
            );
          })}
        </div>
      )}

      {/* CTA */}
      <div className="mt-16 rounded-3xl bg-gradient-to-br from-[#52796F] to-[#2D4A3E] p-8 sm:p-10 text-center text-white">
        <h3 className="text-2xl font-bold mb-2">Ready to book your pickup?</h3>
        <p className="text-[#A4C3B2] text-sm mb-6 max-w-md mx-auto">
          Free doorstep collection across Indore. Schedule in under 2 minutes.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/booking" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#2D4A3E] font-semibold rounded-xl hover:bg-[#FBF8F4] transition">
            Book Free Pickup <ArrowRight size={16} />
          </Link>
          <a href="tel:+916262505014" className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition">
            Call 6262505014
          </a>
        </div>
      </div>
    </div>
  );
}

function PriceCard({
  name,
  price,
  accent,
  category,
}: {
  name: string;
  price: string;
  accent: string;
  category?: string;
}) {
  return (
    <div className="group flex items-center justify-between gap-3 bg-white dark:bg-[#252019] rounded-xl border border-[#E7E5E4] dark:border-[#44403C] px-4 py-3.5 hover:border-[#A4C3B2] hover:shadow-sm transition-all">
      <div className="min-w-0">
        <p className="font-semibold text-sm text-[#1C1917] dark:text-white truncate">{name}</p>
        {category && (
          <p className="text-[10px] font-medium uppercase tracking-wider mt-0.5" style={{ color: accent }}>
            {category}
          </p>
        )}
      </div>
      <span className="font-bold text-sm shrink-0" style={{ color: accent }}>
        {price}
      </span>
    </div>
  );
}
