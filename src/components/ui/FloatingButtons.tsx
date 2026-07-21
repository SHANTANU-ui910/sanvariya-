'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, ArrowUp, X } from 'lucide-react';

export default function FloatingButtons() {
  const [top, setTop] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setTop(window.scrollY > 400);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-50 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <>
            <motion.a href="tel:+916262505014" initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.9 }}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#2D4A3E] text-white rounded-2xl shadow-lg text-sm font-medium">
              <Phone size={16} /> Call
            </motion.a>
            <motion.a href="https://wa.me/916262505014" target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.9 }}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-white rounded-2xl shadow-lg text-sm font-medium">
              <MessageCircle size={16} /> WhatsApp
            </motion.a>
          </>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <AnimatePresence>
          {top && (
            <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-10 h-10 bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-2xl shadow-md flex items-center justify-center text-[#52796F] hover:text-[#6B9080] transition"
              aria-label="Scroll to top">
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>
        <button onClick={() => setOpen(!open)}
          className={`w-12 h-12 rounded-2xl shadow-lg flex items-center justify-center transition-colors ${open ? 'bg-[#78716C] text-white' : 'bg-[#6B9080] text-white hover:bg-[#52796F]'}`}
          aria-label="Contact">
          {open ? <X size={20} /> : <MessageCircle size={20} />}
        </button>
      </div>
    </div>
  );
}
