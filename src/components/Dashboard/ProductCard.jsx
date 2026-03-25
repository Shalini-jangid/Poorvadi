import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProductCard({ product }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:shadow-xl hover:shadow-blue-500/10"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-50">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2">
          <div className="flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-slate-700 backdrop-blur shadow-sm">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            {product.rating?.rate || 0}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
            {product.category}
          </span>
          <span className="text-sm font-bold text-slate-900">
            ${product.price}
          </span>
        </div>
        
        <h3 className="mt-2 text-sm font-semibold text-slate-800 line-clamp-2">
          {product.title}
        </h3>
        
        <p className="mt-2 text-xs text-slate-500 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-auto pt-4">
          <Link
            to={`/product/${product.id}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-blue-600 hover:ring-4 hover:ring-blue-100 active:scale-95"
          >
            View Details
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
