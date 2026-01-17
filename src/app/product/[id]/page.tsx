'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getProductById } from '@/lib/fullDatabase';
import { Product } from '@/types';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    const loadProduct = () => {
      try {
        const productId = parseInt(params.id as string);
        const foundProduct = getProductById(productId);
        
        if (foundProduct) {
          setProduct(foundProduct);
          setSelectedImage(foundProduct.productImgTagSrc);
          if (foundProduct.size && foundProduct.size.length > 0) {
            setSelectedSize(foundProduct.size[0]);
          }
        } else {
          router.push('/');
        }
      } catch (error) {
        console.error('Error loading product:', error);
        router.push('/');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      loadProduct();
    }
  }, [params.id, router]);

  const handleAddToCart = () => {
    if (!product || !selectedSize) return;
    
    // Add to cart logic here
    const cartItem = {
      id: product.id,
      name: product.clr_shade_4,
      price: product.discountedPriceText || product.discount_price_box,
      size: selectedSize,
      quantity: quantity,
      image: product.productImgTagSrc
    };
    
    // Store in localStorage for demo
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    existingCart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(existingCart));
    
    alert('Product added to cart!');
  };

  const handleAddToWishlist = () => {
    if (!product) return;
    
    // Add to wishlist logic here
    const wishlistItem = {
      id: product.id,
      name: product.clr_shade_4,
      price: product.discountedPriceText || product.discount_price_box,
      image: product.productImgTagSrc
    };
    
    // Store in localStorage for demo
    const existingWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (!existingWishlist.find((item: any) => item.id === product.id)) {
      existingWishlist.push(wishlistItem);
      localStorage.setItem('wishlist', JSON.stringify(existingWishlist));
      alert('Product added to wishlist!');
    } else {
      alert('Product already in wishlist!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-gradient-to-br from-purple-100 to-orange-100 aspect-square rounded-xl"></div>
              <div className="space-y-4">
                <div className="h-8 bg-purple-200 rounded w-3/4"></div>
                <div className="h-6 bg-purple-200 rounded w-1/2"></div>
                <div className="h-4 bg-purple-200 rounded w-full"></div>
                <div className="h-4 bg-purple-200 rounded w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <button
              onClick={() => router.push('/')}
              className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-6 py-2 rounded-lg"
            >
              Back to Home
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const discount = product.off || Math.round(((product.actualPriceText - (product.discountedPriceText || product.discount_price_box || 0)) / product.actualPriceText) * 100);
  const displayPrice = product.discountedPriceText || product.discount_price_box || 0;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-purple-50 to-orange-50">
              <img
                src={selectedImage}
                alt={product.clr_shade_4}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Thumbnail Images */}
            <div className="flex space-x-2 overflow-x-auto">
              {[product.productImgTagSrc, ...(product.multi_image || [])].slice(0, 5).map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === image ? 'border-purple-500' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.clr_shade_4} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Badge */}
            {product.plp && (
              <div className="inline-block">
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-purple-600 to-orange-500 text-white">
                  {product.plp}
                </span>
              </div>
            )}

            {/* Product Name */}
            <h1 className="text-3xl font-bold text-gray-900">{product.clr_shade_4}</h1>

            {/* Brand */}
            <p className="text-lg text-purple-600 font-semibold">{product.brand_namez || 'VIBEWEAR'}</p>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
                        i < parseFloat(product.rating!)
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
                <span className="text-gray-600">{product.rating} Rating</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
                ₹{displayPrice}
              </span>
              <span className="text-xl text-gray-400 line-through">₹{product.actualPriceText}</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-semibold">
                {discount}% OFF
              </span>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Select Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.size?.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border-2 font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-300 hover:border-purple-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Quantity</h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:border-purple-500 transition-colors"
                >
                  -
                </button>
                <span className="w-16 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:border-purple-500 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className="w-full bg-gradient-to-r from-purple-600 to-orange-500 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add to Cart
              </button>
              <button
                onClick={handleAddToWishlist}
                className="w-full border-2 border-purple-500 text-purple-600 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
              >
                Add to Wishlist
              </button>
            </div>

            {/* Product Info */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-3">Product Details</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Premium quality fabric</li>
                <li>• Comfortable fit</li>
                <li>• Machine washable</li>
                <li>• Imported</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
