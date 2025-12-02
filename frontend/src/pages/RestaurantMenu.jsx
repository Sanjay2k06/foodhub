import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Heart, Plus, Minus, ShoppingCart, MapPin } from 'lucide-react';
import { restaurants, menuItems } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { toast } from '../hooks/use-toast';

const RestaurantMenu = () => {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === id);
  const items = menuItems.filter((item) => item.restaurantId === id);
  const [cart, setCart] = useState({});
  const [favorites, setFavorites] = useState([]);

  if (!restaurant) {
    return <div className="min-h-screen bg-[#f3e8df] flex items-center justify-center">
      <p className="text-[#452829] text-xl">Restaurant not found</p>
    </div>;
  }

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const addToCart = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1
    }));
    toast({ title: 'Added to cart', description: `${item.name} added successfully` });
  };

  const removeFromCart = (itemId) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId]--;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const toggleFavorite = (itemId) => {
    setFavorites((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="min-h-screen bg-[#f3e8df]">
      {/* Restaurant Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#452829] text-white relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('${restaurant.image}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-start justify-between"
          >
            <div>
              <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
              <p className="text-[#f3e8df] mb-4">{restaurant.description}</p>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center">
                  <Star className="w-5 h-5 fill-yellow-500 text-yellow-500 mr-1" />
                  <span className="font-semibold">{restaurant.rating}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-1" />
                  <span>{restaurant.deliveryTime}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-1" />
                  <span>{restaurant.cuisine}</span>
                </div>
                <Badge className="bg-[#f3e8df] text-[#452829]">{restaurant.priceRange}</Badge>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Offer Banner */}
        {restaurant.offers && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white border-2 border-[#452829] rounded-lg p-4 mb-6 flex items-center justify-between"
          >
            <div className="flex items-center">
              <div className="bg-[#452829] text-white p-2 rounded-lg mr-4">
                <Badge className="bg-transparent text-white border-0">OFFER</Badge>
              </div>
              <span className="text-[#452829] font-semibold">{restaurant.offers}</span>
            </div>
            <Button variant="outline" className="border-[#452829] text-[#452829]">
              Apply
            </Button>
          </motion.div>
        )}

        {/* Menu Items by Category */}
        {Object.entries(groupedItems).map(([category, items], categoryIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + categoryIndex * 0.1 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-[#452829] mb-4 border-b-2 border-[#e8d1c5] pb-2">
              {category}
            </h2>
            <div className="space-y-4">
              {items.map((item, itemIndex) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: itemIndex * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="overflow-hidden border-[#e8d1c5] hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="md:w-48 h-48 overflow-hidden"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                        <div className="flex-1 p-4 bg-[#e8d1c5] relative">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {item.isVeg ? (
                                  <div className="w-5 h-5 border-2 border-green-600 flex items-center justify-center">
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
                                  </div>
                                ) : (
                                  <div className="w-5 h-5 border-2 border-red-600 flex items-center justify-center">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-600" />
                                  </div>
                                )}
                                <h3 className="text-lg font-bold text-[#452829]">{item.name}</h3>
                                {item.bestseller && (
                                  <Badge className="bg-yellow-500 text-white">Bestseller</Badge>
                                )}
                              </div>
                              <p className="text-[#57595b] text-sm mb-2">{item.description}</p>
                              <div className="flex items-center gap-4">
                                <span className="text-[#452829] font-bold text-lg">₹{item.price}</span>
                                <div className="flex items-center text-sm">
                                  <Star className="w-4 h-4 fill-yellow-500 text-yellow-500 mr-1" />
                                  <span className="text-[#57595b]">{item.rating}</span>
                                </div>
                              </div>
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => toggleFavorite(item.id)}
                              className="ml-4"
                            >
                              <Heart
                                className={`w-6 h-6 ${
                                  favorites.includes(item.id)
                                    ? 'fill-red-500 text-red-500'
                                    : 'text-[#57595b]'
                                }`}
                              />
                            </motion.button>
                          </div>
                          <div className="mt-4 flex items-center justify-between">
                            {cart[item.id] ? (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="flex items-center gap-3 bg-[#452829] rounded-lg p-2"
                              >
                                <motion.button
                                  whileHover={{ scale: 1.2 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => removeFromCart(item.id)}
                                  className="text-white"
                                >
                                  <Minus className="w-5 h-5" />
                                </motion.button>
                                <span className="text-white font-semibold w-8 text-center">
                                  {cart[item.id]}
                                </span>
                                <motion.button
                                  whileHover={{ scale: 1.2 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => addToCart(item)}
                                  className="text-white"
                                >
                                  <Plus className="w-5 h-5" />
                                </motion.button>
                              </motion.div>
                            ) : (
                              <Button
                                onClick={() => addToCart(item)}
                                className="bg-[#452829] hover:bg-[#57595b]"
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                Add to Cart
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Link to="/cart">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-[#452829] text-white p-4 rounded-full shadow-2xl flex items-center gap-3"
            >
              <ShoppingCart className="w-6 h-6" />
              <span className="font-semibold">{totalItems} items</span>
              <Badge className="bg-white text-[#452829]">
                ₹{Object.entries(cart).reduce(
                  (sum, [itemId, qty]) =>
                    sum + (menuItems.find((i) => i.id === itemId)?.price || 0) * qty,
                  0
                )}
              </Badge>
            </motion.div>
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default RestaurantMenu;
