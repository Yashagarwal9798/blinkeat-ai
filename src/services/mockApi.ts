import { Product, Category, Ingredient } from '@/types';

// Sample Products Data
export const sampleProducts: Product[] = [
  // Fruits & Vegetables
  {
    id: '1',
    name: 'Fresh Tomatoes (Tamatar)',
    price: 40,
    originalPrice: 50,
    image: 'https://cdn.pixabay.com/photo/2017/10/09/19/29/tomatoes-2834349_640.jpg',
    category: 'vegetables',
    unit: '500 g',
    inStock: true,
  },
  {
    id: '2',
    name: 'Onion (Pyaaz)',
    price: 35,
    originalPrice: 45,
    image: 'https://cdn.pixabay.com/photo/2016/05/16/00/02/onions-1394505_640.jpg',
    category: 'vegetables',
    unit: '1 kg',
    inStock: true,
  },
  {
    id: '3',
    name: 'Fresh Spinach (Palak)',
    price: 25,
    image: 'https://cdn.pixabay.com/photo/2016/09/10/17/47/spinach-1659890_640.jpg',
    category: 'vegetables',
    unit: '250 g',
    inStock: true,
  },
  {
    id: '4',
    name: 'Potato (Aloo)',
    price: 30,
    image: 'https://cdn.pixabay.com/photo/2016/08/11/08/43/potatoes-1585060_640.jpg',
    category: 'vegetables',
    unit: '1 kg',
    inStock: true,
  },
  {
    id: '5',
    name: 'Green Capsicum',
    price: 45,
    originalPrice: 55,
    image: 'https://cdn.pixabay.com/photo/2016/03/05/22/31/pepper-1239308_640.jpg',
    category: 'vegetables',
    unit: '250 g',
    inStock: true,
  },
  {
    id: '6',
    name: 'Fresh Coriander',
    price: 15,
    image: 'https://cdn.pixabay.com/photo/2016/06/12/15/04/coriander-1452486_640.jpg',
    category: 'vegetables',
    unit: '100 g',
    inStock: true,
  },
  // Fruits
  {
    id: '7',
    name: 'Fresh Bananas',
    price: 45,
    image: 'https://cdn.pixabay.com/photo/2018/09/24/20/12/bananas-3700718_640.jpg',
    category: 'fruits',
    unit: '6 pcs',
    inStock: true,
  },
  {
    id: '8',
    name: 'Red Apple (Shimla)',
    price: 180,
    originalPrice: 220,
    image: 'https://cdn.pixabay.com/photo/2016/01/05/13/58/apple-1122537_640.jpg',
    category: 'fruits',
    unit: '1 kg',
    inStock: true,
  },
  {
    id: '9',
    name: 'Fresh Orange (Santra)',
    price: 90,
    image: 'https://cdn.pixabay.com/photo/2017/01/20/15/06/oranges-1995056_640.jpg',
    category: 'fruits',
    unit: '1 kg',
    inStock: true,
  },
  {
    id: '10',
    name: 'Mango (Aam)',
    price: 150,
    image: 'https://cdn.pixabay.com/photo/2016/02/23/08/37/mango-1217304_640.jpg',
    category: 'fruits',
    unit: '1 kg',
    inStock: true,
  },
  // Dairy
  {
    id: '11',
    name: 'Amul Butter (100g)',
    price: 56,
    image: 'https://cdn.pixabay.com/photo/2018/02/25/07/15/food-3179853_640.jpg',
    category: 'dairy',
    unit: '100 g',
    inStock: true,
  },
  {
    id: '12',
    name: 'Fresh Paneer',
    price: 85,
    originalPrice: 100,
    image: 'https://cdn.pixabay.com/photo/2020/05/18/06/02/indian-cottage-cheese-5184363_640.jpg',
    category: 'dairy',
    unit: '200 g',
    inStock: true,
  },
  {
    id: '13',
    name: 'Fresh Milk (1L)',
    price: 66,
    image: 'https://cdn.pixabay.com/photo/2017/07/05/15/41/milk-2474993_640.jpg',
    category: 'dairy',
    unit: '1 L',
    inStock: true,
  },
  {
    id: '14',
    name: 'Fresh Curd (Dahi)',
    price: 40,
    image: 'https://cdn.pixabay.com/photo/2017/01/11/11/33/cake-1971552_640.jpg',
    category: 'dairy',
    unit: '400 g',
    inStock: true,
  },
  {
    id: '15',
    name: 'Cheese Slices',
    price: 99,
    originalPrice: 120,
    image: 'https://cdn.pixabay.com/photo/2017/01/11/19/56/cheese-1972744_640.jpg',
    category: 'dairy',
    unit: '10 slices',
    inStock: true,
  },
  // Bakery
  {
    id: '16',
    name: 'White Bread',
    price: 40,
    image: 'https://cdn.pixabay.com/photo/2016/03/26/18/23/bread-1281053_640.jpg',
    category: 'bakery',
    unit: '400 g',
    inStock: true,
  },
  {
    id: '17',
    name: 'Chocolate Cake',
    price: 450,
    originalPrice: 550,
    image: 'https://cdn.pixabay.com/photo/2017/01/11/11/33/cake-1971552_640.jpg',
    category: 'bakery',
    unit: '500 g',
    inStock: true,
  },
  {
    id: '18',
    name: 'Cookies Pack',
    price: 60,
    image: 'https://cdn.pixabay.com/photo/2017/09/19/20/19/cookies-2766052_640.jpg',
    category: 'bakery',
    unit: '200 g',
    inStock: true,
  },
  // Staples
  {
    id: '19',
    name: 'Basmati Rice',
    price: 180,
    originalPrice: 220,
    image: 'https://cdn.pixabay.com/photo/2016/02/29/05/46/brown-rice-1228099_640.jpg',
    category: 'staples',
    unit: '1 kg',
    inStock: true,
  },
  {
    id: '20',
    name: 'Toor Dal',
    price: 150,
    image: 'https://cdn.pixabay.com/photo/2018/06/30/09/31/lentils-3507261_640.jpg',
    category: 'staples',
    unit: '1 kg',
    inStock: true,
  },
  {
    id: '21',
    name: 'Wheat Flour (Atta)',
    price: 55,
    image: 'https://cdn.pixabay.com/photo/2016/12/20/18/44/wheat-flour-1921491_640.jpg',
    category: 'staples',
    unit: '1 kg',
    inStock: true,
  },
  {
    id: '22',
    name: 'Cooking Oil',
    price: 180,
    originalPrice: 200,
    image: 'https://cdn.pixabay.com/photo/2017/08/18/16/38/olive-oil-2655473_640.jpg',
    category: 'staples',
    unit: '1 L',
    inStock: true,
  },
  // Snacks
  {
    id: '23',
    name: 'Potato Chips',
    price: 20,
    image: 'https://cdn.pixabay.com/photo/2017/08/14/19/33/potato-chip-2640970_640.jpg',
    category: 'snacks',
    unit: '52 g',
    inStock: true,
  },
  {
    id: '24',
    name: 'Namkeen Mix',
    price: 45,
    image: 'https://cdn.pixabay.com/photo/2017/09/24/20/09/bowl-2782621_640.jpg',
    category: 'snacks',
    unit: '200 g',
    inStock: true,
  },
];

// Categories
export const categories: Category[] = [
  { id: '1', name: 'Vegetables', image: '🥬', slug: 'vegetables' },
  { id: '2', name: 'Fruits', image: '🍎', slug: 'fruits' },
  { id: '3', name: 'Dairy', image: '🥛', slug: 'dairy' },
  { id: '4', name: 'Bakery', image: '🍞', slug: 'bakery' },
  { id: '5', name: 'Staples', image: '🌾', slug: 'staples' },
  { id: '6', name: 'Snacks', image: '🍿', slug: 'snacks' },
];

// Dish Ingredients (for AI chatbot)
export const dishIngredients: Record<string, Ingredient[]> = {
  cake: [
    { id: '1', name: 'All-Purpose Flour (Maida)', quantity: 200, unit: 'g' },
    { id: '2', name: 'Sugar', quantity: 150, unit: 'g' },
    { id: '3', name: 'Butter', quantity: 100, unit: 'g' },
    { id: '4', name: 'Eggs', quantity: 3, unit: 'pcs' },
    { id: '5', name: 'Milk', quantity: 100, unit: 'ml' },
    { id: '6', name: 'Baking Powder', quantity: 1, unit: 'tsp' },
    { id: '7', name: 'Vanilla Essence', quantity: 1, unit: 'tsp' },
    { id: '8', name: 'Cocoa Powder', quantity: 30, unit: 'g', notes: 'For chocolate cake' },
  ],
  biryani: [
    { id: '1', name: 'Basmati Rice', quantity: 500, unit: 'g' },
    { id: '2', name: 'Chicken', quantity: 750, unit: 'g' },
    { id: '3', name: 'Onion', quantity: 3, unit: 'large' },
    { id: '4', name: 'Tomato', quantity: 2, unit: 'medium' },
    { id: '5', name: 'Yogurt', quantity: 200, unit: 'g' },
    { id: '6', name: 'Ginger Garlic Paste', quantity: 2, unit: 'tbsp' },
    { id: '7', name: 'Green Chillies', quantity: 4, unit: 'pcs' },
    { id: '8', name: 'Biryani Masala', quantity: 2, unit: 'tbsp' },
    { id: '9', name: 'Saffron', quantity: 1, unit: 'pinch' },
    { id: '10', name: 'Fresh Mint', quantity: 1, unit: 'bunch' },
    { id: '11', name: 'Coriander Leaves', quantity: 1, unit: 'bunch' },
    { id: '12', name: 'Ghee', quantity: 4, unit: 'tbsp' },
  ],
  pasta: [
    { id: '1', name: 'Pasta', quantity: 400, unit: 'g' },
    { id: '2', name: 'Olive Oil', quantity: 3, unit: 'tbsp' },
    { id: '3', name: 'Garlic', quantity: 4, unit: 'cloves' },
    { id: '4', name: 'Tomatoes', quantity: 4, unit: 'medium' },
    { id: '5', name: 'Onion', quantity: 1, unit: 'medium' },
    { id: '6', name: 'Capsicum', quantity: 1, unit: 'medium' },
    { id: '7', name: 'Oregano', quantity: 1, unit: 'tsp' },
    { id: '8', name: 'Chilli Flakes', quantity: 1, unit: 'tsp' },
    { id: '9', name: 'Parmesan Cheese', quantity: 50, unit: 'g' },
    { id: '10', name: 'Fresh Basil', quantity: 10, unit: 'leaves' },
  ],
  salad: [
    { id: '1', name: 'Lettuce', quantity: 1, unit: 'head' },
    { id: '2', name: 'Cucumber', quantity: 1, unit: 'medium' },
    { id: '3', name: 'Cherry Tomatoes', quantity: 200, unit: 'g' },
    { id: '4', name: 'Red Onion', quantity: 1, unit: 'small' },
    { id: '5', name: 'Olive Oil', quantity: 2, unit: 'tbsp' },
    { id: '6', name: 'Lemon Juice', quantity: 2, unit: 'tbsp' },
    { id: '7', name: 'Feta Cheese', quantity: 100, unit: 'g' },
    { id: '8', name: 'Black Olives', quantity: 50, unit: 'g' },
  ],
};

// Helper functions
export function getProductsByCategory(category: string): Product[] {
  return sampleProducts.filter((p) => p.category === category);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return sampleProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
  );
}

export function getProductById(id: string): Product | undefined {
  return sampleProducts.find((p) => p.id === id);
}

export function getDishIngredients(dish: string): Ingredient[] | null {
  const key = dish.toLowerCase();
  for (const [dishName, ingredients] of Object.entries(dishIngredients)) {
    if (key.includes(dishName)) {
      return ingredients;
    }
  }
  return null;
}
