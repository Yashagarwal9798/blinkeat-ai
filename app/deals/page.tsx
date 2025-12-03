'use client';

import { useState, useEffect } from 'react';
import { Clock, Zap, Tag, TrendingDown } from 'lucide-react';
import Header from '@/app/components/Header';
import ProductCard from '@/app/components/ProductCard';
import FloatingChat from '@/app/components/FloatingChat';
import { sampleProducts } from '@/services/mockApi';
import { Product } from '@/types';

export default function DealsPage() {
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 43, seconds: 22 });
  
  // Get products with discounts (have originalPrice)
  const dealProducts = sampleProducts.filter(p => p.originalPrice && p.originalPrice > p.price);
  
  // Additional featured deals with bigger discounts
  const flashDeals: Product[] = [
    {
      id: 'd1',
      name: 'Premium Basmati Rice',
      price: 149,
      originalPrice: 249,
      image: 'https://cdn.pixabay.com/photo/2016/02/29/05/46/brown-rice-1228099_640.jpg',
      category: 'staples',
      unit: '1 kg',
      inStock: true,
    },
    {
      id: 'd2',
      name: 'Organic Honey',
      price: 199,
      originalPrice: 350,
      image: 'https://cdn.pixabay.com/photo/2015/06/19/18/38/honey-814739_640.jpg',
      category: 'staples',
      unit: '500 g',
      inStock: true,
    },
    {
      id: 'd3',
      name: 'Almond Pack',
      price: 299,
      originalPrice: 450,
      image: 'https://cdn.pixabay.com/photo/2017/07/06/15/00/almonds-2478641_640.jpg',
      category: 'snacks',
      unit: '250 g',
      inStock: true,
    },
    {
      id: 'd4',
      name: 'Olive Oil Extra Virgin',
      price: 399,
      originalPrice: 599,
      image: 'https://cdn.pixabay.com/photo/2017/08/18/16/38/olive-oil-2655473_640.jpg',
      category: 'staples',
      unit: '500 ml',
      inStock: true,
    },
  ];

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 }; // Reset
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getDiscount = (price: number, originalPrice?: number) => {
    if (!originalPrice) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2 flex items-center gap-2">
                <Zap className="w-8 h-8" /> Today&apos;s Hot Deals
              </h1>
              <p className="text-lg opacity-90">Grab the best offers before they&apos;re gone!</p>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-3">
              <Clock className="w-5 h-5" />
              <span className="text-sm">Ends in:</span>
              <div className="flex items-center gap-1 font-mono font-bold text-xl">
                <span className="bg-white text-red-500 px-2 py-1 rounded">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span>:</span>
                <span className="bg-white text-red-500 px-2 py-1 rounded">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span>:</span>
                <span className="bg-white text-red-500 px-2 py-1 rounded">{String(timeLeft.seconds).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Flash Deals Section */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="w-6 h-6 text-yellow-500" />
            <h2 className="text-2xl font-bold text-gray-900">⚡ Flash Deals</h2>
            <span className="ml-2 px-3 py-1 bg-red-100 text-red-600 text-sm font-medium rounded-full">
              Up to 50% OFF
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {flashDeals.map((product) => (
              <div key={product.id} className="relative">
                <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                  {getDiscount(product.price, product.originalPrice)}% OFF
                </div>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* Deal Categories */}
        <section className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-xl p-4 text-white cursor-pointer hover:shadow-lg transition-shadow">
              <Tag className="w-8 h-8 mb-2" />
              <h3 className="font-bold">Grocery Deals</h3>
              <p className="text-sm opacity-90">Up to 30% off</p>
            </div>
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-4 text-white cursor-pointer hover:shadow-lg transition-shadow">
              <TrendingDown className="w-8 h-8 mb-2" />
              <h3 className="font-bold">Price Drop</h3>
              <p className="text-sm opacity-90">Lowest prices</p>
            </div>
            <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl p-4 text-white cursor-pointer hover:shadow-lg transition-shadow">
              <Zap className="w-8 h-8 mb-2" />
              <h3 className="font-bold">Lightning Deals</h3>
              <p className="text-sm opacity-90">Limited time</p>
            </div>
            <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl p-4 text-white cursor-pointer hover:shadow-lg transition-shadow">
              <Clock className="w-8 h-8 mb-2" />
              <h3 className="font-bold">Deal of the Day</h3>
              <p className="text-sm opacity-90">24hr specials</p>
            </div>
          </div>
        </section>

        {/* All Deals */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">🏷️ All Deals</h2>
            <span className="text-sm text-gray-500">{dealProducts.length + flashDeals.length} deals available</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...dealProducts, ...flashDeals].map((product) => (
              <div key={product.id} className="relative">
                {product.originalPrice && (
                  <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    {getDiscount(product.price, product.originalPrice)}% OFF
                  </div>
                )}
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter Banner */}
        <section className="mt-12 bg-gradient-to-r from-blinkit-green to-green-600 rounded-2xl p-8 text-white">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-2">Never Miss a Deal!</h3>
            <p className="opacity-90 mb-4">Subscribe to get exclusive offers and deals straight to your inbox</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 rounded-lg text-gray-900 w-full sm:w-64 outline-none"
              />
              <button className="px-6 py-3 bg-blinkit-yellow text-blinkit-dark font-bold rounded-lg hover:bg-yellow-400 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </div>

      <FloatingChat />
    </div>
  );
}
