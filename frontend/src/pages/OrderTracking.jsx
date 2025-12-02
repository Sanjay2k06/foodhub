import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, Truck, Package, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const OrderTracking = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Order Placed', icon: CheckCircle2, time: '12:30 PM' },
    { label: 'Preparing', icon: Package, time: '12:35 PM' },
    { label: 'Out for Delivery', icon: Truck, time: '1:05 PM' },
    { label: 'Delivered', icon: CheckCircle2, time: '' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        return prev;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#f3e8df]">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#452829] text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Track Your Order</h1>
          <p className="text-[#f3e8df]">Order ID: #ORD-2025-1234</p>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-[#e8d1c5] mb-8">
            <CardContent className="p-8 bg-white">
              <div className="relative">
                {/* Progress Bar */}
                <div className="absolute top-8 left-0 right-0 h-1 bg-[#e8d1c5]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-[#452829]"
                  />
                </div>

                {/* Steps */}
                <div className="relative flex justify-between">
                  {steps.map((step, index) => {
                    const Icon = step.icon;
                    const isComplete = index <= currentStep;
                    const isCurrent = index === currentStep;

                    return (
                      <motion.div
                        key={index}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="flex flex-col items-center"
                      >
                        <motion.div
                          animate={{
                            scale: isCurrent ? [1, 1.2, 1] : 1,
                            backgroundColor: isComplete ? '#452829' : '#e8d1c5'
                          }}
                          transition={{
                            scale: {
                              repeat: isCurrent ? Infinity : 0,
                              duration: 1.5
                            }
                          }}
                          className={`w-16 h-16 rounded-full flex items-center justify-center ${
                            isComplete ? 'bg-[#452829]' : 'bg-[#e8d1c5]'
                          }`}
                        >
                          <Icon
                            className={`w-8 h-8 ${
                              isComplete ? 'text-white' : 'text-[#57595b]'
                            }`}
                          />
                        </motion.div>
                        <p
                          className={`mt-4 text-sm font-semibold ${
                            isComplete ? 'text-[#452829]' : 'text-[#57595b]'
                          }`}
                        >
                          {step.label}
                        </p>
                        {step.time && (
                          <p className="text-xs text-[#57595b] mt-1">{step.time}</p>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Delivery Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
        >
          <Card className="border-[#e8d1c5]">
            <CardContent className="p-6 bg-[#e8d1c5]">
              <div className="flex items-start gap-4">
                <div className="bg-[#452829] p-3 rounded-full">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#452829] mb-2">Delivery Partner</h3>
                  <p className="text-[#57595b] text-sm mb-1">Rajesh Kumar</p>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#57595b]" />
                    <span className="text-[#57595b] text-sm">+91 98765 43210</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#e8d1c5]">
            <CardContent className="p-6 bg-white">
              <div className="flex items-start gap-4">
                <div className="bg-[#452829] p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#452829] mb-2">Delivery Address</h3>
                  <p className="text-[#57595b] text-sm">
                    123, Main Street, Sector 5,
                    <br />
                    New Delhi - 110001
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="border-[#e8d1c5] mb-8">
            <CardContent className="p-0">
              <div className="h-64 bg-[#e8d1c5] flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2
                  }}
                >
                  <Truck className="w-24 h-24 text-[#452829]" />
                </motion.div>
                <p className="absolute bottom-4 text-[#57595b]">Live tracking coming soon</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex gap-4"
        >
          <Button
            onClick={() => navigate('/order-success')}
            className="flex-1 bg-[#452829] hover:bg-[#57595b] py-6"
          >
            View Order Details
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            className="flex-1 border-[#452829] text-[#452829] py-6"
          >
            Continue Shopping
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderTracking;
