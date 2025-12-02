import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, Tag, ArrowRight } from 'lucide-react';
import { menuItems } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';

const Cart = () => {
  const navigate = useNavigate();
  // Mock cart data (in real app, this would come from context/state management)
  const [cart, setCart] = useState({
    'item-1': 2,
    'item-3': 1,
    'item-5': 1
  });
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const cartItems = Object.entries(cart).map(([itemId, quantity]) => ({
    ...menuItems.find((item) => item.id === itemId),
    quantity
  }));

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 40;
  const discount = appliedCoupon ? 50 : 0;
  const total = subtotal + deliveryFee - discount;

  const updateQuantity = (itemId, delta) => {
    setCart((prev) => {
      const newCart = { ...prev };
      const newQty = (newCart[itemId] || 0) + delta;
      if (newQty <= 0) {
        delete newCart[itemId];
      } else {
        newCart[itemId] = newQty;
      }
      return newCart;
    });
  };

  const removeItem = (itemId) => {
    setCart((prev) => {
      const newCart = { ...prev };
      delete newCart[itemId];
      return newCart;
    });
  };

  const applyCoupon = () => {
    if (couponCode === 'FEAST50') {
      setAppliedCoupon({ code: couponCode, discount: 50 });
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#f3e8df] flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <ShoppingBag className="w-24 h-24 text-[#57595b] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#452829] mb-2">Your cart is empty</h2>
          <p className="text-[#57595b] mb-6">Add some delicious items to get started</p>
          <Link to="/restaurants">
            <Button className="bg-[#452829] hover:bg-[#57595b]">
              Browse Restaurants
            </Button>
          </Link>
        </motion.div>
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
          <h1 className="text-4xl font-bold mb-2">Your Cart</h1>
          <p className="text-[#f3e8df]">{cartItems.length} items in your cart</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden border-[#e8d1c5]">
                    <CardContent className="p-0">
                      <div className="flex items-center bg-[#e8d1c5]">
                        <motion.img
                          whileHover={{ scale: 1.1 }}
                          src={item.image}
                          alt={item.name}
                          className="w-32 h-32 object-cover"
                        />
                        <div className="flex-1 p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-lg font-bold text-[#452829] mb-1">{item.name}</h3>
                              <p className="text-[#57595b] text-sm mb-2">{item.description}</p>
                              <span className="text-[#452829] font-bold text-lg">₹{item.price}</span>
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => removeItem(item.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-5 h-5" />
                            </motion.button>
                          </div>
                          <div className="mt-4 flex items-center gap-3 bg-[#452829] rounded-lg p-2 w-fit">
                            <motion.button
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-white"
                            >
                              <Minus className="w-5 h-5" />
                            </motion.button>
                            <span className="text-white font-semibold w-8 text-center">
                              {item.quantity}
                            </span>
                            <motion.button
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-white"
                            >
                              <Plus className="w-5 h-5" />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Coupon Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-[#e8d1c5]">
                <CardContent className="p-4 bg-white">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-5 h-5 text-[#452829]" />
                    <h3 className="font-semibold text-[#452829]">Apply Coupon</h3>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="border-[#e8d1c5]"
                    />
                    <Button
                      onClick={applyCoupon}
                      className="bg-[#452829] hover:bg-[#57595b]"
                    >
                      Apply
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-3 p-2 bg-green-100 text-green-800 rounded-lg text-sm"
                    >
                      Coupon {appliedCoupon.code} applied! You saved ₹{appliedCoupon.discount}
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Price Summary */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-24"
            >
              <Card className="border-[#e8d1c5]">
                <CardContent className="p-6 bg-white">
                  <h2 className="text-2xl font-bold text-[#452829] mb-6">Order Summary</h2>
                  <div className="space-y-4">
                    <div className="flex justify-between text-[#57595b]">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#57595b]">
                      <span>Delivery Fee</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                    {discount > 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-between text-green-600"
                      >
                        <span>Discount</span>
                        <span>-₹{discount}</span>
                      </motion.div>
                    )}
                    <div className="border-t border-[#e8d1c5] pt-4 flex justify-between text-[#452829] font-bold text-xl">
                      <span>Total</span>
                      <span>₹{total}</span>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6"
                  >
                    <Button
                      onClick={() => navigate('/checkout')}
                      className="w-full bg-[#452829] hover:bg-[#57595b] py-6 text-lg"
                    >
                      Proceed to Checkout
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                  <div className="mt-4 text-center">
                    <Link to="/restaurants" className="text-[#452829] hover:underline text-sm">
                      Continue Shopping
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
