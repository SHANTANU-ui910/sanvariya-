'use client';

import { useState } from 'react';
import Sidebar from '@/components/admin/Sidebar';
import AdminDashboard from '@/components/admin/Dashboard';
import toast from 'react-hot-toast';
import { LogIn } from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      setIsAuthenticated(true);
      toast.success('Logged in successfully to admin panel!');
    } else {
      toast.error('Invalid admin credentials!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    toast.success('Logged out successfully!');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#1A1614] flex items-center justify-center px-4 font-sans">
        <div className="max-w-md w-full bg-[#252019] border border-[#44403C] rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#6B9080] to-[#52796F] rounded-2xl flex items-center justify-center mx-auto mb-4 font-black text-white text-xl shadow-xl shadow-[#52796F]/10">
              S
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Sanvariya Control Center</h1>
            <p className="text-[#A8A29E] text-xs font-semibold mt-1">Please enter your credentials to login</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] font-extrabold text-[#A8A29E] uppercase tracking-wider mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="w-full px-4 py-3.5 bg-[#1A1614] border border-[#44403C] rounded-xl text-sm text-white focus:outline-none focus:border-[#6B9080] focus:ring-4 focus:ring-[#6B9080]/10 transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-extrabold text-[#A8A29E] uppercase tracking-wider mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3.5 bg-[#1A1614] border border-[#44403C] rounded-xl text-sm text-white focus:outline-none focus:border-[#6B9080] focus:ring-4 focus:ring-[#6B9080]/10 transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#6B9080] to-[#52796F] hover:from-[#52796F] hover:to-[#2D4A3E] text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#52796F]/15 transition cursor-pointer"
            >
              <LogIn size={15} /> Login to Dashboard
            </button>
          </form>
          <div className="text-center text-[#78716C] text-xs font-bold uppercase tracking-wider mt-6">
            Demo Login: admin / admin123
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF8F4] dark:bg-[#1A1614] flex">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />

      {/* Main Admin Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {activeTab === 'dashboard' && <AdminDashboard />}
        {activeTab === 'orders' && (
          <div className="bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-extrabold text-[#1C1917] dark:text-white tracking-tight mb-1">All Orders</h2>
            <p className="text-[#78716C] dark:text-[#A8A29E] text-xs font-medium mb-6">Manage laundry order fulfillment and pricing sheets.</p>
            <AdminDashboard />
          </div>
        )}
        {activeTab === 'customers' && (
          <div className="bg-white dark:bg-[#252019] border border-[#E7E5E4] dark:border-[#44403C] rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-extrabold text-[#1C1917] dark:text-white tracking-tight mb-1">Customer List</h2>
            <p className="text-[#78716C] dark:text-[#A8A29E] text-xs font-medium mb-6">View user registrations and booking stats.</p>
            <div className="space-y-4">
              {['Rahul Verma', 'Priya Sharma', 'Anita Patel', 'Deepak Rawat'].map((customer, idx) => (
                <div key={customer} className="flex justify-between items-center p-4 border border-[#E7E5E4] dark:border-[#44403C] rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E8F0EC] dark:bg-[#52796F]/20 text-[#52796F] dark:text-[#A4C3B2] flex items-center justify-center font-bold text-sm shadow-sm">
                      {customer[0]}
                    </div>
                    <div>
                      <div className="font-bold text-[#1C1917] dark:text-white">{customer}</div>
                      <div className="text-[10px] text-[#78716C] dark:text-[#A8A29E] font-bold uppercase tracking-wider mt-0.5">Customer ID: CUST00{idx + 1}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1.5 rounded-full border border-emerald-500/10">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
