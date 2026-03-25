import React, { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/Dashboard/ProductGrid';
import Loader from '../components/Common/Loader';
import { Search as SearchIcon } from 'lucide-react';
import { clsx } from 'clsx';

export default function Dashboard({ searchQuery, setSearchQuery }) {
  const { products, categories, loading, error } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  if (loading) return <Loader />;
  if (error) return (
    <div className="p-8 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-center">
      <h2 className="text-lg font-bold">Error loading products</h2>
      <p>{error}</p>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Featured Products</h2>
          <p className="text-slate-500 mt-1">Explore our latest collection and best deals</p>
        </div>
        
        <div className="flex items-center gap-3 lg:hidden">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all w-full md:w-64"
            />
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setSelectedCategory('all')}
          className={clsx(
            "px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap",
            selectedCategory === 'all' 
              ? "bg-slate-900 text-white shadow-lg shadow-slate-200" 
              : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
          )}
        >
          All Items
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={clsx(
              "px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap capitalize",
              selectedCategory === cat 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Section */}
      <ProductGrid products={filteredProducts} />
    </div>
  );
}
