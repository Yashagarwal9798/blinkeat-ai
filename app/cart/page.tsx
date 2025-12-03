'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Tag, Truck, Shield } from 'lucide-react';
import Header from '../components/Header';
import { localStore, STORAGE_KEYS } from '@/lib/localStore';
import { CartItem, Product } from '@/types';
import { sampleProducts } from '@/services/mockApi';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    // Load cart from localStorage - only show items user has added
    const stored = localStore.get<CartItem[]>(STORAGE_KEYS.REAL_CART, []);
    setCartItems(stored);
  }, []);

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId);
      return;
    }
    const updated = cartItems.map((item) =>
      item.product.id === productId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updated);
    localStore.set(STORAGE_KEYS.REAL_CART, updated);
  };

  const removeItem = (productId: string) => {
    const updated = cartItems.filter((item) => item.product.id !== productId);
    setCartItems(updated);
    localStore.set(STORAGE_KEYS.REAL_CART, updated);
  };

  const clearCart = () => {
    setCartItems([]);
    localStore.set(STORAGE_KEYS.REAL_CART, []);
  };

  const applyCoupon = () => {
    if (couponCode.toLowerCase() === 'blinkit10') {
      setAppliedCoupon('BLINKIT10');
      setCouponCode('');
    } else if (couponCode.toLowerCase() === 'first50') {
      setAppliedCoupon('FIRST50');
      setCouponCode('');
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Calculations
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const originalTotal = cartItems.reduce(
    (sum, item) => sum + (item.product.originalPrice || item.product.price) * item.quantity,
    0
  );
  const productDiscount = originalTotal - subtotal;
  const deliveryFee = subtotal >= 199 ? 0 : 25;
  const couponDiscount = appliedCoupon === 'BLINKIT10' ? subtotal * 0.1 : appliedCoupon === 'FIRST50' ? 50 : 0;
  const total = subtotal - couponDiscount + deliveryFee;

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
                ))}
              </div>
              <div className="h-96 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-blinkit-green flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Shopping Cart {cartItems.length > 0 && `(${cartItems.length} items)`}
        </h1>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="bg-white rounded-2xl p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Link
              href="/"
              className="inline-block bg-blinkit-green text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Delivery Banner */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                <Truck className="w-6 h-6 text-blinkit-green" />
                <div>
                  <p className="font-medium text-gray-800">
                    {subtotal >= 199
                      ? '🎉 You get FREE delivery!'
                      : `Add ₹${199 - subtotal} more for FREE delivery`}
                  </p>
                  <p className="text-sm text-gray-500">Delivery in 10-15 minutes</p>
                </div>
              </div>

              {/* Items List */}
              <div className="bg-white rounded-2xl overflow-hidden">
                <div className="p-4 border-b flex items-center justify-between">
                  <h2 className="font-semibold text-gray-800">Cart Items</h2>
                  <button
                    onClick={clearCart}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                <div className="divide-y">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="p-4 flex gap-4">
                      {/* Product Image */}
                      <div className="w-24 h-24 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = `https://via.placeholder.com/100x100?text=${encodeURIComponent(item.product.name.split(' ')[0])}`;
                          }}
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-800 line-clamp-2">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{item.product.unit}</p>

                        <div className="flex items-center gap-2 mt-2">
                          <span className="font-bold text-gray-900">₹{item.product.price}</span>
                          {item.product.originalPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              ₹{item.product.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-2 bg-gray-100 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-2 hover:bg-gray-200 rounded-l-lg transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-2 hover:bg-gray-200 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="font-bold text-gray-900">
                          ₹{item.product.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 sticky top-24">
                <h2 className="font-semibold text-lg text-gray-800 mb-4">Order Summary</h2>

                {/* Coupon Code */}
                <div className="mb-4">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-blinkit-green" />
                        <span className="font-medium text-blinkit-green">{appliedCoupon}</span>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-red-500 text-sm hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter coupon code"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blinkit-green"
                      />
                      <button
                        onClick={applyCoupon}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    Try: BLINKIT10 (10% off) or FIRST50 (₹50 off)
                  </p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-800">₹{subtotal.toFixed(2)}</span>
                  </div>

                  {productDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Product Discount</span>
                      <span>-₹{productDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Coupon Discount</span>
                      <span>-₹{couponDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className={deliveryFee === 0 ? 'text-green-600' : 'text-gray-800'}>
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>

                  <div className="border-t pt-3 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>

                  {productDiscount + couponDiscount > 0 && (
                    <p className="text-green-600 text-xs text-center">
                      🎉 You're saving ₹{(productDiscount + couponDiscount).toFixed(2)} on this order!
                    </p>
                  )}
                </div>

                {/* Checkout Button */}
                <button className="w-full mt-6 bg-blinkit-green text-white py-3 rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                  Proceed to Checkout
                </button>

                {/* Trust Badges */}
                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Truck className="w-4 h-4" />
                    <span>Fast Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* You May Also Like */}
        {cartItems.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-gray-900 mb-4">You May Also Like</h2>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
              {sampleProducts.slice(5, 12).map((product) => (
                <div
                  key={product.id}
                  className="min-w-[160px] bg-white rounded-xl border p-3 hover:shadow-md transition-shadow"
                >
                  <div className="h-24 bg-gray-50 rounded-lg mb-2 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://via.placeholder.com/80x80?text=${encodeURIComponent(product.name.split(' ')[0])}`;
                      }}
                    />
                  </div>
                  <h3 className="text-sm font-medium text-gray-800 line-clamp-2">{product.name}</h3>
                  <p className="text-xs text-gray-500">{product.unit}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-gray-900">₹{product.price}</span>
                    <button className="bg-blinkit-green text-white text-xs px-3 py-1 rounded-md hover:bg-green-700">
                      ADD
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
