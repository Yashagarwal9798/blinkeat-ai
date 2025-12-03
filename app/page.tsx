'use client';

import Header from './components/Header';
import Hero from './components/Hero';
import ProductRow from './components/ProductRow';
import FloatingChat from './components/FloatingChat';
import { sampleProducts, getProductsByCategory } from '@/services/mockApi';

export default function HomePage() {
  const vegetables = getProductsByCategory('vegetables');
  const fruits = getProductsByCategory('fruits');
  const dairy = getProductsByCategory('dairy');
  const bakery = getProductsByCategory('bakery');
  const staples = getProductsByCategory('staples');

  // Get deals (products with discount)
  const deals = sampleProducts.filter((p) => p.originalPrice && p.originalPrice > p.price);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />

      <main className="pb-20">
        {/* Deals Section */}
        <ProductRow
          title="🔥 Today's Deals"
          subtitle="Grab before they're gone!"
          products={deals}
        />

        {/* Vegetables */}
        <ProductRow
          title="Fresh Vegetables"
          subtitle="Farm fresh, delivered in 10 minutes"
          products={vegetables}
        />

        {/* Fruits */}
        <ProductRow
          title="Fresh Fruits"
          subtitle="Handpicked quality fruits"
          products={fruits}
        />

        {/* Dairy */}
        <ProductRow
          title="Dairy & Eggs"
          subtitle="Fresh dairy products daily"
          products={dairy}
        />

        {/* Bakery */}
        <ProductRow
          title="Bakery & Cakes"
          subtitle="Freshly baked goods"
          products={bakery}
        />

        {/* Staples */}
        <ProductRow
          title="Staples"
          subtitle="Daily essentials for your kitchen"
          products={staples}
        />

        {/* Banner */}
        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-gradient-to-r from-blinkit-green to-green-600 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Need help with ingredients?
              </h2>
              <p className="text-green-100 mb-4">
                Our AI assistant can help you find all ingredients for any dish!
              </p>
              <button className="bg-white text-blinkit-green px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Try AI Chef →
              </button>
            </div>
            <div className="text-6xl mt-4 md:mt-0">👨‍🍳</div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-blinkit-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">
                Blink<span className="text-blinkit-yellow">Eat</span>
              </h3>
              <p className="text-gray-400 text-sm">
                Groceries delivered in minutes. Fresh products, best prices.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Help</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">FAQ</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
                <li><a href="#" className="hover:text-white">Shipping</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            © 2025 BlinkEat. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <FloatingChat />
    </div>
  );
}
