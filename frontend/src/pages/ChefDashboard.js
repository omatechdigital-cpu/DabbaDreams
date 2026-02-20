import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { API } from '../utils/api';
import { ChefHat, Menu, PackageCheck, Plus, Edit, Trash2, Power } from 'lucide-react';

const ChefDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [chefProfile, setChefProfile] = useState(null);
  const [dishes, setDishes] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddDish, setShowAddDish] = useState(false);

  useEffect(() => {
    fetchChefProfile();
  }, []);

  useEffect(() => {
    if (activeTab === 'menu') {
      fetchMenu();
    } else if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchChefProfile = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/chef/profile`);
      setChefProfile(response.data);
    } catch (error) {
      if (error.response?.status === 404) {
        // Chef hasn't applied yet
        navigate('/chef/apply');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchMenu = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/chef/menu`);
      setDishes(response.data);
    } catch (error) {
      console.error('Failed to fetch menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/chef/orders`);
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleOnlineStatus = async () => {
    try {
      await axios.patch(`${API}/chef/status?is_online=${!chefProfile.is_online}`);
      setChefProfile({ ...chefProfile, is_online: !chefProfile.is_online });
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const handleDeleteDish = async (dishId) => {
    if (!window.confirm('Are you sure you want to delete this dish?')) return;
    
    try {
      await axios.delete(`${API}/chef/menu/${dishId}`);
      fetchMenu();
    } catch (error) {
      alert('Failed to delete dish');
    }
  };

  if (loading && !chefProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!chefProfile) return null;

  // If chef is pending or declined
  if (chefProfile.status !== 'approved') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar title="Chef Dashboard" />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 text-center">
            {chefProfile.status === 'pending' && (
              <>
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="w-8 h-8 text-yellow-600" />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Application Under Review</h2>
                <p className="text-gray-600">
                  Your chef application is being reviewed by our admin team. You'll receive an email once it's approved.
                </p>
              </>
            )}
            {chefProfile.status === 'declined' && (
              <>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Application Declined</h2>
                <p className="text-gray-600 mb-6">
                  Unfortunately, your chef application was not approved. Please contact support for more information.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Chef Dashboard" />

      <div className="container mx-auto px-4 py-8">
        {/* Header Card */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 mb-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">{chefProfile.kitchen_name}</h2>
              <p className="text-green-100">{chefProfile.city}, {chefProfile.state}</p>
              <p className="text-sm text-green-100 mt-1">FSSAI: {chefProfile.fssai_number}</p>
            </div>
            <button
              onClick={handleToggleOnlineStatus}
              className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors ${
                chefProfile.is_online
                  ? 'bg-white text-green-600 hover:bg-green-50'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
              data-testid="toggle-status-button"
            >
              <Power className="w-5 h-5" />
              {chefProfile.is_online ? 'Online' : 'Offline'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white rounded-lg p-2 shadow-sm">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'profile'
                ? 'bg-green-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
            data-testid="tab-profile"
          >
            <ChefHat className="w-5 h-5 inline mr-2" />
            Profile
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'menu'
                ? 'bg-green-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
            data-testid="tab-menu"
          >
            <Menu className="w-5 h-5 inline mr-2" />
            My Menu
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'orders'
                ? 'bg-green-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
            data-testid="tab-orders"
          >
            <PackageCheck className="w-5 h-5 inline mr-2" />
            Orders
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-xl shadow-md p-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Kitchen Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kitchen Name</label>
                <p className="text-lg text-gray-900">{chefProfile.kitchen_name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">FSSAI Number</label>
                <p className="text-lg text-gray-900">{chefProfile.fssai_number}</p>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <p className="text-lg text-gray-900">{chefProfile.address}</p>
                <p className="text-gray-600">{chefProfile.city}, {chefProfile.state} - {chefProfile.pincode}</p>
              </div>
              {chefProfile.bio && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                  <p className="text-gray-900">{chefProfile.bio}</p>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  Approved
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Status</label>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  chefProfile.is_online ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {chefProfile.is_online ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Menu Tab */}
        {activeTab === 'menu' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">My Menu</h3>
              <button
                onClick={() => navigate('/chef/add-dish')}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium flex items-center gap-2"
                data-testid="add-dish-button"
              >
                <Plus className="w-5 h-5" />
                Add Dish
              </button>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
              </div>
            ) : dishes.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center shadow-md">
                <p className="text-gray-600">No dishes added yet. Start building your menu!</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dishes.map((dish) => (
                  <div
                    key={dish.id}
                    className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                    data-testid={`dish-${dish.id}`}
                  >
                    {dish.image_url && (
                      <div className="h-48 overflow-hidden">
                        <img 
                          src={dish.image_url} 
                          alt={dish.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{dish.name}</h4>
                      {dish.description && (
                        <p className="text-sm text-gray-600 mb-3">{dish.description}</p>
                      )}
                      <div className="mb-3">
                        <span className="text-2xl font-bold text-green-600">₹{dish.price}</span>
                      </div>
                      <div className="mb-3 flex flex-wrap gap-2">
                        {dish.meal_types.map((type) => (
                          <span key={type} className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">
                            {type.replace('_', ' ')}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDeleteDish(dish.id)}
                          className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium flex items-center justify-center gap-1"
                          data-testid={`delete-dish-${dish.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Incoming Orders</h3>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center shadow-md">
                <p className="text-gray-600">No orders yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-xl shadow-md p-6"
                    data-testid={`order-${order.id}`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-bold text-gray-900">Order #{order.order_number}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            order.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                            order.status === 'preparing' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>Customer: <span className="font-medium">{order.user_name}</span></p>
                          <p>Phone: <span className="font-medium">{order.user_phone}</span></p>
                          <p>Email: <span className="font-medium">{order.user_email}</span></p>
                          <p>Meal: <span className="font-medium">{order.meal_type.replace('_', ' ')}</span></p>
                          <p>Delivery Date: <span className="font-medium">{order.delivery_date}</span></p>
                          <p>Amount: <span className="font-medium text-lg text-gray-900">₹{order.final_amount.toFixed(2)}</span></p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChefDashboard;
