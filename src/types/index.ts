// User types
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

// Product types
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  unit: string;
  inStock: boolean;
  discount?: number;
}

// Cart types
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface RealCart {
  items: CartItem[];
  total: number;
}

// Virtual Cart types (for chatbot)
export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  notes?: string;
  matchedProduct?: Product;
}

export interface VirtualCart {
  id: string;
  name: string;
  ingredients: Ingredient[];
  createdAt: Date;
}

// Chat types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  type?: 'text' | 'ingredients' | 'status' | 'ambiguous';
  ingredients?: Ingredient[];
  status?: 'success' | 'error' | 'info';
}

// Category type
export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
}
