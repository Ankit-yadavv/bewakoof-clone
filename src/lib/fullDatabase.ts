import { Product, DatabaseData } from '@/types';

// Import the actual database data
import dbData from '../../db.json';

export const databaseData: DatabaseData = dbData as DatabaseData;

// Get all products (men + women)
export const getAllProducts = (): Product[] => {
  return [...databaseData.mensdata, ...databaseData.womensdata];
};

// Get men's products
export const getMensProducts = (): Product[] => {
  return databaseData.mensdata;
};

// Get women's products
export const getWomensProducts = (): Product[] => {
  return databaseData.womensdata;
};

// Get featured products (first 12 products)
export const getFeaturedProducts = (): Product[] => {
  return getAllProducts().slice(0, 12);
};

// Get product by ID
export const getProductById = (id: number): Product | undefined => {
  return getAllProducts().find(product => product.id === id);
};

// Get products by category/type
export const getProductsByCategory = (category: string): Product[] => {
  return getAllProducts().filter(product => 
    product.clr_shade_4.toLowerCase().includes(category.toLowerCase())
  );
};

// Get products by brand
export const getProductsByBrand = (brand: string): Product[] => {
  return getAllProducts().filter(product => 
    product.brand_namez?.toLowerCase().includes(brand.toLowerCase())
  );
};

// Search products
export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return getAllProducts().filter(product => 
    product.clr_shade_4.toLowerCase().includes(lowercaseQuery) ||
    product.brand_namez?.toLowerCase().includes(lowercaseQuery) ||
    product.plp?.toLowerCase().includes(lowercaseQuery)
  );
};

// Calculate discount percentage
export const getDiscountPercentage = (product: Product): number => {
  if (product.off) return product.off;
  if (product.discount_price_box && product.actualPriceText) {
    return Math.round(((product.actualPriceText - product.discount_price_box) / product.actualPriceText) * 100);
  }
  if (product.discountedPriceText && product.actualPriceText) {
    return Math.round(((product.actualPriceText - product.discountedPriceText) / product.actualPriceText) * 100);
  }
  return 0;
};

// Get display price
export const getDisplayPrice = (product: Product): number => {
  return product.discount_price_box || product.discountedPriceText;
};

// Get original price
export const getOriginalPrice = (product: Product): number => {
  return product.actualPriceText;
};

// Get unique brands
export const getUniqueBrands = (): string[] => {
  const brands = getAllProducts()
    .map(product => product.brand_namez)
    .filter(Boolean);
  return Array.from(new Set(brands)) as string[];
};

// Get unique PLP tags
export const getUniquePLPTags = (): string[] => {
  const plps = getAllProducts()
    .map(product => product.plp)
    .filter(Boolean);
  return Array.from(new Set(plps)) as string[];
};
