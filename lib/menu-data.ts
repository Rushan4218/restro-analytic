export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  prepTime: number;
  ingredients: string[];
  tags: string[];
  badge?: string;
}

export const menuCategories = [
  { id: 'all', label: 'All Items' },
  { id: 'appetizers', label: 'Appetizers' },
  { id: 'main-course', label: 'Main Course' },
  { id: 'noodles', label: 'Noodles & Chowmein' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'beverages', label: 'Beverages' },
];

export const menuTags = [
  { id: 'veg', label: 'Veg', color: 'bg-green-100 text-green-800' },
  { id: 'non-veg', label: 'Non-Veg', color: 'bg-red-100 text-red-800' },
  { id: 'spicy', label: 'Spicy', color: 'bg-orange-100 text-orange-800' },
  { id: 'healthy', label: 'Healthy', color: 'bg-blue-100 text-blue-800' },
  { id: 'popular', label: 'Most Popular', color: 'bg-purple-100 text-purple-800' },
];

export const menuItems: MenuItem[] = [
  {
    id: 'lalmon',
    name: 'Lalmon',
    price: 100,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1587314168151-e628f90cf3d8?w=500&h=400&fit=crop',
    description: 'Traditional sweet dessert with gulab jamun preparation',
    prepTime: 20,
    ingredients: ['Milk powder', 'Maida flour', 'Ghee', 'Sugar syrup', 'Cardamom', 'Saffron'],
    tags: ['veg', 'popular'],
    badge: 'Special Dessert',
  },
  {
    id: 'rasbari',
    name: 'Rasbari',
    price: 100,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1585518419759-14df2fdc5734?w=500&h=400&fit=crop',
    description: 'Soft and spongy sweet dumplings in sugar syrup',
    prepTime: 30,
    ingredients: ['Paneer', 'Milk', 'Maida', 'Ghee', 'Sugar', 'Dry fruits'],
    tags: ['veg'],
    badge: 'Special Dessert',
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    price: 250,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1585238341710-4913b86b8b85?w=500&h=400&fit=crop',
    description: 'Crispy golden fried potato slices',
    prepTime: 15,
    ingredients: ['Potatoes', 'Oil', 'Salt', 'Black pepper', 'Chili powder'],
    tags: ['veg', 'spicy'],
    badge: 'Fried Snacks',
  },
  {
    id: 'rice-kheer',
    name: 'Rice Kheer',
    price: 200,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-c0gae3a5ecb0?w=500&h=400&fit=crop',
    description: 'Creamy rice pudding with condensed milk and dry fruits',
    prepTime: 45,
    ingredients: ['Basmati rice', 'Milk', 'Condensed milk', 'Ghee', 'Almonds', 'Cashews', 'Cardamom'],
    tags: ['veg', 'healthy'],
    badge: 'Special Dessert',
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    price: 350,
    category: 'main-course',
    image: 'https://images.unsplash.com/photo-1603894542802-f91ceaf56b86?w=500&h=400&fit=crop',
    description: 'Tender chicken pieces in creamy tomato-butter sauce',
    prepTime: 40,
    ingredients: ['Chicken', 'Butter', 'Cream', 'Tomato paste', 'Onion', 'Garlic', 'Ginger', 'Spices'],
    tags: ['non-veg', 'spicy', 'popular'],
  },
  {
    id: 'hakka-noodles',
    name: 'Hakka Noodles',
    price: 280,
    category: 'noodles',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&h=400&fit=crop',
    description: 'Stir-fried noodles with fresh vegetables and soy sauce',
    prepTime: 20,
    ingredients: ['Egg noodles', 'Vegetables', 'Soy sauce', 'Garlic', 'Ginger', 'Oil', 'Green onions'],
    tags: ['veg', 'spicy'],
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    price: 320,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1633769486503-a2fca401c3d5?w=500&h=400&fit=crop',
    description: 'Marinated paneer cubes roasted in tandoor',
    prepTime: 35,
    ingredients: ['Paneer', 'Yogurt', 'Ginger-garlic paste', 'Spices', 'Lemon', 'Bell peppers', 'Onion'],
    tags: ['veg', 'healthy', 'popular'],
  },
  {
    id: 'biryani',
    name: 'Chicken Biryani',
    price: 320,
    category: 'main-course',
    image: 'https://images.unsplash.com/photo-1589302168068-964664feab30?w=500&h=400&fit=crop',
    description: 'Fragrant basmati rice with tender chicken',
    prepTime: 50,
    ingredients: ['Basmati rice', 'Chicken', 'Yogurt', 'Spices', 'Saffron', 'Ghee', 'Mint', 'Fried onions'],
    tags: ['non-veg', 'popular'],
  },
  {
    id: 'momo',
    name: 'Momos',
    price: 200,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b5?w=500&h=400&fit=crop',
    description: 'Steamed dumplings with meat and vegetable filling',
    prepTime: 25,
    ingredients: ['Flour', 'Chicken', 'Onion', 'Garlic', 'Ginger', 'Soy sauce', 'Salt', 'Water'],
    tags: ['non-veg', 'spicy'],
  },
  {
    id: 'iced-tea',
    name: 'Iced Tea',
    price: 80,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop',
    description: 'Refreshing chilled tea with lemon and mint',
    prepTime: 5,
    ingredients: ['Tea leaves', 'Lemon', 'Mint', 'Sugar', 'Ice', 'Water'],
    tags: ['veg', 'healthy'],
  },
  {
    id: 'lassi',
    name: 'Sweet Lassi',
    price: 120,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1553530666-ba2a8e36cd14?w=500&h=400&fit=crop',
    description: 'Traditional yogurt-based drink with rose flavoring',
    prepTime: 3,
    ingredients: ['Yogurt', 'Milk', 'Sugar', 'Rose water', 'Cardamom', 'Pistachio'],
    tags: ['veg', 'healthy'],
  },
];
