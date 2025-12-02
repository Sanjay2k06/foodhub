import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Edit2, Save, Package, Heart, CreditCard, Bell } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
    address: '123, Main Street, Sector 5, New Delhi - 110001'
  });
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    offers: true,
    newsletter: false
  });

  const orders = [
    { id: '1234', date: '2025-07-15', total: 840, status: 'Delivered' },
    { id: '1233', date: '2025-07-10', total: 520, status: 'Delivered' },
    { id: '1232', date: '2025-07-05', total: 1200, status: 'Delivered' }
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
          <h1 className="text-4xl font-bold mb-2">My Profile</h1>
          <p className="text-[#f3e8df]">Manage your account settings</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-white border border-[#e8d1c5]">
            <TabsTrigger value="profile" className="data-[state=active]:bg-[#452829] data-[state=active]:text-white">
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-[#452829] data-[state=active]:text-white">
              <Package className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-[#452829] data-[state=active]:text-white">
              <Bell className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-[#e8d1c5]">
                <CardContent className="p-6 bg-[#e8d1c5]">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-[#452829]">Personal Information</h2>
                    <Button
                      onClick={() => setIsEditing(!isEditing)}
                      variant="outline"
                      className="border-[#452829] text-[#452829]"
                    >
                      {isEditing ? <Save className="w-4 h-4 mr-2" /> : <Edit2 className="w-4 h-4 mr-2" />}
                      {isEditing ? 'Save' : 'Edit'}
                    </Button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-[#452829]">Full Name</Label>
                      <div className="flex items-center mt-1">
                        <User className="w-5 h-5 text-[#57595b] mr-2" />
                        <Input
                          value={profile.name}
                          disabled={!isEditing}
                          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                          className="bg-white border-[#57595b]"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-[#452829]">Email</Label>
                      <div className="flex items-center mt-1">
                        <Mail className="w-5 h-5 text-[#57595b] mr-2" />
                        <Input
                          value={profile.email}
                          disabled={!isEditing}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                          className="bg-white border-[#57595b]"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-[#452829]">Phone</Label>
                      <div className="flex items-center mt-1">
                        <Phone className="w-5 h-5 text-[#57595b] mr-2" />
                        <Input
                          value={profile.phone}
                          disabled={!isEditing}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          className="bg-white border-[#57595b]"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-[#452829]">Address</Label>
                      <div className="flex items-center mt-1">
                        <MapPin className="w-5 h-5 text-[#57595b] mr-2" />
                        <Input
                          value={profile.address}
                          disabled={!isEditing}
                          onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                          className="bg-white border-[#57595b]"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {orders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="border-[#e8d1c5]">
                    <CardContent className="p-6 bg-white">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-[#452829] font-semibold">Order #{order.id}</p>
                          <p className="text-[#57595b] text-sm mt-1">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[#452829] font-bold text-lg">₹{order.total}</p>
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm mt-1">
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" className="flex-1 border-[#452829] text-[#452829]">
                          View Details
                        </Button>
                        <Button className="flex-1 bg-[#452829] hover:bg-[#57595b]">
                          Reorder
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-[#e8d1c5]">
                <CardContent className="p-6 bg-[#e8d1c5]">
                  <h2 className="text-2xl font-bold text-[#452829] mb-6">Notification Preferences</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                      <div>
                        <p className="font-semibold text-[#452829]">Order Updates</p>
                        <p className="text-[#57595b] text-sm">Get notified about your order status</p>
                      </div>
                      <Switch
                        checked={notifications.orderUpdates}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, orderUpdates: checked })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                      <div>
                        <p className="font-semibold text-[#452829]">Offers & Promotions</p>
                        <p className="text-[#57595b] text-sm">Receive special offers and discounts</p>
                      </div>
                      <Switch
                        checked={notifications.offers}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, offers: checked })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                      <div>
                        <p className="font-semibold text-[#452829]">Newsletter</p>
                        <p className="text-[#57595b] text-sm">Weekly newsletter with food tips</p>
                      </div>
                      <Switch
                        checked={notifications.newsletter}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, newsletter: checked })
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;
