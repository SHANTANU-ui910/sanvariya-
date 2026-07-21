'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock, Send, Check, ArrowUpRight } from 'lucide-react';
import toast from 'react-hot-toast';
import PageHeader from '@/components/ui/PageHeader';

const contactInfo = [
  { icon: Phone, title: 'Phone', value: '+91 6262505014', href: 'tel:+916262505014' },
  { icon: MessageCircle, title: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/916262505014' },
  { icon: Mail, title: 'Email', value: 'sanvariya@gmail.com', href: 'mailto:sanvariya@gmail.com' },
  { icon: MapPin, title: 'Address', value: 'Amirat Palace Shop 13, Indore', href: 'https://maps.google.com/?q=Amirat+Palace+Indore' },
];

const hours = [
  { day: 'Monday – Sunday', time: '8:00 AM – 8:00 PM' },
];

export default function ContactContent() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      toast.error('Please fill all required fields');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
    toast.success("Message sent! We'll respond within 24 hours.");
  };

  return (
    <div className="page-shell pb-24">
      <PageHeader
        label="Get in Touch"
        title={<>Contact <span className="text-[#52796F] dark:text-[#A4C3B2]">Sanvariya</span></>}
        subtitle="Have a question or need help? Reach out — we respond fast on phone and WhatsApp."
      />

      <div className="container-main pb-12">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-10">
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={info.title}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="card p-5 block group hover:border-[#A4C3B2] transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#52796F] flex items-center justify-center text-white mb-3">
                      <Icon size={20} />
                    </div>
                    <p className="text-[10px] font-bold text-[#78716C] uppercase tracking-wider mb-1">{info.title}</p>
                    <p className="font-semibold text-sm text-[#1C1917] dark:text-white flex items-center gap-1">
                      {info.value}
                      <ArrowUpRight size={11} className="text-[#A4C3B2] group-hover:text-[#52796F] transition-colors" />
                    </p>
                  </motion.a>
                );
              })}
            </div>

            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-[#52796F]" />
                <h3 className="font-bold text-[#1C1917] dark:text-white text-sm">Business Hours</h3>
              </div>
              {hours.map((h) => (
                <div key={h.day} className="flex justify-between text-sm mb-2">
                  <span className="text-[#78716C] dark:text-[#A8A29E]">{h.day}</span>
                  <span className="font-semibold text-[#1C1917] dark:text-white">{h.time}</span>
                </div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card overflow-hidden">
              <div className="bg-gradient-to-r from-[#52796F] to-[#2D4A3E] px-5 py-3.5 flex items-center gap-2 text-white text-xs font-bold uppercase tracking-wider">
                <MapPin size={13} /> Our Location
              </div>
              <div className="h-44 flex items-center justify-center bg-[#FBF8F4] dark:bg-[#252019]">
                <a
                  href="https://maps.google.com/?q=Amirat+Palace+Indore+Madhya+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 text-[#52796F] hover:text-[#2D4A3E] transition group"
                >
                  <div className="w-12 h-12 bg-[#E8F0EC] dark:bg-[#52796F]/20 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                    <MapPin size={20} />
                  </div>
                  <span className="text-xs font-bold">Open in Google Maps</span>
                  <span className="text-[10px] text-[#78716C]">Amirat Palace, Indore MP 452010</span>
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card p-6 sm:p-8 h-fit">
            <h2 className="text-xl font-bold text-[#1C1917] dark:text-white mb-6">Send us a message</h2>
            {sent ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#E8F0EC] dark:bg-[#52796F]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={28} className="text-[#52796F]" />
                </div>
                <h3 className="text-lg font-bold text-[#52796F] mb-2">Message sent!</h3>
                <p className="text-[#78716C] text-sm">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { label: 'Full Name', field: 'name', type: 'text', placeholder: 'Your name', required: true },
                  { label: 'Phone Number', field: 'phone', type: 'tel', placeholder: '10-digit mobile', required: true },
                  { label: 'Email', field: 'email', type: 'email', placeholder: 'you@email.com (optional)', required: false },
                ].map((f) => (
                  <div key={f.field}>
                    <label className="block text-xs font-bold text-[#78716C] uppercase tracking-wider mb-2">
                      {f.label} {f.required && '*'}
                    </label>
                    <input
                      type={f.type}
                      value={form[f.field as keyof typeof form]}
                      onChange={(e) => setForm((p) => ({ ...p, [f.field]: e.target.value }))}
                      placeholder={f.placeholder}
                      className="input-modern"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-bold text-[#78716C] uppercase tracking-wider mb-2">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="How can we help you?"
                    rows={4}
                    className="input-modern resize-none"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center cursor-pointer">
                  {loading ? 'Sending...' : <><Send size={14} /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
