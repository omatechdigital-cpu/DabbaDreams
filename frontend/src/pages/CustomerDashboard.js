import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { API } from '../utils/api';
import { Coffee, Sun, Sandwich, Moon, ChefHat, Calendar, CreditCard, PackageCheck } from 'lucide-react';

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('browse');
  const [selectedMealType, setSelectedMealType] = useState('breakfast');
  const [chefs, setChefs] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [freeTrialStatus, setFreeTrialStatus] = useState({});
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const mealTypes = [
    { value: 'breakfast', label: 'Breakfast', icon: <Coffee className="w-5 h-5" />, time: '6-10 AM' },
    { value: 'lunch', label: 'Lunch', icon: <Sun className="w-5 h-5" />, time: '11 AM-2 PM' },
    { value: 'evening_snacks', label: 'Evening Snacks', icon: <Sandwich className="w-5 h-5" />, time: '3-6 PM' },
    { value: 'dinner', label: 'Dinner', icon: <Moon className="w-5 h-5" />, time: '6:30-10 PM' }
  ];

  useEffect(() => {
    fetchFreeTrialStatus();
    if (activeTab === 'browse') {
      fetchChefs();
    } else if (activeTab === 'subscriptions') {
      fetchSubscriptions();
    } else if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab, selectedMealType]);

  const fetchFreeTrialStatus = async () => {
    try {
      const response = await axios.get(`${API}/customer/free-trials`);
      setFreeTrialStatus(response.data);
    } catch (error) {
      console.error('Failed to fetch free trial status:', error);
    }
  };

  const fetchChefs = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/meals/${selectedMealType}/chefs`);
      setChefs(response.data);
    } catch (error) {
      console.error('Failed to fetch chefs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSubscriptions = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/customer/subscriptions`);
      setSubscriptions(response.data);
    } catch (error) {
      console.error('Failed to fetch subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/customer/orders`);
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = (chefId) => {
    const isFreeTrialAvailable = freeTrialStatus[selectedMealType] === 'available';
    navigate('/customer/subscribe', { 
      state: { 
        chefId, 
        mealType: selectedMealType,
        isFreeTrialAvailable 
      } 
    });
  };

  const handleCancelSubscription = async (subscriptionId) => {
    if (!window.confirm('Are you sure you want to cancel this subscription?')) return;
    
    try {
      await axios.delete(`${API}/customer/subscriptions/${subscriptionId}`);
      fetchSubscriptions();
    } catch (error) {
      alert(error.response?.data?.detail || 'Failed to cancel subscription');
    }
  };

  const handlePayForSubscriptions = () => {
    const paidSubs = subscriptions.filter(
      sub => !sub.is_free_trial && sub.status === 'editable'
    );
    if (paidSubs.length === 0) {
      alert('No subscriptions to pay for');
      return;
    }
    navigate('/customer/payment', { state: { subscriptions: paidSubs } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Customer Dashboard" />

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white rounded-lg p-2 shadow-sm">
          <button
            onClick={() => setActiveTab('browse')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'browse'
                ? 'bg-orange-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
            data-testid="tab-browse"
          >
            <ChefHat className="w-5 h-5 inline mr-2" />
            Browse Meals
          </button>
          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'subscriptions'
                ? 'bg-orange-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
            data-testid="tab-subscriptions"
          >
            <Calendar className="w-5 h-5 inline mr-2" />
            My Plan
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'orders'
                ? 'bg-orange-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
            data-testid="tab-orders"
          >
            <PackageCheck className="w-5 h-5 inline mr-2" />
            Orders
          </button>
        </div>

        {/* Browse Tab */}
        {activeTab === 'browse' && (
          <div>
            {/* Free Trial Status */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 mb-6 text-white shadow-lg">
              <h2 className="text-2xl font-bold mb-4">Free Trial Status</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {mealTypes.map((meal) => (
                  <div key={meal.value} className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
                    <div className="mb-2">{meal.icon}</div>
                    <div className="font-semibold text-sm">{meal.label}</div>
                    <div className="text-xs mt-1">
                      {freeTrialStatus[meal.value] === 'available' ? '✓ Available' : '✗ Used'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Meal Type Selector */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {mealTypes.map((meal) => (
                <button
                  key={meal.value}
                  onClick={() => setSelectedMealType(meal.value)}
                  className={`p-4 rounded-xl shadow-md transition-all ${
                    selectedMealType === meal.value
                      ? 'bg-orange-600 text-white ring-4 ring-orange-200'
                      : 'bg-white text-gray-700 hover:shadow-lg'
                  }`}
                  data-testid={`meal-type-${meal.value}`}
                >
                  <div className="flex flex-col items-center gap-2">
                    {meal.icon}
                    <span className="font-semibold">{meal.label}</span>
                    <span className="text-xs opacity-75">{meal.time}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Chefs List */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                Available Chefs for {mealTypes.find(m => m.value === selectedMealType)?.label}
              </h3>
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
                </div>
              ) : chefs.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center shadow-md">
                  <p className="text-gray-600">No chefs available for this meal type at the moment.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {chefs.map((chef) => (
                    <div
                      key={chef.id}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                      data-testid={`chef-card-${chef.id}`}
                    >
                      <div className="h-48 bg-gradient-to-r from-orange-400 to-orange-600 flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="text-5xl mb-2">👨‍🍳</div>
                          <p className="text-xs opacity-90">FSSAI Verified</p>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-lg font-bold text-gray-900">{chef.kitchen_name}</h4>
                            <p className="text-sm text-gray-600">{chef.city}, {chef.state}</p>
                          </div>
                          <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                            Online
                          </div>
                        </div>
                        {chef.bio && <p className="text-sm text-gray-600 mb-4 line-clamp-2">{chef.bio}</p>}
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">FSSAI: {chef.fssai_number}</span>
                          <button
                            onClick={() => handleSubscribe(chef.id)}
                            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-medium"
                            data-testid={`subscribe-button-${chef.id}`}
                          >
                            Subscribe
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Subscriptions Tab */}
        {activeTab === 'subscriptions' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">My Subscriptions</h3>
              {subscriptions.some(sub => !sub.is_free_trial && sub.status === 'editable') && (
                <button
                  onClick={handlePayForSubscriptions}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium flex items-center gap-2"
                  data-testid="pay-now-button"
                >
                  <CreditCard className="w-5 h-5" />
                  Pay Now
                </button>
              )}
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
              </div>
            ) : subscriptions.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center shadow-md">
                <p className="text-gray-600">No subscriptions yet. Browse meals to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {subscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                    data-testid={`subscription-${sub.id}`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-bold text-gray-900">{sub.kitchen_name}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            sub.status === 'editable' ? 'bg-blue-100 text-blue-700' :
                            sub.status === 'locked' ? 'bg-yellow-100 text-yellow-700' :
                            sub.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {sub.status}
                          </span>
                          {sub.is_free_trial && (
                            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                              Free Trial
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>Meal: <span className="font-medium">{sub.meal_type.replace('_', ' ')}</span></p>
                          <p>Delivery Date: <span className="font-medium">{sub.delivery_date}</span></p>
                          <p>Price: <span className="font-medium">₹{sub.price}</span></p>
                        </div>
                      </div>
                      {sub.status === 'editable' && (
                        <button
                          onClick={() => handleCancelSubscription(sub.id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium"
                          data-testid={`cancel-button-${sub.id}`}
                        >
                          Cancel
                        </button>
                      )}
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
            <h3 className="text-2xl font-bold mb-6 text-gray-900">My Orders</h3>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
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
                            order.status === 'delivered' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>Kitchen: <span className="font-medium">{order.kitchen_name}</span></p>
                          <p>Meal: <span className="font-medium">{order.meal_type.replace('_', ' ')}</span></p>
                          <p>Delivery Date: <span className="font-medium">{order.delivery_date}</span></p>
                          <p>Total: <span className="font-medium text-lg text-gray-900">₹{order.final_amount.toFixed(2)}</span></p>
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

export default CustomerDashboard;
