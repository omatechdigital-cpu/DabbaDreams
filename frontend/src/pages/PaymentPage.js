import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { API } from '../utils/api';
import { CreditCard, AlertCircle } from 'lucide-react';

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { subscriptions } = location.state || { subscriptions: [] };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalAmount = subscriptions.reduce((sum, sub) => sum + sub.price, 0);
  const gstAmount = totalAmount * 0.05;
  const finalAmount = totalAmount + gstAmount;

  const handlePayment = async () => {
    setLoading(true);
    setError('');

    try {
      const subscriptionIds = subscriptions.map(sub => sub.id);
      const response = await axios.post(`${API}/customer/payment/create`, subscriptionIds);
      
      // Mock payment success
      setTimeout(() => {
        navigate('/customer/dashboard', { 
          state: { message: 'Payment successful! Your orders are confirmed.' } 
        });
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.detail || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Payment" />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Payment Summary</h2>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700" data-testid="error-message">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {/* Subscriptions List */}
            <div className="mb-6 space-y-3">
              <h3 className="font-semibold text-gray-700 mb-3">Subscriptions:</h3>
              {subscriptions.map((sub) => (
                <div key={sub.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{sub.kitchen_name}</p>
                    <p className="text-sm text-gray-600">
                      {sub.meal_type.replace('_', ' ')} - {sub.delivery_date}
                    </p>
                  </div>
                  <span className="font-medium text-gray-900">₹{sub.price}</span>
                </div>
              ))}
            </div>

            {/* Amount Breakdown */}
            <div className="border-t border-gray-200 pt-4 space-y-2 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>GST (5%):</span>
                <span>₹{gstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
                <span>Total:</span>
                <span>₹{finalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Mock Payment Note */}
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>Note:</strong> This is a mock payment for demonstration. In production, this would integrate with Razorpay.
              </p>
            </div>

            {/* Payment Button */}
            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              data-testid="pay-button"
            >
              <CreditCard className="w-6 h-6" />
              {loading ? 'Processing...' : `Pay ₹${finalAmount.toFixed(2)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
