import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Download, RefreshCw, Home } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    setTimeout(() => setShowConfetti(false), 3000);
  }, []);

  // Confetti particles
  const confettiColors = ['#452829', '#57595b', '#e8d1c5', '#f3e8df'];
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)]
  }));

  return (
    <div className="min-h-screen bg-[#f3e8df] relative overflow-hidden">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              initial={{ y: -20, x: `${particle.x}vw`, opacity: 1, rotate: 0 }}
              animate={{
                y: '100vh',
                rotate: 360,
                opacity: [1, 1, 0]
              }}
              transition={{
                duration: 2 + Math.random(),
                delay: particle.delay,
                ease: 'linear'
              }}
              className="absolute w-3 h-3 rounded-full"
              style={{ backgroundColor: particle.color }}
            />
          ))}
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 py-16">
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-green-500 rounded-full p-8">
            <CheckCircle className="w-24 h-24 text-white" />
          </div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-[#452829] mb-4">Order Placed Successfully!</h1>
          <p className="text-[#57595b] text-lg mb-2">Thank you for your order</p>
          <p className="text-[#57595b]">Order ID: <span className="font-semibold">#ORD-2025-1234</span></p>
        </motion.div>

        {/* Order Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-[#e8d1c5] mb-6">
            <CardContent className="p-6 bg-white">
              <h2 className="text-xl font-bold text-[#452829] mb-4">Order Summary</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-[#57595b]">
                  <span>Estimated Delivery</span>
                  <span className="font-semibold text-[#452829]">30-40 mins</span>
                </div>
                <div className="flex justify-between text-[#57595b]">
                  <span>Delivery Address</span>
                  <span className="text-right font-semibold text-[#452829]">123, Main Street</span>
                </div>
                <div className="flex justify-between text-[#57595b]">
                  <span>Payment Method</span>
                  <span className="font-semibold text-[#452829]">UPI</span>
                </div>
                <div className="border-t border-[#e8d1c5] pt-3 flex justify-between">
                  <span className="text-[#57595b]">Total Amount</span>
                  <span className="text-2xl font-bold text-[#452829]">₹840</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => navigate('/order-tracking')}
              className="w-full bg-[#452829] hover:bg-[#57595b] py-6"
            >
              Track Order
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              className="w-full border-[#452829] text-[#452829] py-6"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Invoice
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              onClick={() => navigate('/restaurants')}
              className="w-full border-[#452829] text-[#452829] py-6"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Order Again
            </Button>
          </motion.div>
        </motion.div>

        {/* Home Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-center mt-8"
        >
          <Button
            variant="link"
            onClick={() => navigate('/')}
            className="text-[#452829]"
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderSuccess;
