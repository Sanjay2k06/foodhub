import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Banknote, MapPin, User, Phone, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Textarea } from '../components/ui/textarea';

const Checkout = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    landmark: '',
    city: '',
    pincode: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [deliveryMode, setDeliveryMode] = useState('standard');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock order placement
    setTimeout(() => {
      navigate('/order-tracking');
    }, 1000);
  };

  const paymentMethods = [
    { id: 'card', label: 'Credit/Debit Card', Icon: CreditCard },
    { id: 'upi', label: 'UPI', Icon: Wallet },
    { id: 'cod', label: 'Cash on Delivery', Icon: Banknote }
  ];

  return (
    <div className="min-h-screen bg-[#f3e8df]">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#452829] text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Checkout</h1>
          <p className="text-[#f3e8df]">Complete your order</p>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit}>
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Delivery Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="border-[#e8d1c5]">
                  <CardContent className="p-6 bg-[#e8d1c5]">
                    <div className="flex items-center gap-2 mb-6">
                      <MapPin className="w-6 h-6 text-[#452829]" />
                      <h2 className="text-2xl font-bold text-[#452829]">Delivery Address</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-[#452829]">Full Name</Label>
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="mt-1 border-[#57595b]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-[#452829]">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="mt-1 border-[#57595b]"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="email" className="text-[#452829]">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="mt-1 border-[#57595b]"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="address" className="text-[#452829]">Address</Label>
                        <Textarea
                          id="address"
                          required
                          rows={3}
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="mt-1 border-[#57595b]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="city" className="text-[#452829]">City</Label>
                        <Input
                          id="city"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="mt-1 border-[#57595b]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="pincode" className="text-[#452829]">Pincode</Label>
                        <Input
                          id="pincode"
                          required
                          value={formData.pincode}
                          onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                          className="mt-1 border-[#57595b]"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Delivery Mode */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="border-[#e8d1c5]">
                  <CardContent className="p-6 bg-white">
                    <h2 className="text-2xl font-bold text-[#452829] mb-4">Delivery Mode</h2>
                    <RadioGroup value={deliveryMode} onValueChange={setDeliveryMode}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center space-x-2 border-2 border-[#e8d1c5] rounded-lg p-4 cursor-pointer hover:border-[#452829] transition-colors duration-300"
                      >
                        <RadioGroupItem value="standard" id="standard" />
                        <Label htmlFor="standard" className="flex-1 cursor-pointer text-[#452829]">
                          <div>
                            <p className="font-semibold">Standard Delivery</p>
                            <p className="text-sm text-[#57595b]">30-40 mins</p>
                          </div>
                        </Label>
                        <span className="text-[#452829] font-semibold">₹40</span>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center space-x-2 border-2 border-[#e8d1c5] rounded-lg p-4 cursor-pointer hover:border-[#452829] transition-colors duration-300 mt-3"
                      >
                        <RadioGroupItem value="express" id="express" />
                        <Label htmlFor="express" className="flex-1 cursor-pointer text-[#452829]">
                          <div>
                            <p className="font-semibold">Express Delivery</p>
                            <p className="text-sm text-[#57595b]">15-20 mins</p>
                          </div>
                        </Label>
                        <span className="text-[#452829] font-semibold">₹80</span>
                      </motion.div>
                    </RadioGroup>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="border-[#e8d1c5]">
                  <CardContent className="p-6 bg-[#e8d1c5]">
                    <h2 className="text-2xl font-bold text-[#452829] mb-4">Payment Method</h2>
                    <div className="space-y-3">
                      {paymentMethods.map(({ id, label, Icon }) => (
                        <motion.div
                          key={id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setPaymentMethod(id)}
                          className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                            paymentMethod === id
                              ? 'border-[#452829] bg-white'
                              : 'border-[#57595b] bg-white hover:border-[#452829]'
                          }`}
                        >
                          <Icon className="w-6 h-6 text-[#452829]" />
                          <span className="flex-1 font-semibold text-[#452829]">{label}</span>
                          <div
                            className={`w-5 h-5 rounded-full border-2 ${
                              paymentMethod === id ? 'border-[#452829] bg-[#452829]' : 'border-[#57595b]'
                            }`}
                          >
                            {paymentMethod === id && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-full h-full rounded-full bg-white scale-50"
                              />
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Order Summary */}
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
                        <span>₹750</span>
                      </div>
                      <div className="flex justify-between text-[#57595b]">
                        <span>Delivery</span>
                        <span>₹{deliveryMode === 'standard' ? 40 : 80}</span>
                      </div>
                      <div className="flex justify-between text-[#57595b]">
                        <span>Taxes</span>
                        <span>₹50</span>
                      </div>
                      <div className="border-t border-[#e8d1c5] pt-4 flex justify-between text-[#452829] font-bold text-xl">
                        <span>Total</span>
                        <span>₹{deliveryMode === 'standard' ? 840 : 880}</span>
                      </div>
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-6">
                      <Button
                        type="submit"
                        className="w-full bg-[#452829] hover:bg-[#57595b] py-6 text-lg"
                      >
                        Place Order
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
