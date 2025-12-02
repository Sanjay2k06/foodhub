import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { menuItems, restaurants } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Favorites = () => {
  // Mock favorites data
  const [favorites, setFavorites] = useState(['item-1', 'item-4', 'item-5', 'item-10']);

  const favoriteItems = menuItems.filter((item) => favorites.includes(item.id));

  const removeFavorite = (itemId) => {
    setFavorites((prev) => prev.filter((id) => id !== itemId));
  };

  if (favoriteItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#f3e8df]">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-[#452829] text-white py-12"
        >
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">Your Favorites</h1>
            <p className="text-[#f3e8df]">Save your favorite dishes here</p>
          </div>
        </motion.div>
        <div className="flex items-center justify-center py-24">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <Heart className="w-24 h-24 text-[#57595b] mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-[#452829] mb-2">No favorites yet</h2>
            <p className="text-[#57595b] mb-6">Start adding your favorite dishes</p>
            <Link to="/restaurants">
              <Button className="bg-[#452829] hover:bg-[#57595b]">Browse Restaurants</Button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3e8df]">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#452829] text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Your Favorites</h1>
          <p className="text-[#f3e8df]">{favoriteItems.length} items saved</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {favoriteItems.map((item, index) => {
              const restaurant = restaurants.find((r) => r.id === item.restaurantId);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, x: -100 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <Card className="overflow-hidden border-[#e8d1c5] hover:shadow-2xl transition-all duration-300">
                    <div className="relative h-48 overflow-hidden group">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeFavorite(item.id)}
                        className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg"
                      >
                        <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                      </motion.button>
                    </div>
                    <CardContent className="p-4 bg-[#e8d1c5]">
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
                      </div>
                      {restaurant && (
                        <p className="text-[#57595b] text-sm mb-2">{restaurant.name}</p>
                      )}
                      <p className="text-[#57595b] text-sm mb-3">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[#452829] font-bold text-lg">₹{item.price}</span>
                        <Button className="bg-[#452829] hover:bg-[#57595b]">
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Favorites;
