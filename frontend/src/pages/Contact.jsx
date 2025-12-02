import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { toast } from '../hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({ title: 'Message sent!', description: 'We will get back to you soon.' });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      info: '+91 1800 123 4567',
      subtitle: 'Mon-Sun 8AM-11PM'
    },
    {
      icon: Mail,
      title: 'Email',
      info: 'support@foodhub.com',
      subtitle: 'We reply within 24 hours'
    },
    {
      icon: MapPin,
      title: 'Address',
      info: '123 Food Street, Delhi',
      subtitle: 'Visit our office'
    }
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
          <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
          <p className="text-[#f3e8df]">We'd love to hear from you</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="border-[#e8d1c5] h-full">
                  <CardContent className="p-6 bg-[#e8d1c5] text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="bg-[#452829] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="font-bold text-[#452829] text-lg mb-2">{item.title}</h3>
                    <p className="text-[#452829] font-semibold mb-1">{item.info}</p>
                    <p className="text-[#57595b] text-sm">{item.subtitle}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-[#e8d1c5]">
              <CardContent className="p-8 bg-white">
                <div className="flex items-center gap-2 mb-6">
                  <MessageCircle className="w-6 h-6 text-[#452829]" />
                  <h2 className="text-2xl font-bold text-[#452829]">Send us a Message</h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-[#452829]">Your Name</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-1 border-[#e8d1c5]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-[#452829]">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1 border-[#e8d1c5]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-[#452829]">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-1 border-[#e8d1c5]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-[#452829]">Message</Label>
                    <Textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="mt-1 border-[#e8d1c5]"
                    />
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full bg-[#452829] hover:bg-[#57595b] py-6">
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-[#e8d1c5] h-full">
              <CardContent className="p-0">
                <div className="h-full min-h-[500px] bg-[#e8d1c5] flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="w-24 h-24 text-[#452829] mx-auto mb-4" />
                    <p className="text-[#57595b]">Map integration coming soon</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
