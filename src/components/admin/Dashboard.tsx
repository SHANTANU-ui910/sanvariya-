'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  CreditCard,
  Plus,
  RefreshCw,
  Edit2,
  CheckCircle,
  Truck,
  Wind,
  Shirt,
  Search,
  Filter,
} from 'lucide-react';
import toast from 'react-hot-toast';

// Initial Mock Orders
const initialOrders = [
  { id: 'SVR001', name: 'Rahul Verma', phone: '9988776655', address: 'Vijay Nagar, Indore', service: 'Steam Press', qty: 5, date: '2026-07-17', amount: 75, status: 'ironing', payment: 'UPI' },
  { id: 'SVR002', name: 'Priya Sharma', phone: '8877665544', address: 'Palasia, Indore', service: 'Dry Cleaning', qty: 3, date: '2026-07-17', amount: 240, status: 'out_for_delivery', payment: 'Online' },
  { id: 'SVR003', name: 'Anita Patel', phone: '7766554433', address: 'Scheme 54, Indore', service: 'Normal Press', qty: 10, date: '2026-07-16', amount: 70, status: 'delivered', payment: 'Cash' },
  { id: 'SVR004', name: 'Deepak Rawat', phone: '6655443322', address: 'Nipania, Indore', service: 'Premium Dry Cleaning', qty: 2, date: '2026-07-16', amount: 800, status: 'pickup_scheduled', payment: 'Cash' },
];

const statusSteps = [
  { key: 'pickup_scheduled', label: 'Pickup Scheduled' },
  { key: 'picked_up', label: 'Picked Up' },
  { key: 'washing', label: 'Washing' },
  { key: 'ironing', label: 'Ironing' },
  { key: 'out_for_delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
];

export default function AdminDashboard() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingOrder, setEditingOrder] = useState<string | null>(null);

  const stats = [
    { label: 'Total Revenue', value: '₹' + orders.reduce((sum, o) => sum + o.amount, 0), icon: <TrendingUp size={20} />, change: '+12% this week', color: 'from-blue-500 to-indigo-600' },
    { label: 'Active Orders', value: orders.filter((o) => o.status !== 'delivered').length, icon: <ShoppingBag size={20} />, change: '2 out for delivery', color: 'from-amber-500 to-orange-600' },
    { label: 'Total Customers', value: '4', icon: <Users size={20} />, change: '+1 joined today', color: 'from-purple-500 to-pink-500' },
    { label: 'Payments Paid', value: orders.filter((o) => o.status === 'delivered' || o.payment === 'Online').length, icon: <CreditCard size={20} />, change: '1 pending cash', color: 'from-green-500 to-emerald-600' },
  ];

  const updateStatus = (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    setEditingOrder(null);
    toast.success(`Order ${orderId} status updated to ${newStatus.replace('_', ' ')}!`);
  };

  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      o.name.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search);
    const matchStatus = filterStatus === 'all' || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white">Admin Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Welcome back, admin. Here is the operational overview for today.
          </p>
        </div>
        <button
          onClick={() => {
            const id = 'SVR' + Date.now().toString().slice(-3);
            const newOrder = {
              id,
              name: 'New Walk-in Customer',
              phone: '9999988888',
              address: 'Indore',
              service: 'Steam Press',
              qty: 4,
              date: new Date().toISOString().split('T')[0],
              amount: 60,
              status: 'pickup_scheduled',
              payment: 'Cash',
            };
            setOrders([newOrder, ...orders]);
            toast.success(`Mock Order ${id} created!`);
          }}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-teal-700 to-teal-800 text-white rounded-xl font-semibold text-sm hover:shadow-lg transition cursor-pointer"
        >
          <Plus size={16} /> Create Order
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="premium-card p-5 cursor-default relative overflow-hidden"
          >
            <div className={`w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-white mb-3`}>
              {stat.icon}
            </div>
            <div className="text-2xl font-black text-slate-800 dark:text-white">{stat.value}</div>
            <div className="text-sm font-semibold text-slate-700 dark:text-white/80 mt-1">{stat.label}</div>
            <div className="text-xs text-slate-400 mt-0.5">{stat.change}</div>
          </motion.div>
        ))}
      </div>

      {/* Filters and Management */}
      <div className="premium-card p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">Order Management</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search orders, phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-56"
              />
            </div>
            {/* Status Filter */}
            <div className="relative">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer appearance-none pr-8"
              >
                <option value="all">All Status</option>
                {statusSteps.map((step) => (
                  <option key={step.key} value={step.key}>{step.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Order Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase border-b border-slate-100 dark:border-slate-700">
                <th className="px-4 py-3 text-left">Order ID</th>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Service</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-700">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-400 text-xs">
                    No orders match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 font-bold text-slate-700 dark:text-white">
                      {order.id}
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-semibold text-slate-700 dark:text-white">{order.name}</div>
                        <div className="text-xs text-slate-400">{order.phone} · {order.address}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 px-2 py-1 rounded-md font-medium">
                        {order.service} ({order.qty} pcs)
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                      {order.date}
                    </td>
                    <td className="px-4 py-3 font-bold text-slate-700 dark:text-white">
                      ₹{order.amount}
                      <span className="text-[10px] text-slate-400 font-normal block">Paid via {order.payment}</span>
                    </td>
                    <td className="px-4 py-3">
                      {editingOrder === order.id ? (
                        <select
                          value={order.status}
                          onChange={(e) => updateStatus(order.id, e.target.value)}
                          className="px-2 py-1 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-xs"
                          autoFocus
                          onBlur={() => setEditingOrder(null)}
                        >
                          {statusSteps.map((step) => (
                            <option key={step.key} value={step.key}>{step.label}</option>
                          ))}
                        </select>
                      ) : (
                        <button
                          onClick={() => setEditingOrder(order.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-white shadow-sm hover:opacity-90 transition cursor-pointer"
                          style={{
                            backgroundColor:
                              order.status === 'delivered'
                                  ? '#22c55e'
                                  : order.status === 'out_for_delivery'
                                  ? '#F59E0B'
                                  : '#2563EB',
                          }}
                        >
                          {statusSteps.find((s) => s.key === order.status)?.label || order.status}
                          <Edit2 size={10} className="opacity-80" />
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => {
                          toast.success(`Bill generated for ${order.id}!`);
                        }}
                        className="text-xs bg-slate-100 dark:bg-slate-700 hover:bg-blue-500 hover:text-white text-slate-600 dark:text-slate-200 px-3 py-1.5 rounded-lg transition font-medium"
                      >
                        Bill
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
