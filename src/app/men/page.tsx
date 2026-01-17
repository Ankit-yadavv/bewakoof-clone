'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { getMensProducts, getUniqueBrands, getUniquePLPTags } from '@/lib/fullDatabase';
import { Product } from '@/types';

export default function MensPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedPLP, setSelectedPLP] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const brands = getUniqueBrands();
  const plpTags = getUniquePLPTags();

  useEffect(() => {
    const loadProducts = () => {
      try {
        const mensProducts = getMensProducts();
        setProducts(mensProducts);
        setFilteredProducts(mensProducts);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Filter by brand
    if (selectedBrand) {
      filtered = filtered.filter(product => product.brand_namez === selectedBrand);
    }

    // Filter by PLP tag
    if (selectedPLP) {
      filtered = filtered.filter(product => product.plp === selectedPLP);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.clr_shade_4.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand_namez?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.plp?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => (a.discountedPriceText || a.discount_price_box || 0) - (b.discountedPriceText || b.discount_price_box || 0));
        break;
      case 'price-high':
        filtered.sort((a, b) => (b.discountedPriceText || b.discount_price_box || 0) - (a.discountedPriceText || a.discount_price_box || 0));
        break;
      case 'discount':
        filtered.sort((a, b) => (b.off || 0) - (a.off || 0));
        break;
      case 'rating':
        filtered.sort((a, b) => (parseFloat(b.rating || '0') || 0) - (parseFloat(a.rating || '0') || 0));
        break;
      default:
        // Featured - keep original order
        break;
    }

    setFilteredProducts(filtered);
  }, [products, selectedBrand, selectedPLP, sortBy, searchQuery]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-purple-200 rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(12)].map((_, index) => (
                <div key={index}>
                  <div className="bg-gradient-to-br from-purple-100 to-orange-100 aspect-square rounded-xl mb-4"></div>
                  <div className="h-4 bg-purple-100 rounded mb-2"></div>
                  <div className="h-4 bg-purple-100 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-orange-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Men's Collection</h1>
          <p className="text-xl text-purple-100">Discover trendy styles for the modern man</p>
        </div>
      </div>

      {/* Filters and Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 space-y-6">
            {/* Search */}
            <div className="bg-gradient-to-br from-purple-50 to-orange-50 p-6 rounded-xl border border-purple-100 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Search</h3>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Brand Filter */}
            <div className="bg-gradient-to-br from-purple-50 to-orange-50 p-6 rounded-xl border border-purple-100 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Brand</h3>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option value="">All Brands</option>
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            {/* PLP Filter */}
            <div className="bg-gradient-to-br from-purple-50 to-orange-50 p-6 rounded-xl border border-purple-100 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Category</h3>
              <select
                value={selectedPLP}
                onChange={(e) => setSelectedPLP(e.target.value)}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option value="">All Categories</option>
                {plpTags.map(plp => (
                  <option key={plp} value={plp}>{plp}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="bg-gradient-to-br from-purple-50 to-orange-50 p-6 rounded-xl border border-purple-100 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Best Discount</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredProducts.length} Products Found
              </h2>
              <button
                onClick={() => {
                  setSelectedBrand('');
                  setSelectedPLP('');
                  setSortBy('featured');
                  setSearchQuery('');
                }}
                className="text-purple-600 hover:text-purple-700 font-medium"
              >
                Clear Filters
              </button>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
