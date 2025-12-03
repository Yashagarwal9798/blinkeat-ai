'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, Search, ShoppingCart, User, ChevronDown, Menu } from 'lucide-react';
import { localStore, STORAGE_KEYS } from '@/lib/localStore';
import { User as UserType, CartItem } from '@/types';

export default function Header() {
  const [user, setUser] = useState<UserType | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Load user and cart from localStorage
    const loadData = () => {
      const storedUser = localStore.get<UserType | null>(STORAGE_KEYS.USER, null);
      const storedCart = localStore.get<CartItem[]>(STORAGE_KEYS.REAL_CART, []);
      setUser(storedUser);
      setCartCount(storedCart.reduce((sum, item) => sum + item.quantity, 0));
    };

    loadData();

    // Handle scroll effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);

    // Listen for cart updates
    const handleCartUpdate = () => {
      loadData();
    };
    window.addEventListener('cartUpdated', handleCartUpdate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to products page with search query
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow ${
        isScrolled ? 'shadow-md' : ''
      }`}
    >
      {/* Main Header */}
      <div className="bg-blinkit-dark text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center h-16 gap-4">
            {/* Mobile Menu */}
            <button className="lg:hidden p-2 hover:bg-gray-800 rounded">
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <h1 className="text-2xl font-bold">
                <span className="text-white">Blink</span>
                <span className="text-blinkit-yellow">Eat</span>
              </h1>
            </Link>

            {/* Location */}
            <div className="hidden md:flex items-center gap-1 px-3 py-2 hover:bg-gray-800 rounded cursor-pointer border border-transparent hover:border-white">
              <MapPin className="w-5 h-5 text-gray-300" />
              <div className="text-sm">
                <p className="text-gray-400 text-xs">Deliver to</p>
                <p className="font-medium flex items-center gap-1">
                  Mumbai 400001 <ChevronDown className="w-4 h-4" />
                </p>
              </div>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
              <div className="flex">
                <div className="hidden sm:flex items-center bg-gray-700 px-3 rounded-l-md border-r border-gray-600">
                  <span className="text-sm text-gray-300">All</span>
                  <ChevronDown className="w-4 h-4 ml-1 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for groceries, vegetables, fruits..."
                  className="flex-1 px-4 py-2 bg-white text-gray-900 outline-none text-sm sm:rounded-none rounded-l-md"
                />
                <button
                  type="submit"
                  className="px-4 bg-blinkit-yellow hover:bg-yellow-500 rounded-r-md transition-colors"
                >
                  <Search className="w-5 h-5 text-blinkit-dark" />
                </button>
              </div>
            </form>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Language */}
              <div className="hidden lg:flex items-center gap-1 px-3 py-2 hover:bg-gray-800 rounded cursor-pointer border border-transparent hover:border-white">
                <span className="text-lg">🇮🇳</span>
                <span className="text-sm">EN</span>
                <ChevronDown className="w-4 h-4" />
              </div>

              {/* Account */}
              <Link
                href={user ? '/' : '/login'}
                className="hidden sm:flex flex-col px-3 py-1 hover:bg-gray-800 rounded border border-transparent hover:border-white"
              >
                <span className="text-xs text-gray-400">
                  Hello, {user ? user.name.split(' ')[0] : 'Sign in'}
                </span>
                <span className="text-sm font-medium flex items-center gap-1">
                  Account & Lists <ChevronDown className="w-4 h-4" />
                </span>
              </Link>

              {/* Orders */}
              <Link
                href="/orders"
                className="hidden sm:flex flex-col px-3 py-1 hover:bg-gray-800 rounded border border-transparent hover:border-white"
              >
                <span className="text-xs text-gray-400">Returns</span>
                <span className="text-sm font-medium">& Orders</span>
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="flex items-center gap-1 px-3 py-2 hover:bg-gray-800 rounded border border-transparent hover:border-white relative"
              >
                <div className="relative">
                  <ShoppingCart className="w-7 h-7" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-blinkit-yellow text-blinkit-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline text-sm font-medium">Cart</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Sub Header - Categories */}
      <div className="bg-gray-800 text-white relative z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-6 h-10 text-sm overflow-x-auto no-scrollbar">
            <Link href="/products?category=fruits" className="hover:text-blinkit-yellow whitespace-nowrap">
              Fruits & Vegetables
            </Link>
            <Link href="/products?category=dairy" className="hover:text-blinkit-yellow whitespace-nowrap">
              Dairy & Eggs
            </Link>
            <Link href="/products?category=meat" className="hover:text-blinkit-yellow whitespace-nowrap">
              Meat & Fish
            </Link>
            <Link href="/products?category=snacks" className="hover:text-blinkit-yellow whitespace-nowrap">
              Snacks & Beverages
            </Link>
            <Link href="/products?category=bakery" className="hover:text-blinkit-yellow whitespace-nowrap">
              Bakery
            </Link>
            <Link href="/products?category=staples" className="hover:text-blinkit-yellow whitespace-nowrap">
              Staples
            </Link>
            <Link href="/deals" className="text-blinkit-yellow hover:text-yellow-300 whitespace-nowrap flex items-center gap-1">
              🔥 Today&apos;s Deals
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
