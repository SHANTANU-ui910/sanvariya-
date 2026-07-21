'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Menu, X, Sun, Moon, Phone, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Track', href: '/track' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', fn);
    fn();
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (href: string) => {
    const path = href.split('#')[0];
    return path === '/' ? pathname === '/' : pathname.startsWith(path);
  };

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'p-3 sm:p-4' : 'p-0'}`}>
        <nav className={`transition-all duration-300 ${
          scrolled
            ? 'mx-auto max-w-[72rem] bg-white/75 dark:bg-[#1A1614]/75 border border-white/60 dark:border-white/10 rounded-2xl shadow-lg shadow-[#2D4A3E]/5 backdrop-blur-xl'
            : 'bg-transparent border-b border-transparent'
        }`}>
          <div className="container-main flex items-center justify-between h-16 lg:h-[4.5rem] gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 hover:opacity-90 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6B9080] to-[#52796F] flex items-center justify-center shadow-md shadow-[#52796F]/20">
                <span className="text-white font-bold text-base">S</span>
              </div>
              <div className="hidden sm:block">
                <span className="block font-black text-sm text-[#1C1917] dark:text-white leading-none tracking-tight">Sanvariya</span>
                <span className="block text-[9px] font-bold text-[#52796F] dark:text-[#A4C3B2] tracking-[0.18em] uppercase mt-0.5">Iron Company</span>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden xl:flex items-center gap-1.5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 ${
                    isActive(item.href)
                      ? 'text-[#52796F] bg-[#E8F0EC] dark:bg-[#52796F]/25 dark:text-[#A4C3B2]'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {mounted && (
                <button
                  onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                  className="p-2.5 rounded-xl text-[#78716C] hover:bg-[#E8F0EC] dark:hover:bg-[#252019] hover:text-[#1C1917] dark:hover:text-white transition-colors cursor-pointer"
                  aria-label="Toggle theme"
                >
                  {resolvedTheme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              )}
              <a
                href="tel:+916262505014"
                className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#52796F] dark:text-[#A4C3B2] hover:text-[#2D4A3E] transition-colors"
              >
                <Phone size={13} />
                6262505014
              </a>
              <Link href="/booking" className="hidden sm:inline-flex btn-primary !py-2.5 !px-5 !text-xs !uppercase !tracking-wider !rounded-xl">
                Book Pickup
              </Link>
              <button
                onClick={() => setOpen(true)}
                className="xl:hidden p-2.5 rounded-xl hover:bg-[#E8F0EC] dark:hover:bg-[#252019] cursor-pointer"
                aria-label="Menu"
              >
                <Menu size={20} className="text-[#1C1917] dark:text-white" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm xl:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed top-0 right-0 bottom-0 z-[61] w-[min(100%,320px)] bg-white dark:bg-[#1A1614] shadow-2xl xl:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-[#E7E5E4] dark:border-[#44403C]">
                <span className="font-bold text-[#1C1917] dark:text-white">Menu</span>
                <button onClick={() => setOpen(false)} className="p-2 rounded-lg hover:bg-[#F5F5F4] dark:hover:bg-[#252019] cursor-pointer">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-1">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-base font-medium ${
                      isActive(item.href)
                        ? 'bg-[#52796F] text-white'
                        : 'text-[#1C1917] dark:text-white hover:bg-[#F5F5F4] dark:hover:bg-[#252019]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="p-5 border-t border-[#E7E5E4] dark:border-[#44403C]">
                <Link href="/booking" onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
                  Book Free Pickup <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
