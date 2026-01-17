'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getDiscountPercentage, getDisplayPrice, getOriginalPrice } from '@/lib/fullDatabase';
import { Product } from '@/types';

interface WishlistItem {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWishlist = () => {
      try {
        const existingWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        setWishlistItems(existingWishlist);
      } catch (error) {
        console.error('Error loading wishlist:', error);
      } finally {
        setLoading(false);
      }
    };

    loadWishlist();
  }, []);

  const removeFromWishlist = (id: number) => {
    const updatedWishlist = wishlistItems.filter(item => item.id !== id);
    setWishlistItems(updatedWishlist);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
  };

  const moveToCart = (item: WishlistItem) => {
    // Add to cart logic here
    const cartItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      size: 'M', // Default size
      quantity: 1,
      image: item.image
    };
    
    // Store in localStorage for demo
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    existingCart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(existingCart));
    
    // Remove from wishlist
    removeFromWishlist(item.id);
    
    alert('Product moved to cart!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-purple-200 rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, index) => (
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
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Wishlist</h1>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="mb-8">
              <svg className="w-24 h-24 mx-auto text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your wishlist is empty</h2>
            <p className="text-gray-600 mb-8">Start adding items you love to your wishlist!</p>
            <a
              href="/"
              className="inline-block bg-gradient-to-r from-purple-600 to-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-orange-600 transition-all"
            >
              Start Shopping
            </a>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {wishlistItems.map((item) => (
                <div key={item.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-purple-100 hover:border-purple-300">
                  <div className="relative">
                    {/* Product Image */}
                    <div className="aspect-square overflow-hidden bg-gradient-to-br from-purple-50 to-orange-50">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-3 right-3 bg-white/90 hover:bg-white text-red-500 p-2 rounded-full shadow-lg transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-2 group-hover:text-purple-700 transition-colors">
                      {item.name}
                    </h3>

                    {/* Price */}
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
                        ₹{item.price}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2">
                      <button
                        onClick={() => moveToCart(item)}
                        className="w-full bg-gradient-to-r from-purple-600 to-orange-500 text-white py-2 rounded-lg text-sm font-semibold hover:from-purple-700 hover:to-orange-600 transition-all"
                      >
                        Move to Cart
                      </button>
                      <a
                        href={`/product/${item.id}`}
                        className="block w-full border border-purple-500 text-purple-600 py-2 rounded-lg text-sm font-semibold hover:bg-purple-50 transition-colors text-center"
                      >
                        View Details
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Wishlist Button */}
            <div className="mt-8 text-center">
              <button
                onClick={() => {
                  setWishlistItems([]);
                  localStorage.setItem('wishlist', JSON.stringify([]));
                }}
                className="text-red-500 hover:text-red-700 font-medium transition-colors"
              >
                Clear Wishlist
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
