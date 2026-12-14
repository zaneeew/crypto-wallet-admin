import React from 'react';
import { Wallet, LogOut, RefreshCw } from 'lucide-react';
import { useAuth } from '@/lib/core/context/AuthContext';

interface NavbarProps {
  onRefresh?: () => void;
}

export default function Navbar({ onRefresh }: NavbarProps) {
  const { user, logout } = useAuth();

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-600">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-base tracking-tight">CryptoWallet Admin</span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded bg-slate-800 text-indigo-300 font-medium">
              {user?.role || 'ADMIN'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              title="Refresh data"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
          <span className="text-sm text-slate-300 hidden sm:inline">
            Signed in as <strong className="text-white">{user?.username}</strong>
          </span>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-xs font-medium text-white transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}