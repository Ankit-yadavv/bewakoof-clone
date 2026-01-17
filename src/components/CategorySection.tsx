'use client';

import { getAllProducts, getUniquePLPTags } from '@/lib/fullDatabase';
import { useState, useEffect } from 'react';

export default function CategorySection() {
  const [categories, setCategories] = useState<Array<{
    id: string;
    name: string;
    image: string;
    link: string;
    count: number;
  }>>([]);

  useEffect(() => {
    const generateCategories = () => {
      const products = getAllProducts();
      const plpTags = getUniquePLPTags();
      
      // Create categories based on PLP tags and product types
      const categoryMap = new Map();
      
      // Group products by PLP tags
      plpTags.forEach(tag => {
        const tagProducts = products.filter(p => p.plp === tag);
        if (tagProducts.length > 0) {
          categoryMap.set(tag, {
            id: tag.toLowerCase().replace(/\s+/g, '-'),
            name: tag,
            image: tagProducts[0].productImgTagSrc,
            link: `/category/${tag.toLowerCase().replace(/\s+/g, '-')}`,
            count: tagProducts.length
          });
        }
      });

      // Add some default categories if no PLP tags
      if (categoryMap.size === 0) {
        const defaultCategories = [
          { name: 'T-Shirts', keywords: ['t-shirt', 'tee'] },
          { name: 'Hoodies', keywords: ['hoodie', 'sweatshirt'] },
          { name: 'Oversized', keywords: ['oversized'] },
          { name: 'Slim Fit', keywords: ['slim fit'] },
          { name: 'Boyfriend', keywords: ['boyfriend'] },
          { name: 'Graphic Print', keywords: ['graphic'] }
        ];

        defaultCategories.forEach(cat => {
          const catProducts = products.filter(p => 
            cat.keywords.some(keyword => 
              p.clr_shade_4.toLowerCase().includes(keyword.toLowerCase())
            )
          );
          
          if (catProducts.length > 0) {
            categoryMap.set(cat.name, {
              id: cat.name.toLowerCase().replace(/\s+/g, '-'),
              name: cat.name,
              image: catProducts[0].productImgTagSrc,
              link: `/category/${cat.name.toLowerCase().replace(/\s+/g, '-')}`,
              count: catProducts.length
            });
          }
        });
      }

      setCategories(Array.from(categoryMap.values()).slice(0, 6));
    };

    generateCategories();
  }, []);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gradient-to-br from-purple-50 to-orange-50 rounded-2xl my-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent mb-2">
          SHOP BY CATEGORY
        </h2>
        <p className="text-gray-600">Explore our wide range of trendy products</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <a
            key={category.id}
            href={category.link}
            className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-purple-100 hover:border-purple-300 transform hover:scale-105"
          >
            <div className="aspect-square overflow-hidden bg-gradient-to-br from-purple-100 to-orange-100 relative">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                {category.count} items
              </div>
            </div>
            <div className="p-3 text-center">
              <h3 className="text-sm font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
                {category.name}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
