export type PriceCategory = 'normal-press' | 'steam-press' | 'dry-cleaning' | 'premium';

export interface PriceItem {
  name: string;
  price: string;
  category: PriceCategory;
}

export interface PriceCategoryMeta {
  id: PriceCategory;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
  startingPrice: string;
  accent: string;
  accentLight: string;
  badge?: string;
  featured?: boolean;
}

export const PRICE_CATEGORIES: PriceCategoryMeta[] = [
  {
    id: 'normal-press',
    label: 'Normal Press',
    shortLabel: 'Normal',
    tagline: 'Daily essentials',
    description: 'Crisp ironing for shirts, trousers & everyday wear.',
    startingPrice: '₹7',
    accent: '#52796F',
    accentLight: '#E8F0EC',
    badge: 'Popular',
  },
  {
    id: 'steam-press',
    label: 'Steam Press',
    shortLabel: 'Steam',
    tagline: 'Premium fabrics',
    description: 'Vacuum steam for suits, sarees & delicate fabrics.',
    startingPrice: '₹15',
    accent: '#2D4A3E',
    accentLight: '#D4E4DC',
    badge: 'Best value',
    featured: true,
  },
  {
    id: 'dry-cleaning',
    label: 'Dry Cleaning',
    shortLabel: 'Dry Clean',
    tagline: 'Deep treatment',
    description: 'Solvent-based cleaning for premium garments.',
    startingPrice: '₹9',
    accent: '#6B9080',
    accentLight: '#E8F0EC',
    badge: 'Eco care',
  },
  {
    id: 'premium',
    label: 'Premium Care',
    shortLabel: 'Premium',
    tagline: 'Luxury garments',
    description: 'Expert care for lehengas, sherwanis & designer wear.',
    startingPrice: '₹60',
    accent: '#C9785C',
    accentLight: '#F3E8E2',
    badge: 'Luxury',
  },
];

export const PRICE_ITEMS: PriceItem[] = [
  // Normal Press
  { name: 'Shirt / T-Shirt', price: '₹7', category: 'normal-press' },
  { name: 'Trousers / Pants', price: '₹10', category: 'normal-press' },
  { name: 'Kurta / Kurti', price: '₹10', category: 'normal-press' },
  { name: 'Dupatta', price: '₹10', category: 'normal-press' },
  { name: 'Salwar Kameez', price: '₹15', category: 'normal-press' },
  { name: 'Saree', price: '₹20', category: 'normal-press' },
  { name: 'Bedsheet (Single)', price: '₹20', category: 'normal-press' },
  { name: 'Bedsheet / Saree', price: '₹25', category: 'normal-press' },
  { name: 'Jacket (Light)', price: '₹20', category: 'normal-press' },
  { name: 'Blanket (Small)', price: '₹30', category: 'normal-press' },
  { name: 'Blanket (Large)', price: '₹35', category: 'normal-press' },
  // Steam Press
  { name: 'Shirt / T-Shirt', price: '₹15', category: 'steam-press' },
  { name: 'Dupatta', price: '₹15', category: 'steam-press' },
  { name: 'Trousers / Pants', price: '₹20', category: 'steam-press' },
  { name: 'Kurta', price: '₹20', category: 'steam-press' },
  { name: 'Salwar Kameez', price: '₹30', category: 'steam-press' },
  { name: 'Saree', price: '₹60', category: 'steam-press' },
  { name: 'Blanket (Small)', price: '₹50', category: 'steam-press' },
  { name: 'Blanket (Large)', price: '₹60', category: 'steam-press' },
  { name: 'Formal Suit (Set)', price: '₹80', category: 'steam-press' },
  // Dry Cleaning
  { name: 'Shirt / T-Shirt', price: '₹9', category: 'dry-cleaning' },
  { name: 'Kurta / Kurti', price: '₹30', category: 'dry-cleaning' },
  { name: 'Trousers / Pants', price: '₹35', category: 'dry-cleaning' },
  { name: 'Saree', price: '₹80', category: 'dry-cleaning' },
  { name: 'Woollen Sweater', price: '₹80', category: 'dry-cleaning' },
  { name: 'Jacket', price: '₹100', category: 'dry-cleaning' },
  { name: 'Bed Cover', price: '₹100', category: 'dry-cleaning' },
  { name: 'Suit Jacket', price: '₹120', category: 'dry-cleaning' },
  { name: 'Blanket', price: '₹120', category: 'dry-cleaning' },
  { name: 'Curtain', price: '₹100', category: 'dry-cleaning' },
  // Premium
  { name: 'Normal Fabric Shoes', price: 'From ₹60', category: 'premium' },
  { name: 'Saree (Premium)', price: 'From ₹150', category: 'premium' },
  { name: 'Woollen Long Coat', price: 'From ₹150', category: 'premium' },
  { name: 'Jacket (Heavy)', price: 'From ₹150', category: 'premium' },
  { name: 'Shawl', price: 'From ₹250', category: 'premium' },
  { name: 'Lehenga / Chunri', price: 'From ₹300', category: 'premium' },
  { name: 'Pant / Coat / Sherwani Suit', price: 'From ₹300', category: 'premium' },
  { name: 'Blazer', price: 'From ₹400', category: 'premium' },
  { name: 'Curtains', price: 'From ₹120', category: 'premium' },
  { name: 'Comforter', price: 'From ₹450', category: 'premium' },
];

/** Featured items shown on home page pricing cards */
export const HOME_PRICING_HIGHLIGHTS: Record<PriceCategory, { name: string; price: string }[]> = {
  'normal-press': [
    { name: 'Shirt / T-Shirt', price: '₹7' },
    { name: 'Trousers / Pants', price: '₹10' },
    { name: 'Bedsheet / Saree', price: '₹25' },
    { name: 'Blanket', price: '₹30–35' },
  ],
  'steam-press': [
    { name: 'Shirt / T-Shirt', price: '₹15' },
    { name: 'Saree', price: '₹60' },
    { name: 'Formal Suit (Set)', price: '₹80' },
    { name: 'Blanket', price: '₹50–60' },
  ],
  'dry-cleaning': [
    { name: 'Shirt / T-Shirt', price: '₹9' },
    { name: 'Saree', price: '₹80' },
    { name: 'Blanket', price: '₹120' },
    { name: 'Curtain', price: '₹100' },
  ],
  premium: [
    { name: 'Lehenga / Sherwani', price: 'From ₹300' },
    { name: 'Blazer', price: 'From ₹400' },
    { name: 'Saree (Premium)', price: 'From ₹150' },
    { name: 'Shoes', price: 'From ₹60' },
  ],
};

export function getCategoryMeta(id: PriceCategory) {
  return PRICE_CATEGORIES.find((c) => c.id === id)!;
}

export function getItemsByCategory(category: PriceCategory) {
  return PRICE_ITEMS.filter((item) => item.category === category);
}

export function getCategoryItemCount(category: PriceCategory) {
  return getItemsByCategory(category).length;
}
