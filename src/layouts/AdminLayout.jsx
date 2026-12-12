import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, ShoppingBag, LogOut, Menu, X, ArrowLeft, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Manage Products', path: '/admin/products', icon: ShoppingBag },
    { name: 'Customer Orders', path: '/admin/orders', icon: ShoppingCart }
  ];

  // Close sidebar on path change (mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  const activePageName = menuItems.find(item => item.path === location.pathname)?.name || 'Admin Panel';

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white border-r border-slate-800 flex-shrink-0">
        <div className="h-20 flex items-center px-6 border-b border-slate-800 bg-slate-950">
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-widest text-brand-gold uppercase">Meenakshi</span>
            <span className="text-[9px] tracking-[0.25em] font-medium text-slate-400 uppercase -mt-1 pl-0.5">Admin Portal</span>
          </div>
        </div>

        <nav className="flex-grow p-4 space-y-1.5">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-gold text-slate-950 shadow-md shadow-brand-gold/15'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950/50">
          <div className="flex items-center space-x-3 mb-4 px-2">
            <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold uppercase text-sm">
              AM
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-slate-400">Store Manager</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-2 border border-slate-700 hover:border-red-400 text-slate-400 hover:text-red-400 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Storefront</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay & Drawer */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-slate-900/60 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}
      <div
        className={`fixed top-0 bottom-0 left-0 w-64 bg-slate-900 text-white z-50 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-950">
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-widest text-brand-gold uppercase">Meenakshi</span>
            <span className="text-[9px] tracking-[0.25em] font-medium text-slate-400 uppercase -mt-1 pl-0.5">Admin Portal</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-grow p-4 space-y-1.5">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-gold text-slate-950'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-2 border border-slate-700 text-slate-400 hover:text-red-400 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Storefront</span>
          </button>
        </div>
      </div>

      {/* Main Panel */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg md:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-serif text-lg sm:text-xl font-bold tracking-wide text-slate-800 uppercase">
              {activePageName}
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="text-xs font-semibold text-brand-burgundy hover:text-brand-burgundy/80 flex items-center space-x-1 py-1.5 px-3 rounded-md bg-brand-gold/10 hover:bg-brand-gold/20 border border-brand-gold/20 transition-all font-sans uppercase tracking-wider"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Back to Shop</span>
            </Link>
            <div className="h-10 w-[1px] bg-slate-200" />
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <span className="font-semibold text-slate-800 hidden sm:inline">{user.name}</span>
              <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700 uppercase border border-slate-300">
                AM
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-[100vw] sm:max-w-none">
          {children}
        </main>
      </div>
    </div>
  );
}
