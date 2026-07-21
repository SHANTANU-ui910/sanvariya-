'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import {
  User,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Shirt,
  Tag,
  CreditCard,
  MessageSquare,
  ChevronRight,
  Package,
} from 'lucide-react';

const serviceTypes = ['Normal Press', 'Steam Press', 'Dry Cleaning', 'Premium Dry Cleaning'];
const clothCategories = [
  'Shirt / T-Shirt',
  'Trousers / Pants',
  'Saree',
  'Salwar Kameez',
  'Kurta / Kurti',
  'Blanket',
  'Lehenga',
  'Blazer / Suit',
  'Sherwani',
  'Bedsheet',
  'Curtains',
  'Shoes',
  'Other',
];
const timeSlots = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
];
const paymentMethods = [
  { id: 'cash', label: 'Cash', icon: '💵' },
  { id: 'upi', label: 'UPI', icon: '📱' },
  { id: 'online', label: 'Online Payment', icon: '💳' },
];

interface FormData {
  name: string;
  phone: string;
  address: string;
  serviceType: string;
  clothCategory: string;
  quantity: string;
  pickupDate: string;
  pickupTime: string;
  instructions: string;
  paymentMethod: string;
  coupon: string;
}

export default function BookingForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    address: '',
    serviceType: '',
    clothCategory: '',
    quantity: '1',
    pickupDate: '',
    pickupTime: '',
    instructions: '',
    paymentMethod: 'cash',
    coupon: '',
  });

  const update = (field: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const validateStep = (s: number) => {
    if (s === 1) {
      if (!form.name.trim()) { toast.error('Please enter your name'); return false; }
      if (!form.phone.match(/^\d{10}$/)) { toast.error('Enter a valid 10-digit phone number'); return false; }
      if (!form.address.trim()) { toast.error('Please enter your address'); return false; }
    }
    if (s === 2) {
      if (!form.serviceType) { toast.error('Please select a service type'); return false; }
      if (!form.clothCategory) { toast.error('Please select a cloth category'); return false; }
      if (!form.quantity || parseInt(form.quantity) < 1) { toast.error('Quantity must be at least 1'); return false; }
    }
    if (s === 3) {
      if (!form.pickupDate) { toast.error('Please select a pickup date'); return false; }
      if (!form.pickupTime) { toast.error('Please select a pickup time slot'); return false; }
    }
    return true;
  };

  const next = () => { if (validateStep(step)) setStep((s) => Math.min(s + 1, 4)); };
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    if (!form.paymentMethod) { toast.error('Please select a payment method'); return; }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1200));
      const orderId = 'SVR' + Date.now().toString().slice(-6);
      toast.success(`Order #${orderId} booked successfully! 🎉`);
      if (form.paymentMethod === 'online') {
        router.push(`/payment?order=${orderId}&amount=150`);
      } else {
        router.push(`/track?order=${orderId}`);
      }
    } catch {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const stepLabels = ['Your Details', 'Service Info', 'Schedule', 'Payment'];

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6">
      {/* Progress Bar */}
      <div className="flex items-center mb-12">
        {stepLabels.map((label, i) => (
          <div key={label} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                  step > i + 1
                    ? 'bg-[#52796F] dark:bg-[#6B9080] text-white shadow-md shadow-[#52796F]/10'
                    : step === i + 1
                    ? 'bg-gradient-to-br from-[#6B9080] to-[#52796F] text-white shadow-lg shadow-[#52796F]/20 scale-105'
                    : 'bg-[#F5F5F4] dark:bg-[#252019] text-[#78716C] dark:text-[#A8A29E] border border-[#E7E5E4] dark:border-[#44403C]'
                }`}
              >
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span
                className={`text-[9px] uppercase tracking-widest mt-2.5 font-bold hidden sm:block ${
                  step === i + 1
                    ? 'text-[#52796F] dark:text-[#A4C3B2]'
                    : 'text-[#78716C] dark:text-[#A8A29E]'
                }`}
              >
                {label}
              </span>
            </div>
            {i < stepLabels.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 transition-all duration-350 ${
                  step > i + 1 ? 'bg-[#52796F] dark:bg-[#6B9080]' : 'bg-[#E7E5E4] dark:bg-[#44403C]'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Main Checkout Form Card */}
      <div className="glass-panel p-6 sm:p-9 shadow-xl shadow-[#2D4A3E]/5">
        <AnimatePresence mode="wait">
          {/* Step 1 */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">Your Details</h2>
                <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-0.5">Please provide your pick up address and contact details.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78716C] dark:text-[#A8A29E]" />
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Enter your name"
                      id="booking-name"
                      className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-xl text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#52796F] dark:focus:border-[#6B9080] focus:ring-4 focus:ring-[#52796F]/10 dark:focus:ring-[#6B9080]/15 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78716C] dark:text-[#A8A29E]" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="10-digit mobile number"
                      id="booking-phone"
                      className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-xl text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#52796F] dark:focus:border-[#6B9080] focus:ring-4 focus:ring-[#52796F]/10 dark:focus:ring-[#6B9080]/15 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-2">
                    Address *
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3.5 top-4.5 text-[#78716C] dark:text-[#A8A29E]" />
                    <textarea
                      value={form.address}
                      onChange={(e) => update('address', e.target.value)}
                      placeholder="Flat/shop number, street, area, Indore..."
                      id="booking-address"
                      rows={3}
                      className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-xl text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#52796F] dark:focus:border-[#6B9080] focus:ring-4 focus:ring-[#52796F]/10 dark:focus:ring-[#6B9080]/15 transition-all resize-none"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">Service Details</h2>
                <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-0.5">Select the services and rough quantity of garments.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-3">
                    Service Type *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {serviceTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => update('serviceType', type)}
                        id={`service-${type.replace(/\s/g, '-').toLowerCase()}`}
                        className={`p-4 rounded-xl text-xs font-bold border-2 transition-all text-left cursor-pointer flex items-center justify-between group hover:scale-[1.01] ${
                          form.serviceType === type
                            ? 'border-[#52796F] bg-[#52796F]/5 text-[#52796F] dark:border-[#6B9080] dark:bg-[#6B9080]/10 dark:text-[#A4C3B2]'
                            : 'border-[#E7E5E4] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] hover:border-[#6B9080] dark:hover:border-[#A4C3B2]'
                        }`}
                      >
                        <span>{type}</span>
                        <span className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                          form.serviceType === type 
                            ? 'border-[#52796F] dark:border-[#6B9080]' 
                            : 'border-[#E7E5E4] dark:border-[#44403C]'
                        }`}>
                          {form.serviceType === type && <span className="w-2.5 h-2.5 rounded-full bg-[#52796F] dark:bg-[#6B9080]" />}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-2">
                    Garment Category *
                  </label>
                  <select
                    value={form.clothCategory}
                    onChange={(e) => update('clothCategory', e.target.value)}
                    id="booking-category"
                    className="w-full px-4 py-3.5 bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-xl text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#52796F] dark:focus:border-[#6B9080] focus:ring-4 focus:ring-[#52796F]/10 dark:focus:ring-[#6B9080]/15 transition-all cursor-pointer"
                  >
                    <option value="">Select garment category</option>
                    {clothCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-2">
                    Total Quantity *
                  </label>
                  <input
                    type="number"
                    value={form.quantity}
                    onChange={(e) => update('quantity', e.target.value)}
                    min="1"
                    max="100"
                    id="booking-quantity"
                    className="w-full px-4 py-3.5 bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-xl text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#52796F] dark:focus:border-[#6B9080] focus:ring-4 focus:ring-[#52796F]/10 dark:focus:ring-[#6B9080]/15 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-2">
                    Promo / Coupon Code
                  </label>
                  <div className="relative">
                    <Tag size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78716C] dark:text-[#A8A29E]" />
                    <input
                      type="text"
                      value={form.coupon}
                      onChange={(e) => update('coupon', e.target.value.toUpperCase())}
                      placeholder="Enter coupon code"
                      id="booking-coupon"
                      className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-xl text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#52796F] dark:focus:border-[#6B9080] focus:ring-4 focus:ring-[#52796F]/10 dark:focus:ring-[#6B9080]/15 transition-all"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">Schedule Pickup</h2>
                <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-0.5">Pick a convenient pickup date and time slot.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-2">
                    Pickup Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={form.pickupDate}
                      onChange={(e) => update('pickupDate', e.target.value)}
                      min={today}
                      id="booking-date"
                      className="w-full px-4 py-3.5 bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-xl text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#52796F] dark:focus:border-[#6B9080] focus:ring-4 focus:ring-[#52796F]/10 dark:focus:ring-[#6B9080]/15 transition-all cursor-pointer"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-3">
                    Time Slot *
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => update('pickupTime', slot)}
                        id={`timeslot-${slot.replace(/\s/g, '').replace(/[–:]/g, '-')}`}
                        className={`p-3.5 rounded-xl text-[10px] font-bold border transition-all text-center cursor-pointer ${
                          form.pickupTime === slot
                            ? 'border-[#52796F] bg-[#52796F]/5 text-[#52796F] dark:border-[#6B9080] dark:bg-[#6B9080]/10 dark:text-[#A4C3B2]'
                            : 'border-[#E7E5E4] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] hover:border-[#6B9080] dark:hover:border-[#A4C3B2]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-2">
                    Garment Instructions
                  </label>
                  <div className="relative">
                    <MessageSquare size={16} className="absolute left-3.5 top-4.5 text-[#78716C] dark:text-[#A8A29E]" />
                    <textarea
                      value={form.instructions}
                      onChange={(e) => update('instructions', e.target.value)}
                      placeholder="Specific stains, care instructions, or delivery notes..."
                      id="booking-instructions"
                      rows={3}
                      className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-xl text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#52796F] dark:focus:border-[#6B9080] focus:ring-4 focus:ring-[#52796F]/10 dark:focus:ring-[#6B9080]/15 transition-all resize-none animate-float-none"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">Payment & Confirm</h2>
                <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-0.5">Please review your order details and choose payment.</p>
              </div>
              
              {/* Order summary table styled as a beautiful receipt */}
              <div className="border border-[#E7E5E4] dark:border-[#44403C] rounded-2xl overflow-hidden text-xs bg-white dark:bg-[#1A1614] shadow-sm relative">
                {/* Decorative receipt notch lines */}
                <div className="absolute top-0 inset-x-0 h-1 bg-[#52796F] dark:bg-[#6B9080]" />
                <div className="bg-[#FBF8F4] dark:bg-[#252019] px-5 py-4 font-extrabold text-sm border-b border-[#E7E5E4] dark:border-[#44403C] text-[#1C1917] dark:text-white flex items-center justify-between">
                  <span>🧾 Order Receipt</span>
                  <span className="text-[10px] text-[#52796F] dark:text-[#A4C3B2] uppercase tracking-wider font-bold">Booking Details</span>
                </div>
                <div className="divide-y divide-[#F5F5F4] dark:divide-[#44403C]/50 px-5 py-2">
                  {[
                    { label: 'Customer Name', value: form.name },
                    { label: 'Phone Number', value: form.phone },
                    { label: 'Selected Service', value: form.serviceType },
                    { label: 'Garment Category', value: form.clothCategory },
                    { label: 'Total Pieces', value: form.quantity + ' pcs' },
                    { label: 'Pickup Date & Slot', value: `${form.pickupDate} at ${form.pickupTime}` },
                  ].map((r) => (
                    <div key={r.label} className="flex justify-between py-3">
                      <span className="text-[#78716C] dark:text-[#A8A29E] font-bold uppercase tracking-wider text-[9px]">{r.label}</span>
                      <span className="font-extrabold text-[#1C1917] dark:text-white text-right">{r.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment selection */}
              <div>
                <label className="block text-[10px] font-extrabold text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider mb-3">
                  Select Payment Method *
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => update('paymentMethod', method.id)}
                      id={`payment-${method.id}`}
                      className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2.5 transition-all cursor-pointer hover:scale-[1.01] ${
                        form.paymentMethod === method.id
                          ? 'border-[#52796F] bg-[#52796F]/5 text-[#52796F] dark:border-[#6B9080] dark:bg-[#6B9080]/10 dark:text-[#A4C3B2]'
                          : 'border-[#E7E5E4] dark:border-[#44403C] hover:border-[#6B9080] dark:hover:border-[#A4C3B2] text-[#57534E] dark:text-[#A8A29E]'
                      }`}
                    >
                      <span className="text-2xl">{method.icon}</span>
                      <span className="text-[10px] font-black uppercase tracking-wider">{method.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buttons navigation */}
        <div className="flex gap-3 mt-10">
          {step > 1 && (
            <button
              onClick={prev}
              className="flex-1 py-3.5 border-2 border-[#E7E5E4] dark:border-[#44403C] rounded-xl font-bold text-xs uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E] hover:bg-[#FAFAF9] dark:hover:bg-[#252019] hover:border-slate-400 transition cursor-pointer"
            >
              Back
            </button>
          )}
          {step < 4 ? (
            <button
              onClick={next}
              className="flex-1 py-3.5 bg-gradient-to-r from-[#6B9080] to-[#52796F] text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-md shadow-[#52796F]/15 transition flex items-center justify-center gap-1.5 cursor-pointer hover:-translate-y-0.5 duration-200"
            >
              Continue <ChevronRight size={14} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              id="booking-submit"
              className="flex-1 py-3.5 bg-[#C9785C] hover:bg-[#B5654A] text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-md shadow-[#C9785C]/15 transition disabled:opacity-60 cursor-pointer hover:-translate-y-0.5 duration-200"
            >
              {loading ? 'Processing...' : 'Confirm Order'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
