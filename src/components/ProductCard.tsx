'use client';

import { Product } from '@/types';
import { getDiscountPercentage, getDisplayPrice, getOriginalPrice } from '@/lib/fullDatabase';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = getDiscountPercentage(product);
  const displayPrice = getDisplayPrice(product);
  const originalPrice = getOriginalPrice(product);
  const productName = product.clr_shade_4;
  const productImage = product.productImgTagSrc;
  const rating = product.rating ? parseFloat(product.rating) : undefined;

  return (
    <Link href={`/product/${product.id}`} className="block">
      <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-purple-100 hover:border-purple-300 cursor-pointer">
        <div className="relative">
          {/* Product Image */}
          <div className="aspect-square overflow-hidden bg-gradient-to-br from-purple-50 to-orange-50">
            <img
              src={productImage}
              alt={productName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          
          {/* Badge */}
          {product.plp && (
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-purple-600 to-orange-500 text-white shadow-lg">
                {product.plp}
              </span>
            </div>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 right-3">
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg">
                {discount}% OFF
              </span>
            </div>
          )}

          {/* Quick Actions */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-4">
            <div className="flex space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // Add to wishlist logic
                  const wishlistItem = {
                    id: product.id,
                    name: productName,
                    price: displayPrice,
                    image: productImage
                  };
                  const existingWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
                  if (!existingWishlist.find((item: any) => item.id === product.id)) {
                    existingWishlist.push(wishlistItem);
                    localStorage.setItem('wishlist', JSON.stringify(existingWishlist));
                    alert('Added to wishlist!');
                  } else {
                    alert('Already in wishlist!');
                  }
                }}
                className="bg-white text-purple-600 p-3 rounded-full shadow-lg hover:bg-purple-50 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // Quick view logic
                  alert('Quick view feature coming soon!');
                }}
                className="bg-white text-purple-600 p-3 rounded-full shadow-lg hover:bg-purple-50 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="mb-3">
            <p className="text-xs text-purple-600 font-bold uppercase tracking-wide mb-1">{product.brand_namez || 'VIBEWEAR'}</p>
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-purple-700 transition-colors">
              {productName}
            </h3>
          </div>

          {/* Rating */}
          {rating && (
            <div className="flex items-center mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(rating)
                        ? 'text-orange-400'
                        : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs text-gray-500 ml-1">
                {rating} ({Math.floor(Math.random() * 5000) + 100})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
              ₹{displayPrice}
            </span>
            {originalPrice > displayPrice && (
              <span className="text-sm text-gray-400 line-through">₹{originalPrice}</span>
            )}
            {discount > 0 && (
              <span className="text-sm text-green-600 font-semibold">({discount}% OFF)</span>
            )}
          </div>

          {/* Sizes */}
          {product.size && product.size.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {product.size.slice(0, 4).map((size) => (
                <span key={size} className="text-xs border border-purple-200 text-purple-700 px-2 py-1 rounded hover:bg-purple-50 transition-colors">
                  {size}
                </span>
              ))}
              {product.size.length > 4 && (
                <span className="text-xs text-gray-500">+{product.size.length - 4} more</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
