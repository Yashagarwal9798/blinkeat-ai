'use client';

import { Plus, Minus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Product, CartItem } from '@/types';
import { localStore, STORAGE_KEYS } from '@/lib/localStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(0);

  // Load existing quantity from cart on mount
  useEffect(() => {
    const cart = localStore.get<CartItem[]>(STORAGE_KEYS.REAL_CART, []);
    const existingItem = cart.find(item => item.product.id === product.id);
    if (existingItem) {
      setQuantity(existingItem.quantity);
    }
  }, [product.id]);

  const updateCart = (newQuantity: number) => {
    const cart = localStore.get<CartItem[]>(STORAGE_KEYS.REAL_CART, []);
    
    if (newQuantity <= 0) {
      // Remove item from cart
      const updatedCart = cart.filter(item => item.product.id !== product.id);
      localStore.set(STORAGE_KEYS.REAL_CART, updatedCart);
    } else {
      // Add or update item
      const existingIndex = cart.findIndex(item => item.product.id === product.id);
      if (existingIndex >= 0) {
        cart[existingIndex].quantity = newQuantity;
      } else {
        cart.push({ product, quantity: newQuantity });
      }
      localStore.set(STORAGE_KEYS.REAL_CART, cart);
    }
    
    setQuantity(newQuantity);
    // Dispatch event to update header cart count
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleAdd = () => {
    updateCart(1);
  };

  const handleIncrement = () => {
    updateCart(quantity + 1);
  };

  const handleDecrement = () => {
    updateCart(Math.max(0, quantity - 1));
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group min-w-[180px] w-[180px] flex-shrink-0">
      {/* Image Container */}
      <div className="relative h-[140px] bg-gray-50 p-2 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = `https://via.placeholder.com/150x150?text=${encodeURIComponent(product.name.split(' ')[0])}`;
          }}
        />
      </div>

      {/* Content */}
      <div className="p-3">
        {/* Delivery Tag */}
        <div className="flex items-center gap-1 mb-2">
          <span className="text-xs text-gray-500">⚡ 10 mins</span>
        </div>

        {/* Name */}
        <h3 className="font-medium text-sm text-gray-800 line-clamp-2 h-10 mb-1">
          {product.name}
        </h3>

        {/* Unit */}
        <p className="text-xs text-gray-500 mb-2">{product.unit}</p>

        {/* Price & Add Button */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-gray-900">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through ml-1">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {quantity === 0 ? (
            <button
              onClick={handleAdd}
              disabled={!product.inStock}
              className="bg-blinkit-green text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              ADD
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-blinkit-green rounded-lg">
              <button
                onClick={handleDecrement}
                className="p-1.5 text-white hover:bg-green-700 rounded-l-lg transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-white font-medium text-sm min-w-[20px] text-center">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="p-1.5 text-white hover:bg-green-700 rounded-r-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {!product.inStock && (
          <p className="text-xs text-red-500 mt-2">Out of stock</p>
        )}
      </div>
    </div>
  );
}
