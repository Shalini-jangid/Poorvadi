import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import * as api from '../api/products';
import Loader from '../components/Common/Loader';
import { ArrowLeft, Save, Trash2, AlertCircle } from 'lucide-react';

const productSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(1, 'Please select a category'),
  image: z.string().url('Please enter a valid image URL'),
});

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const { product, loading: productLoading } = useProduct(isEdit ? id : null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productSchema),
  });

  useEffect(() => {
    if (product) {
      reset({
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
      });
    }
  }, [product, reset]);

  const onSubmit = async (data) => {
    try {
      if (isEdit) {
        await api.updateProduct(id, data);
        alert('Product updated successfully!');
      } else {
        await api.addProduct(data);
        alert('Product added successfully!');
      }
      navigate('/');
    } catch (err) {
      alert('Operation failed: ' + err.message);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.deleteProduct(id);
        alert('Product deleted successfully!');
        navigate('/');
      } catch (err) {
        alert('Deletion failed: ' + err.message);
      }
    }
  };

  if (isEdit && productLoading) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-semibold text-sm">Cancel and Return</span>
      </button>

      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {isEdit ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p className="text-slate-500 mt-1">Fill in the details below to save the product</p>
          </div>
          {isEdit && (
            <button
              onClick={handleDelete}
              className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
            >
              <Trash2 className="w-6 h-6" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Product Title</label>
            <input
              {...register('title')}
              className={`w-full px-4 py-3 rounded-xl border ${errors.title ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none`}
              placeholder="e.g. Premium Cotton T-Shirt"
            />
            {errors.title && (
              <p className="mt-2 text-xs font-medium text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.title.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Price */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Price ($)</label>
              <input
                type="number"
                step="0.01"
                {...register('price', { valueAsNumber: true })}
                className={`w-full px-4 py-3 rounded-xl border ${errors.price ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none`}
                placeholder="49.99"
              />
              {errors.price && (
                <p className="mt-2 text-xs font-medium text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.price.message}
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
              <select
                {...register('category')}
                className={`w-full px-4 py-3 rounded-xl border ${errors.category ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none appearance-none bg-white`}
              >
                <option value="">Select category</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewelery</option>
                <option value="men's clothing">Men's Clothing</option>
                <option value="women's clothing">Women's Clothing</option>
              </select>
              {errors.category && (
                <p className="mt-2 text-xs font-medium text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.category.message}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
            <textarea
              {...register('description')}
              rows={4}
              className={`w-full px-4 py-3 rounded-xl border ${errors.description ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none resize-none`}
              placeholder="Tell us more about the product..."
            ></textarea>
            {errors.description && (
              <p className="mt-2 text-xs font-medium text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.description.message}
              </p>
            )}
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Image URL</label>
            <input
              {...register('image')}
              className={`w-full px-4 py-3 rounded-xl border ${errors.image ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none`}
              placeholder="https://images.unsplash.com/..."
            />
            {errors.image && (
              <p className="mt-2 text-xs font-medium text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.image.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-100 mt-4"
          >
            {isSubmitting ? (
              <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <Save className="w-5 h-5" />
                {isEdit ? 'Update Product' : 'Create Product'}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
