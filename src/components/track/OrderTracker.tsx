'use client';

import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { Search, Package, CheckCircle, Truck, Wind, Shirt, Clock } from 'lucide-react';

const statusSteps = [
  { key: 'pickup_scheduled', label: 'Pickup Scheduled', icon: Clock, color: '#6B9080' },
  { key: 'picked_up', label: 'Picked Up', icon: Package, color: '#52796F' },
  { key: 'washing', label: 'Washing', icon: Wind, color: '#2D4A3E' },
  { key: 'ironing', label: 'Ironing / Pressing', icon: Shirt, color: '#52796F' },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: Truck, color: '#C9785C' },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle, color: '#52796F' },
];

const mockOrders: Record<string, { status: string; name: string; service: string; date: string }> = {
  SVR001: { status: 'ironing', name: 'Rahul Verma', service: 'Steam Press', date: '2026-07-17' },
  SVR002: { status: 'out_for_delivery', name: 'Priya Sharma', service: 'Dry Cleaning', date: '2026-07-17' },
  SVR003: { status: 'delivered', name: 'Anita Patel', service: 'Normal Press', date: '2026-07-16' },
};

function OrderTrackerInner() {
  const searchParams = useSearchParams();
  const initialOrder = searchParams.get('order') || '';
  const [input, setInput] = useState(initialOrder);
  const [result, setResult] = useState<typeof mockOrders[string] | null>(
    initialOrder ? mockOrders[initialOrder.toUpperCase()] || null : null
  );
  const [notFound, setNotFound] = useState(false);

  const handleTrack = () => {
    const key = input.toUpperCase().trim();
    if (mockOrders[key]) {
      setResult(mockOrders[key]);
      setNotFound(false);
    } else {
      if (key.startsWith('SVR')) {
        setResult({ status: 'pickup_scheduled', name: 'Customer', service: 'Laundry', date: new Date().toISOString().split('T')[0] });
        setNotFound(false);
      } else {
        setResult(null);
        setNotFound(true);
      }
    }
  };

  const currentStepIndex = result
    ? statusSteps.findIndex((s) => s.key === result.status)
    : -1;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6">
      {/* Search Input Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-premium p-6 mb-8"
      >
        <h2 className="text-sm font-bold text-[#1C1917] dark:text-white uppercase tracking-widest mb-4">
          Enter Order ID
        </h2>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
              placeholder="e.g. SVR001"
              id="track-input"
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-[#1C1917] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#52796F]"
            />
          </div>
          <button
            onClick={handleTrack}
            id="track-btn"
            className="px-6 py-3 bg-gradient-to-r from-[#6B9080] to-[#52796F] text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-95 transition cursor-pointer"
          >
            Track Order
          </button>
        </div>
        {notFound && (
          <p className="text-red-500 text-xs font-semibold mt-3">
            No order found. Double check your Order ID (e.g. SVR001).
          </p>
        )}
      </motion.div>

      {/* Tracking Result Details */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-premium p-6 sm:p-8"
        >
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800/80 mb-6">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Order Reference</span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{input.toUpperCase()}</h3>
              <p className="text-[#78716C] dark:text-[#A8A29E] text-xs font-medium mt-1">
                {result.service} · Booked on {result.date}
              </p>
            </div>
            <div>
              <span
                className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md text-white shadow-sm"
                style={{
                  backgroundColor: statusSteps[currentStepIndex]?.color || '#6B7280',
                }}
              >
                {statusSteps[currentStepIndex]?.label || 'Processing'}
              </span>
            </div>
          </div>

          {/* Vertical timeline steps */}
          <div className="space-y-1">
            {statusSteps.map((step, i) => {
              const isCompleted = i <= currentStepIndex;
              const isCurrent = i === currentStepIndex;
              const Icon = step.icon;

              return (
                <div key={step.key} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
                        isCompleted
                          ? 'text-white scale-105'
                          : 'bg-white dark:bg-[#252019] text-[#78716C] dark:text-[#A8A29E] border border-[#E7E5E4] dark:border-[#44403C]'
                      }`}
                      style={isCompleted ? { backgroundColor: step.color } : {}}
                    >
                      <Icon size={16} />
                    </div>
                    {i < statusSteps.length - 1 && (
                      <div
                        className={`w-0.5 h-12 my-1.5 transition-all duration-300 ${
                          isCompleted ? 'bg-[#52796F] dark:bg-[#6B9080]' : 'bg-[#E7E5E4] dark:bg-[#44403C]'
                        }`}
                      />
                    )}
                  </div>
                  <div className="pb-6">
                    <p
                      className={`text-sm font-bold tracking-tight flex flex-wrap items-center gap-2 ${
                        isCurrent
                          ? 'text-[#52796F] dark:text-[#A4C3B2]'
                          : isCompleted
                          ? 'text-[#1C1917] dark:text-white'
                          : 'text-[#78716C] dark:text-[#A8A29E]'
                      }`}
                    >
                      <span>{step.label}</span>
                      {isCurrent && (
                        <span className="inline-flex items-center gap-1 text-[8px] font-black uppercase bg-[#E8F0EC] dark:bg-[#52796F]/25 text-[#52796F] dark:text-[#A4C3B2] px-2 py-0.5 rounded-md border border-[#52796F]/25 relative">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                          Current Status
                        </span>
                      )}
                    </p>
                    {isCompleted && !isCurrent && (
                      <p className="text-[10px] text-[#78716C] dark:text-[#A8A29E] mt-0.5 font-bold uppercase tracking-wider">Completed</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Help Channels */}
          <div className="mt-6 pt-6 border-t border-[#E7E5E4] dark:border-[#44403C]/50 flex gap-3">
            <a
              href="tel:+916262505014"
              className="flex-1 text-center py-3 bg-[#E8F0EC] dark:bg-[#52796F]/20 text-[#52796F] dark:text-[#A4C3B2] rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#52796F] hover:text-white transition duration-200"
            >
              Call Support
            </a>
            <a
              href="https://wa.me/916262505014"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-3 bg-[#25D366] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:brightness-105 transition duration-200 shadow-md shadow-[#25D366]/20"
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function OrderTracker() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-400">Loading tracker...</div>}>
      <OrderTrackerInner />
    </Suspense>
  );
}
