import React from 'react';
import { Search, Bell, User, Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function Navbar({ onMenuClick, searchQuery, setSearchQuery }) {
  const location = useLocation();
  const isDashboard = location.pathname === '/';

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-slate-800 hidden sm:block">
          {location.pathname === '/' ? 'Smart Dashboard' : 
           location.pathname === '/new' ? 'New Product' : 
           location.pathname.includes('/edit') ? 'Edit Product' : 'Product Details'}
        </h1>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 lg:justify-end">
        {isDashboard && (
          <div className="w-full max-w-lg lg:max-w-xs">
            <label htmlFor="search" className="sr-only">Search</label>
            <div className="relative group text-slate-400 focus-within:text-blue-600">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-5 w-5" />
              </div>
              <input
                id="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm leading-5 text-slate-900 placeholder-slate-400 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 group-hover:bg-slate-100"
                placeholder="Search products..."
                type="search"
                name="search"
              />
            </div>
          </div>
        )}
      </div>

      <div className="ml-4 flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-full transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white"></span>
        </button>
        <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>
        <button className="flex items-center gap-2 p-1 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
            <User className="h-5 w-5 text-slate-500" />
          </div>
          <span className="hidden text-sm font-medium sm:block">John Doe</span>
        </button>
      </div>
    </header>
  );
}
