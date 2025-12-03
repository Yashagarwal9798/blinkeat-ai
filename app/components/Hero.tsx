'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const bannerSlides = [
  {
    id: 1,
    title: 'Fresh Vegetables',
    subtitle: 'Farm fresh to your doorstep',
    discount: 'Up to 40% OFF',
    bgColor: 'from-green-600 to-green-800',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80',
  },
  {
    id: 2,
    title: 'Dairy Products',
    subtitle: 'Fresh milk, cheese & more',
    discount: 'Up to 25% OFF',
    bgColor: 'from-blue-600 to-blue-800',
    image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=800&q=80',
  },
  {
    id: 3,
    title: 'Bakery Fresh',
    subtitle: 'Breads, cakes & pastries',
    discount: 'Up to 30% OFF',
    bgColor: 'from-amber-600 to-amber-800',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  };

  return (
    <section className="relative">
      {/* Main Banner */}
      <div className="relative h-[300px] md:h-[400px] overflow-hidden">
        {bannerSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgColor}`} />
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
            />
            <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
              <div className="text-white max-w-lg">
                <span className="inline-block bg-blinkit-yellow text-blinkit-dark px-3 py-1 rounded-full text-sm font-bold mb-4">
                  {slide.discount}
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mb-2">{slide.title}</h2>
                <p className="text-lg md:text-xl text-gray-200 mb-6">{slide.subtitle}</p>
                <button className="bg-white text-blinkit-dark px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-gray-800" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {bannerSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentSlide ? 'bg-white w-6' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Category Quick Links */}
      <div className="bg-white py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {[
              { name: 'Vegetables', emoji: '🥬', color: 'bg-green-100' },
              { name: 'Fruits', emoji: '🍎', color: 'bg-red-100' },
              { name: 'Dairy', emoji: '🥛', color: 'bg-blue-100' },
              { name: 'Meat', emoji: '🍖', color: 'bg-orange-100' },
              { name: 'Bakery', emoji: '🍞', color: 'bg-amber-100' },
              { name: 'Snacks', emoji: '🍿', color: 'bg-yellow-100' },
              { name: 'Beverages', emoji: '🥤', color: 'bg-purple-100' },
              { name: 'Frozen', emoji: '🧊', color: 'bg-cyan-100' },
            ].map((cat) => (
              <a
                key={cat.name}
                href={`/products?category=${cat.name.toLowerCase()}`}
                className={`flex flex-col items-center min-w-[80px] p-3 rounded-xl ${cat.color} hover:scale-105 transition-transform`}
              >
                <span className="text-3xl mb-1">{cat.emoji}</span>
                <span className="text-xs font-medium text-gray-700">{cat.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
