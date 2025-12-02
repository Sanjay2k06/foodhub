import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Clock, Filter, SlidersHorizontal } from 'lucide-react';
import { restaurants } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Badge } from '../components/ui/badge';

const RestaurantList = () => {
  const [sortBy, setSortBy] = useState('rating');
  const [filterVeg, setFilterVeg] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredRestaurants = restaurants
    .filter((r) => !filterVeg || r.isVeg)
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'deliveryTime') return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#f3e8df]">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#452829] text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">All Restaurants</h1>
          <p className="text-[#f3e8df]">Discover amazing food near you</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters Bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-md p-4 mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="border-[#452829] text-[#452829]"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
              </Button>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Badge
                  variant={filterVeg ? 'default' : 'outline'}
                  className={`cursor-pointer px-4 py-2 ${
                    filterVeg ? 'bg-green-600' : 'border-green-600 text-green-600'
                  }`}
                  onClick={() => setFilterVeg(!filterVeg)}
                >
                  Veg Only
                </Badge>
              </motion.div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#57595b] text-sm">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40 border-[#e8d1c5]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="deliveryTime">Delivery Time</SelectItem>
                  <SelectItem value="relevance">Relevance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-4 pt-4 border-t border-[#e8d1c5]"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Badge variant="outline" className="cursor-pointer border-[#452829] text-[#452829] py-2 justify-center">
                    Fast Delivery
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer border-[#452829] text-[#452829] py-2 justify-center">
                    Top Rated
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer border-[#452829] text-[#452829] py-2 justify-center">
                    Offers Available
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer border-[#452829] text-[#452829] py-2 justify-center">
                    Pure Veg
                  </Badge>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[#57595b] mb-4"
        >
          {filteredRestaurants.length} restaurants found
        </motion.p>

        {/* Restaurant Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredRestaurants.map((restaurant, index) => (
            <motion.div
              key={restaurant.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Link to={`/restaurant/${restaurant.id}`}>
                <Card className="overflow-hidden border-[#e8d1c5] hover:shadow-2xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover"
                    />
                    {restaurant.offers && (
                      <motion.div
                        initial={{ x: -100 }}
                        animate={{ x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="absolute top-4 left-0 bg-[#452829] text-white px-3 py-1 rounded-r-full text-sm"
                      >
                        {restaurant.offers}
                      </motion.div>
                    )}
                  </div>
                  <CardContent className="p-4 bg-[#e8d1c5]">
                    <h3 className="text-xl font-bold text-[#452829] mb-1">{restaurant.name}</h3>
                    <p className="text-[#57595b] text-sm mb-3">{restaurant.cuisine}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-[#57595b]">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500 mr-1" />
                        <span className="font-semibold">{restaurant.rating}</span>
                      </div>
                      <div className="flex items-center text-[#57595b]">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{restaurant.deliveryTime}</span>
                      </div>
                      <span className="text-[#452829] font-semibold">{restaurant.priceRange}</span>
                    </div>
                    <Button className="w-full mt-4 bg-[#452829] hover:bg-[#57595b]">
                      View Menu
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default RestaurantList;
