import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import Loader from '../components/Common/Loader';
import { ArrowLeft, Star, ShoppingCart, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);

  if (loading) return <Loader />;
  if (error) return (
    <div className="p-8 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-center">
      <h2 className="text-lg font-bold">Error loading product</h2>
      <p>{error}</p>
      <button 
        onClick={() => navigate('/')}
        className="mt-4 px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
      >
        Back to Dashboard
      </button>
    </div>
  );

  if (!product) return null;

  return (
    <div className="max-w-6xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="group mb-8 flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
        <span className="font-semibold text-sm">Back to Dashboard</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl border border-slate-200 p-8 lg:p-12 shadow-sm">
        {/* Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative aspect-square rounded-2xl bg-slate-50 flex items-center justify-center p-12"
        >
          <img 
            src={product.image} 
            alt={product.title} 
            className="max-h-full max-w-full object-contain mix-blend-multiply"
          />
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full">
              {product.category}
            </span>
            <div className="flex items-center gap-1 px-3 py-1 bg-yellow-50 text-yellow-700 text-xs font-bold rounded-full">
              <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
              {product.rating?.rate} ({product.rating?.count} reviews)
            </div>
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">
            {product.title}
          </h1>

          <div className="text-4xl font-extrabold text-slate-900 mb-6">
            ${product.price}
          </div>

          <p className="text-slate-600 text-lg leading-relaxed mb-8 italic">
            "{product.description}"
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {[
              { icon: ShieldCheck, text: '2 Year Warranty' },
              { icon: Truck, text: 'Free Delivery' },
              { icon: RefreshCcw, text: '30 Day Returns' },
              { icon: ShoppingCart, text: 'In Stock' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-slate-700">
                <item.icon className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto space-y-4">
            <button className="w-full flex items-center justify-center gap-3 bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-[0.98]">
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            <button 
              onClick={() => navigate(`/product/edit/${product.id}`)}
              className="w-full flex items-center justify-center gap-3 border border-slate-200 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all"
            >
              Edit Product
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
