// Mock data for restaurant food ordering app

export const restaurants = [
  {
    id: 'rest-1',
    name: 'The Spice Garden',
    image: 'https://images.unsplash.com/photo-1667388969250-1c7220bf3f37',
    cuisine: 'Indian',
    rating: 4.5,
    deliveryTime: '30-40 mins',
    priceRange: '₹₹',
    description: 'Authentic Indian cuisine with a modern twist',
    isVeg: false,
    offers: '50% off up to ₹100'
  },
  {
    id: 'rest-2',
    name: 'Dragon Wok',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4',
    cuisine: 'Chinese',
    rating: 4.2,
    deliveryTime: '25-35 mins',
    priceRange: '₹₹',
    description: 'Traditional Chinese flavors',
    isVeg: false,
    offers: '20% off on orders above ₹299'
  },
  {
    id: 'rest-3',
    name: 'Bella Italia',
    image: 'https://images.unsplash.com/photo-1729394405518-eaf2a0203aa7',
    cuisine: 'Italian',
    rating: 4.7,
    deliveryTime: '35-45 mins',
    priceRange: '₹₹₹',
    description: 'Classic Italian dining experience',
    isVeg: false,
    offers: 'Free delivery'
  },
  {
    id: 'rest-4',
    name: 'Burger Hub',
    image: 'https://images.unsplash.com/photo-1538333581680-29dd4752ddf2',
    cuisine: 'American',
    rating: 4.0,
    deliveryTime: '20-30 mins',
    priceRange: '₹',
    description: 'Juicy burgers and crispy fries',
    isVeg: false,
    offers: 'Buy 1 Get 1 Free'
  },
  {
    id: 'rest-5',
    name: 'Green Bites',
    image: 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg',
    cuisine: 'Healthy',
    rating: 4.6,
    deliveryTime: '25-35 mins',
    priceRange: '₹₹',
    description: 'Fresh salads and healthy bowls',
    isVeg: true,
    offers: '10% off'
  },
  {
    id: 'rest-6',
    name: 'Cafe Mocha',
    image: 'https://images.pexels.com/photos/827528/pexels-photo-827528.jpeg',
    cuisine: 'Cafe',
    rating: 4.4,
    deliveryTime: '15-25 mins',
    priceRange: '₹',
    description: 'Coffee and comfort food',
    isVeg: true,
    offers: 'Free coffee with meals'
  }
];

export const menuItems = [
  {
    id: 'item-1',
    restaurantId: 'rest-1',
    name: 'Butter Chicken',
    image: 'https://images.unsplash.com/photo-1550367363-ea12860cc124',
    category: 'Main Course',
    price: 320,
    description: 'Tender chicken in rich tomato gravy',
    isVeg: false,
    rating: 4.6,
    bestseller: true
  },
  {
    id: 'item-2',
    restaurantId: 'rest-1',
    name: 'Paneer Tikka',
    image: 'https://images.unsplash.com/photo-1651440204227-a9a5b9d19712',
    category: 'Appetizers',
    price: 240,
    description: 'Grilled cottage cheese with spices',
    isVeg: true,
    rating: 4.5,
    bestseller: false
  },
  {
    id: 'item-3',
    restaurantId: 'rest-4',
    name: 'Classic Burger',
    image: 'https://images.unsplash.com/photo-1502998070258-dc1338445ac2',
    category: 'Main Course',
    price: 180,
    description: 'Juicy beef patty with fresh veggies',
    isVeg: false,
    rating: 4.3,
    bestseller: true
  },
  {
    id: 'item-4',
    restaurantId: 'rest-5',
    name: 'Buddha Bowl',
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975',
    category: 'Main Course',
    price: 290,
    description: 'Quinoa, avocado, and fresh veggies',
    isVeg: true,
    rating: 4.7,
    bestseller: true
  },
  {
    id: 'item-5',
    restaurantId: 'rest-3',
    name: 'Margherita Pizza',
    image: 'https://images.unsplash.com/photo-1657196118354-f25f29fe636d',
    category: 'Main Course',
    price: 350,
    description: 'Fresh mozzarella and basil',
    isVeg: true,
    rating: 4.8,
    bestseller: true
  },
  {
    id: 'item-6',
    restaurantId: 'rest-5',
    name: 'Caesar Salad',
    image: 'https://images.unsplash.com/photo-1599021419847-d8a7a6aba5b4',
    category: 'Appetizers',
    price: 200,
    description: 'Crispy romaine with parmesan',
    isVeg: true,
    rating: 4.4,
    bestseller: false
  },
  {
    id: 'item-7',
    restaurantId: 'rest-2',
    name: 'Hakka Noodles',
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae',
    category: 'Main Course',
    price: 220,
    description: 'Stir-fried noodles with vegetables',
    isVeg: true,
    rating: 4.3,
    bestseller: false
  },
  {
    id: 'item-8',
    restaurantId: 'rest-6',
    name: 'Chocolate Donut',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b',
    category: 'Desserts',
    price: 80,
    description: 'Fresh glazed chocolate donut',
    isVeg: true,
    rating: 4.6,
    bestseller: true
  },
  {
    id: 'item-9',
    restaurantId: 'rest-6',
    name: 'Ice Cream Sundae',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307',
    category: 'Desserts',
    price: 120,
    description: 'Vanilla ice cream with toppings',
    isVeg: true,
    rating: 4.5,
    bestseller: false
  },
  {
    id: 'item-10',
    restaurantId: 'rest-3',
    name: 'Tiramisu',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb',
    category: 'Desserts',
    price: 180,
    description: 'Classic Italian coffee dessert',
    isVeg: true,
    rating: 4.9,
    bestseller: true
  }
];

export const offers = [
  {
    id: 'offer-1',
    title: '50% OFF',
    subtitle: 'On orders above ₹299',
    code: 'FEAST50',
    image: 'https://images.unsplash.com/photo-1710383934725-0895f9f20298',
    validTill: '2025-08-31',
    terms: 'Valid on first 3 orders'
  },
  {
    id: 'offer-2',
    title: 'FREE DELIVERY',
    subtitle: 'On all orders',
    code: 'FREEDEL',
    image: 'https://images.unsplash.com/photo-1706759755964-b0aa57a58c5a',
    validTill: '2025-08-15',
    terms: 'No minimum order value'
  },
  {
    id: 'offer-3',
    title: '₹150 OFF',
    subtitle: 'On orders above ₹500',
    code: 'SAVE150',
    image: 'https://images.unsplash.com/photo-1761207850834-69151e9bc810',
    validTill: '2025-09-30',
    terms: 'Valid once per user'
  }
];

export const categories = [
  { id: 'cat-1', name: 'Indian', icon: '🍛' },
  { id: 'cat-2', name: 'Chinese', icon: '🥡' },
  { id: 'cat-3', name: 'Italian', icon: '🍝' },
  { id: 'cat-4', name: 'American', icon: '🍔' },
  { id: 'cat-5', name: 'Healthy', icon: '🥗' },
  { id: 'cat-6', name: 'Desserts', icon: '🍰' },
  { id: 'cat-7', name: 'Beverages', icon: '☕' }
];

export const faqs = [
  {
    id: 'faq-1',
    question: 'What are your delivery hours?',
    answer: 'We deliver from 8 AM to 11 PM, 7 days a week.'
  },
  {
    id: 'faq-2',
    question: 'How can I track my order?',
    answer: 'You can track your order in real-time from the Order Tracking page.'
  },
  {
    id: 'faq-3',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit/debit cards, UPI, and cash on delivery.'
  },
  {
    id: 'faq-4',
    question: 'Can I cancel my order?',
    answer: 'Yes, you can cancel within 5 minutes of placing the order.'
  },
  {
    id: 'faq-5',
    question: 'Do you offer refunds?',
    answer: 'Yes, we offer full refunds for cancelled orders and quality issues.'
  }
];
