import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { API } from '../utils/api';
import { Calendar, AlertCircle } from 'lucide-react';

const SubscribePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { chefId, mealType, isFreeTrialAvailable } = location.state || {};

  const [selectedDates, setSelectedDates] = useState([]);
  const [isFreeTrial, setIsFreeTrial] = useState(isFreeTrialAvailable);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDateChange = (e) => {
    const date = e.target.value;
    if (isFreeTrial && selectedDates.length >= 1 && !selectedDates.includes(date)) {
      setError('Free trial is only for one day');
      return;
    }
    
    if (selectedDates.includes(date)) {
      setSelectedDates(selectedDates.filter(d => d !== date));
    } else {
      setSelectedDates([...selectedDates, date]);
    }
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (selectedDates.length === 0) {
      setError('Please select at least one date');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      await axios.post(`${API}/customer/subscribe`, {
        chef_id: chefId,
        meal_type: mealType,
        delivery_dates: selectedDates,
        is_free_trial: isFreeTrial
      });
      
      navigate('/customer/dashboard', { state: { message: 'Subscription created successfully!' } });
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create subscription');
    } finally {
      setLoading(false);
    }
  };

  // Generate next 30 days
  const getNext30Days = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const availableDates = getNext30Days();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Subscribe to Kitchen" />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Select Delivery Dates</h2>

            {isFreeTrialAvailable && (
              <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFreeTrial}
                    onChange={(e) => {
                      setIsFreeTrial(e.target.checked);
                      if (e.target.checked && selectedDates.length > 1) {
                        setSelectedDates([selectedDates[0]]);
                      }
                    }}
                    className="w-5 h-5 text-purple-600"
                    data-testid="free-trial-checkbox"
                  />
                  <span className="font-medium text-purple-900">
                    Use Free Trial (One day only)
                  </span>
                </label>
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700" data-testid="error-message">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Dates (Changes allowed until midnight before delivery)
                </label>
                <div className="grid grid-cols-3 gap-3 max-h-96 overflow-y-auto p-2">
                  {availableDates.map((date) => (
                    <button
                      key={date}
                      type="button"
                      onClick={() => handleDateChange({ target: { value: date } })}
                      className={`p-3 rounded-lg border-2 transition-all text-sm ${
                        selectedDates.includes(date)
                          ? 'border-orange-600 bg-orange-50 text-orange-900 font-medium'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                      data-testid={`date-${date}`}
                    >
                      <div className="flex flex-col items-center">
                        <Calendar className="w-4 h-4 mb-1" />
                        <span>{new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Selected Dates:</span>
                <span className="font-bold text-lg text-gray-900">{selectedDates.length} days</span>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || selectedDates.length === 0}
                  className="flex-1 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="submit-button"
                >
                  {loading ? 'Creating...' : 'Confirm Subscription'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscribePage;
