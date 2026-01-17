import { Product, DatabaseData } from '@/types';

// Since we can't directly import JSON in this setup, 
// we'll create a simple data loader function
let databaseData: DatabaseData | null = null;

export const loadDatabase = async (): Promise<DatabaseData> => {
  if (databaseData) return databaseData;
  
  try {
    // In a real app, this would be an API call
    // For now, we'll use a fallback with sample data
    databaseData = {
      mensdata: [
        {
          id: 1,
          "col-sm-4-href": "https://www.bewakoof.com/p/the-ryuk-full-sleeve-t-shirt",
          productImgTagSrc: "https://images.bewakoof.com/t640/the-ryuk-full-sleeve-t-shirt-554015-1667974706-1.jpg",
          plp: "DESIGN OF THE DAY",
          brand_namez: "Burberry",
          clr_shade_4: "Men's White The Ryuk Graphic Printed T-shirt",
          "wishlist-icon-animate-src": "https://images.bewakoof.com/web/Wishlist.svg",
          discountedPriceText: 349,
          actualPriceText: 999,
          discount_price_box: 319,
          status: true,
          size: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
          multi_image: [
            "https://images.bewakoof.com/t1080/men-s-black-son-of-white-fang-graphic-printed-oversized-t-shirt-559345-1670598122-1.jpg",
            "https://images.bewakoof.com/t1080/men-s-black-son-of-white-fang-graphic-printed-oversized-t-shirt-559345-1670598128-2.jpg"
          ],
          off: 65,
          rating: "5"
        },
        {
          id: 2,
          "col-sm-4-href": "https://www.bewakoof.com/p/the-ryuk-oversized-full-sleeve-t-shirt",
          productImgTagSrc: "https://images.bewakoof.com/t640/the-ryuk-oversized-full-sleeve-t-shirt-554016-1667974663-1.jpg",
          plp: "OVERSIZED FIT",
          brand_namez: "Burberry",
          clr_shade_4: "Men's Black The Ryuk Graphic Printed Oversized T-shirt",
          "wishlist-icon-animate-src": "https://images.bewakoof.com/web/Wishlist.svg",
          discountedPriceText: 149,
          actualPriceText: 599,
          discount_price_box: 559,
          status: true,
          size: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
          multi_image: [
            "https://images.bewakoof.com/t1080/men-s-black-son-of-white-fang-graphic-printed-oversized-t-shirt-559345-1670598122-1.jpg",
            "https://images.bewakoof.com/t1080/men-s-black-son-of-white-fang-graphic-printed-oversized-t-shirt-559345-1670598128-2.jpg"
          ],
          off: 75,
          rating: "4"
        }
      ],
      womensdata: [
        {
          id: 1,
          col_sm_4_href: "https://www.bewakoof.com/p/bold-red-boyfriend-t-shirt-for-women",
          productImgTagSrc: "https://images.bewakoof.com/t640/bold-red-boyfriend-t-shirt-for-women-563290-1669187357-1.jpg",
          plp: "NEW ARRIVAL",
          brand_namez: "Bewakoof",
          clr_shade_4: "Women's Red Boyfriend T-shirt",
          "wishlist-icon-animate-src": "https://images.bewakoof.com/web/Wishlist.svg",
          discountedPriceText: 399,
          actualPriceText: 799,
          discount_price_box: 359,
          status: true,
          size: ["XS", "S", "M", "L", "XL", "2XL"],
          multi_image: [
            "https://images.bewakoof.com/t1080/women-s-red-boyfriend-t-shirt-563290-1669187357-1.jpg",
            "https://images.bewakoof.com/t1080/women-s-red-boyfriend-t-shirt-563290-1669187363-2.jpg"
          ],
          off: 50,
          rating: "4"
        }
      ]
    };
    return databaseData;
  } catch (error) {
    console.error('Error loading database:', error);
    return { mensdata: [], womensdata: [] };
  }
};

// Get all products (men + women)
export const getAllProducts = async (): Promise<Product[]> => {
  const data = await loadDatabase();
  return [...data.mensdata, ...data.womensdata];
};

// Get men's products
export const getMensProducts = async (): Promise<Product[]> => {
  const data = await loadDatabase();
  return data.mensdata;
};

// Get women's products
export const getWomensProducts = async (): Promise<Product[]> => {
  const data = await loadDatabase();
  return data.womensdata;
};

// Get featured products (first 8 products)
export const getFeaturedProducts = async (): Promise<Product[]> => {
  const allProducts = await getAllProducts();
  return allProducts.slice(0, 8);
};

// Get product by ID
export const getProductById = async (id: number): Promise<Product | undefined> => {
  const allProducts = await getAllProducts();
  return allProducts.find(product => product.id === id);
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
