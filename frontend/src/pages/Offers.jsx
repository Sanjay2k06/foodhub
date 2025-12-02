import React from 'react';
import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { offers } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useState } from 'react';

const Offers = () => {
  const [copiedCode, setCopiedCode] = useState(null);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f3e8df]">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#452829] text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Special Offers</h1>
          <p className="text-[#f3e8df]">Save more on your favorite meals</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Featured Offers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
            >
              <Card className="overflow-hidden border-[#e8d1c5] hover:shadow-2xl transition-all duration-300">
                <div
                  className="h-48 bg-cover bg-center relative"
                  style={{
                    backgroundImage: `linear-gradient(rgba(69, 40, 41, 0.6), rgba(69, 40, 41, 0.6)), url('${offer.image}')`
                  }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <motion.h2
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                      className="text-5xl font-bold mb-2"
                    >
                      {offer.title}
                    </motion.h2>
                    <p className="text-xl">{offer.subtitle}</p>
                  </div>
                </div>
                <CardContent className="p-6 bg-[#e8d1c5]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#452829] text-white px-3 py-1 text-sm">
                        {offer.code}
                      </Badge>
                    </div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyCode(offer.code)}
                        className="border-[#452829] text-[#452829]"
                      >
                        {copiedCode === offer.code ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </motion.div>
                  </div>
                  <div className="space-y-2 text-sm text-[#57595b]">
                    <p>
                      <span className="font-semibold text-[#452829]">Valid till:</span>{' '}
                      {new Date(offer.validTill).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </p>
                    <p>
                      <span className="font-semibold text-[#452829]">Terms:</span> {offer.terms}
                    </p>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-4"
                  >
                    <Button className="w-full bg-[#452829] hover:bg-[#57595b]">
                      Apply Now
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* How to Use */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <Card className="border-[#e8d1c5]">
            <CardContent className="p-8 bg-white">
              <h2 className="text-2xl font-bold text-[#452829] mb-6">How to Use Offers</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-center"
                >
                  <div className="bg-[#452829] text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <h3 className="font-semibold text-[#452829] mb-2">Choose Your Offer</h3>
                  <p className="text-[#57595b] text-sm">
                    Browse through available offers and select the one that suits you best
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <div className="bg-[#452829] text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <h3 className="font-semibold text-[#452829] mb-2">Copy the Code</h3>
                  <p className="text-[#57595b] text-sm">
                    Click the copy button to save the coupon code to your clipboard
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="bg-[#452829] text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <h3 className="font-semibold text-[#452829] mb-2">Apply at Checkout</h3>
                  <p className="text-[#57595b] text-sm">
                    Paste the code during checkout to get instant discount on your order
                  </p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Offers;
