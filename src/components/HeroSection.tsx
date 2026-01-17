'use client';

import { useState } from 'react';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: 'VIBE IN STYLE',
      subtitle: 'Trendy Collection Just Dropped',
      image: 'https://images.bewakoof.com/web/desktop/men-2024-1720114499-1.jpg',
      buttonText: 'SHOP NOW',
      gradient: 'from-purple-600/90 to-orange-500/90',
    },
    {
      id: 2,
      title: 'SUMMER VIBES',
      subtitle: 'Beat the Heat with Cool Styles',
      image: 'https://images.bewakoof.com/web/desktop/women-2024-1720114500-1.jpg',
      buttonText: 'EXPLORE',
      gradient: 'from-orange-500/90 to-pink-500/90',
    },
    {
      id: 3,
      title: 'MEGA SALE',
      subtitle: 'Up to 70% Off on Everything',
      image: 'https://images.bewakoof.com/web/desktop/accessories-2024-1720114501-1.jpg',
      buttonText: 'GRAB DEAL',
      gradient: 'from-pink-500/90 to-purple-600/90',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-96 md:h-[500px] overflow-hidden bg-gradient-to-br from-purple-50 to-orange-50">
      {/* Main Slider */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="relative h-full">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient} flex items-center justify-center`}>
                <div className="text-center text-white px-4">
                  <h2 className="text-4xl md:text-6xl font-bold mb-2 drop-shadow-lg">{slide.title}</h2>
                  <p className="text-xl md:text-2xl mb-6 drop-shadow-md">{slide.subtitle}</p>
                  <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
                    {slide.buttonText}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-purple-600 rounded-full p-3 transition-all shadow-lg hover:shadow-xl transform hover:scale-110"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-purple-600 rounded-full p-3 transition-all shadow-lg hover:shadow-xl transform hover:scale-110"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-gradient-to-r from-purple-600 to-orange-500 w-8'
                : 'bg-white/60 hover:bg-white/80 w-3'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
