'use client';

import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { getFeaturedProductsData } from '@/lib/data';
import { Product } from '@/types';

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const featuredProducts = await getFeaturedProductsData();
        setProducts(featuredProducts);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent mb-2">
            FEATURED PRODUCTS
          </h2>
          <p className="text-gray-600">Handpicked trendy styles just for you</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gradient-to-br from-purple-100 to-orange-100 aspect-square rounded-xl mb-4"></div>
              <div className="h-4 bg-purple-100 rounded mb-2"></div>
              <div className="h-4 bg-purple-100 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent mb-2">
          FEATURED PRODUCTS
        </h2>
        <p className="text-gray-600">Handpicked trendy styles just for you</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="text-center mt-8">
        <button className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-orange-600 transition-all transform hover:scale-105 shadow-lg">
          VIEW ALL PRODUCTS
        </button>
      </div>
    </section>
  );
}
