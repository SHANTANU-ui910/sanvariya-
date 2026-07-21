'use client';

import { useState } from 'react';
import { LayoutDashboard, ShoppingCart, Users, Settings, LogOut, Moon, Sun } from 'lucide-react';
import Link from 'next/link';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingCart size={18} /> },
    { id: 'customers', label: 'Customers', icon: <Users size={18} /> },
  ];

  return (
    <aside className="w-64 bg-[#252019] text-white min-h-screen flex flex-col justify-between border-r border-[#44403C]">
      {/* Sidebar Header */}
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6B9080] to-[#52796F] flex items-center justify-center font-black text-white text-lg shadow-md shadow-[#52796F]/10">
            S
          </div>
          <div>
            <div className="font-extrabold text-sm uppercase tracking-tight">Sanvariya</div>
            <div className="text-[9px] text-[#A4C3B2] font-extrabold tracking-wider uppercase mt-0.5">
              Control Panel
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1.5 py-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeTab === item.id
                ? 'bg-[#52796F] text-white shadow-lg shadow-[#52796F]/15'
                : 'text-[#A8A29E] hover:bg-[#1A1614] hover:text-white'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-[#44403C]">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
}
