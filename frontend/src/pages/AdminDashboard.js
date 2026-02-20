import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { API } from '../utils/api';
import { Users, ChefHat, PackageCheck, CheckCircle, XCircle, Trash2, Edit } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [chefApplications, setChefApplications] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingKitchen, setEditingKitchen] = useState(null);
  const [newKitchenName, setNewKitchenName] = useState('');

  useEffect(() => {
    if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'chefs') {
      fetchChefApplications();
    } else if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/admin/users`);
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchChefApplications = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/admin/chef-applications`);
      setChefApplications(response.data);
    } catch (error) {
      console.error('Failed to fetch chef applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/admin/orders`);
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await axios.delete(`${API}/admin/users/${userId}`);
      fetchUsers();
    } catch (error) {
      alert('Failed to delete user');
    }
  };

  const handleApproveChef = async (chefId) => {
    try {
      await axios.patch(`${API}/admin/chefs/${chefId}/approve`);
      fetchChefApplications();
      alert('Chef approved successfully!');
    } catch (error) {
      alert('Failed to approve chef');
    }
  };

  const handleDeclineChef = async (chefId) => {
    if (!window.confirm('Are you sure you want to decline this chef application?')) return;
    
    try {
      await axios.patch(`${API}/admin/chefs/${chefId}/decline`);
      fetchChefApplications();
    } catch (error) {
      alert('Failed to decline chef');
    }
  };

  const handleDeleteChef = async (chefId) => {
    if (!window.confirm('This will allow the chef to re-register. Continue?')) return;
    
    try {
      await axios.delete(`${API}/admin/chefs/${chefId}`);
      fetchChefApplications();
    } catch (error) {
      alert('Failed to delete chef');
    }
  };

  const handleUpdateKitchenName = async (chefId) => {
    if (!newKitchenName.trim()) return;
    
    try {
      await axios.patch(`${API}/admin/chefs/${chefId}/kitchen-name?kitchen_name=${encodeURIComponent(newKitchenName)}`);
      setEditingKitchen(null);
      setNewKitchenName('');
      fetchChefApplications();
    } catch (error) {
      alert('Failed to update kitchen name');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Admin Dashboard" />

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white rounded-lg p-2 shadow-sm">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'users'
                ? 'bg-blue-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
            data-testid="tab-users"
          >
            <Users className="w-5 h-5 inline mr-2" />
            Users
          </button>
          <button
            onClick={() => setActiveTab('chefs')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'chefs'
                ? 'bg-blue-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
            data-testid="tab-chefs"
          >
            <ChefHat className="w-5 h-5 inline mr-2" />
            Chef Applications
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'orders'
                ? 'bg-blue-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
            data-testid="tab-orders"
          >
            <PackageCheck className="w-5 h-5 inline mr-2" />
            Orders
          </button>
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-900">All Users</h3>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Verified</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id} data-testid={`user-${user.id}`}>
                          <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              user.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                              user.role === 'chef' ? 'bg-green-100 text-green-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {user.email_verified ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <XCircle className="w-5 h-5 text-red-600" />
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className="text-red-600 hover:text-red-800"
                              data-testid={`delete-user-${user.id}`}
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Chef Applications Tab */}
        {activeTab === 'chefs' && (
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Chef Applications</h3>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              </div>
            ) : chefApplications.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center shadow-md">
                <p className="text-gray-600">No chef applications yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {chefApplications.map((chef) => (
                  <div
                    key={chef.id}
                    className="bg-white rounded-xl shadow-md p-6"
                    data-testid={`chef-${chef.id}`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          {editingKitchen === chef.id ? (
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={newKitchenName}
                                onChange={(e) => setNewKitchenName(e.target.value)}
                                className="px-3 py-1 border border-gray-300 rounded"
                                placeholder=\"New kitchen name\"
                                data-testid={`input-kitchen-name-${chef.id}`}
                              />
                              <button
                                onClick={() => handleUpdateKitchenName(chef.id)}
                                className="text-green-600 hover:text-green-800"
                              >
                                <CheckCircle className="w-5 h-5" />
                              </button>
                              <button
                                onClick={() => {
                                  setEditingKitchen(null);
                                  setNewKitchenName('');
                                }}
                                className="text-red-600 hover:text-red-800"
                              >
                                <XCircle className="w-5 h-5" />
                              </button>
                            </div>
                          ) : (
                            <>
                              <h4 className="text-xl font-bold text-gray-900\">{chef.kitchen_name}</h4>
                              <button
                                onClick={() => {
                                  setEditingKitchen(chef.id);
                                  setNewKitchenName(chef.kitchen_name);
                                }}
                                className="text-blue-600 hover:text-blue-800"
                                data-testid={`edit-kitchen-name-${chef.id}`}
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            chef.status === 'approved' ? 'bg-green-100 text-green-700' :
                            chef.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {chef.status}
                          </span>
                          {chef.is_online && chef.status === 'approved' && (
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                              Online
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>Owner: <span className="font-medium">{chef.user_name}</span></p>
                          <p>Email: <span className="font-medium">{chef.user_email}</span></p>
                          <p>FSSAI: <span className="font-medium">{chef.fssai_number}</span></p>
                          <p>Address: <span className="font-medium">{chef.address}, {chef.city}, {chef.state} - {chef.pincode}</span></p>
                          {chef.bio && <p>Bio: <span className="font-medium">{chef.bio}</span></p>}
                        </div>
                      </div>
                      <div className="flex lg:flex-col gap-2">
                        {chef.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleApproveChef(chef.id)}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium flex items-center gap-1"
                              data-testid={`approve-chef-${chef.id}`}
                            >
                              <CheckCircle className="w-4 h-4" />
                              Approve
                            </button>
                            <button
                              onClick={() => handleDeclineChef(chef.id)}
                              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium flex items-center gap-1"
                              data-testid={`decline-chef-${chef.id}`}
                            >
                              <XCircle className="w-4 h-4" />
                              Decline
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleDeleteChef(chef.id)}
                          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 text-sm font-medium flex items-center gap-1"
                          data-testid={`delete-chef-${chef.id}`}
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
            <h3 className="text-2xl font-bold mb-6 text-gray-900">All Orders</h3>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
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
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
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
                          {order.is_free_trial && (
                            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                              Free Trial
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>Customer: <span className="font-medium">{order.user_name}</span> ({order.user_email})</p>
                          <p>Kitchen: <span className="font-medium">{order.kitchen_name}</span></p>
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

export default AdminDashboard;
