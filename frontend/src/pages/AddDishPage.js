import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { API } from '../utils/api';
import { AlertCircle } from 'lucide-react';

const AddDishPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    meal_types: [],
    is_vegetarian: true,
    image_url: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const mealTypeOptions = [
    { value: 'breakfast', label: 'Breakfast' },
    { value: 'lunch', label: 'Lunch' },
    { value: 'evening_snacks', label: 'Evening Snacks' },
    { value: 'dinner', label: 'Dinner' }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox' && name === 'is_vegetarian') {
      setFormData({ ...formData, is_vegetarian: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    setError('');
  };

  const handleMealTypeChange = (mealType) => {
    const currentTypes = [...formData.meal_types];
    if (currentTypes.includes(mealType)) {
      setFormData({
        ...formData,
        meal_types: currentTypes.filter(t => t !== mealType)
      });
    } else {
      setFormData({
        ...formData,
        meal_types: [...currentTypes, mealType]
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.meal_types.length === 0) {
      setError('Please select at least one meal type');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      await axios.post(`${API}/chef/menu`, {
        ...formData,
        price: parseFloat(formData.price)
      });
      navigate('/chef/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add dish. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Add Dish" />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Add New Dish</h2>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700" data-testid="error-message">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Dish Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="e.g., Aloo Paratha"
                  required
                  data-testid="input-name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  rows="3"
                  placeholder="Describe your dish"
                  data-testid="input-description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="50"
                  min="1"
                  step="0.01"
                  required
                  data-testid="input-price"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Available for Meal Types * (Select at least one)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {mealTypeOptions.map((option) => (
                    <label
                      key={option.value}
                      className={`flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition-colors ${
                        formData.meal_types.includes(option.value)
                          ? 'border-green-600 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.meal_types.includes(option.value)}
                        onChange={() => handleMealTypeChange(option.value)}
                        className="w-5 h-5 text-green-600"
                        data-testid={`meal-type-${option.value}`}
                      />
                      <span className="font-medium text-gray-900">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_vegetarian"
                    checked={formData.is_vegetarian}
                    onChange={handleChange}
                    className="w-5 h-5 text-green-600"
                    data-testid="input-vegetarian"
                  />
                  <span className="font-medium text-gray-700">Vegetarian</span>
                </label>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/chef/dashboard')}
                  className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="submit-button"
                >
                  {loading ? 'Adding...' : 'Add Dish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddDishPage;
