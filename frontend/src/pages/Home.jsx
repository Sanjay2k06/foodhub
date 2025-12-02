import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star, Clock, ChevronRight, TrendingUp } from 'lucide-react';
import { restaurants, offers, categories } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-[#f3e8df]">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(69, 40, 41, 0.7), rgba(69, 40, 41, 0.7)), url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')`
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-6"
          >
            Delicious Food,
            <br />
            <span className="text-[#f3e8df]">Delivered Fast</span>
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl mb-8 text-center max-w-2xl"
          >
            Order from the best restaurants near you
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="w-full max-w-3xl bg-white rounded-full shadow-2xl p-2 flex items-center"
          >
            <MapPin className="ml-4 text-[#452829] w-5 h-5" />
            <Input
              type="text"
              placeholder="Enter your delivery address"
              className="flex-1 border-none focus:ring-0 text-[#452829]"
            />
            <Button className="rounded-full bg-[#452829] hover:bg-[#57595b] px-8">
              <Search className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Search and Categories */}
      <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <div className="flex items-center mb-4">
            <Search className="text-[#57595b] w-5 h-5 mr-2" />
            <Input
              type="text"
              placeholder="Search for restaurants, cuisines or dishes"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 border-[#e8d1c5] focus:border-[#452829]"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.9 + index * 0.05 }}
              >
                <Badge
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  className={`cursor-pointer px-4 py-2 text-sm rounded-full transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-[#452829] text-white'
                      : 'border-[#452829] text-[#452829] hover:bg-[#e8d1c5]'
                  }`}
                  onClick={() => setSelectedCategory(category.id === selectedCategory ? null : category.id)}
                >
                  {category.name}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Offers Slider */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-[#452829] mb-6"
        >
          Special Offers
        </motion.h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {offers.map((offer) => (
            <motion.div key={offer.id} variants={itemVariants}>
              <Card className="overflow-hidden cursor-pointer group border-[#e8d1c5]">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className="h-40 bg-cover bg-center relative"
                    style={{ backgroundImage: `url('${offer.image}')` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#452829] to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-2xl font-bold">{offer.title}</h3>
                      <p className="text-sm">{offer.subtitle}</p>
                    </div>
                  </div>
                  <CardContent className="p-4 bg-[#e8d1c5]">
                    <div className="flex justify-between items-center">
                      <span className="text-[#452829] font-semibold">Code: {offer.code}</span>
                      <ChevronRight className="w-5 h-5 text-[#452829] group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </CardContent>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Featured Restaurants */}
      <section className="max-w-7xl mx-auto px-4 mt-12 pb-12">
        <div className="flex items-center justify-between mb-6">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#452829]"
          >
            Featured Restaurants
          </motion.h2>
          <Link to="/restaurants">
            <motion.div whileHover={{ x: 5 }}>
              <Button variant="link" className="text-[#452829]">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </motion.div>
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {restaurants.map((restaurant, index) => (
            <motion.div
              key={restaurant.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Link to={`/restaurant/${restaurant.id}`}>
                <Card className="overflow-hidden border-[#e8d1c5] hover:shadow-2xl transition-shadow duration-300">
                  <div className="relative h-48">
                    <img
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
                    {restaurant.isVeg && (
                      <div className="absolute top-4 right-4 w-6 h-6 border-2 border-green-600 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-green-600" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4 bg-[#e8d1c5]">
                    <h3 className="text-xl font-bold text-[#452829] mb-1">{restaurant.name}</h3>
                    <p className="text-[#57595b] text-sm mb-2">{restaurant.cuisine}</p>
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
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
