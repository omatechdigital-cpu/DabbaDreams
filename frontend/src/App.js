import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import LoginPage from './pages/LoginPage';
import CustomerDashboard from './pages/CustomerDashboard';
import SubscribePage from './pages/SubscribePage';
import PaymentPage from './pages/PaymentPage';
import ChefDashboard from './pages/ChefDashboard';
import ChefApplicationPage from './pages/ChefApplicationPage';
import AddDishPage from './pages/AddDishPage';
import AdminDashboard from './pages/AdminDashboard';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Customer Routes */}
          <Route
            path="/customer/dashboard"
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/subscribe"
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <SubscribePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/payment"
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <PaymentPage />
              </ProtectedRoute>
            }
          />

          {/* Chef Routes */}
          <Route
            path="/chef/dashboard"
            element={
              <ProtectedRoute allowedRoles={['chef']}>
                <ChefDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chef/apply"
            element={
              <ProtectedRoute allowedRoles={['chef']}>
                <ChefApplicationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chef/add-dish"
            element={
              <ProtectedRoute allowedRoles={['chef']}>
                <AddDishPage />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Unauthorized */}
          <Route
            path="/unauthorized"
            element={
              <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">403</h1>
                  <p className="text-xl text-gray-600 mb-8">Unauthorized Access</p>
                  <a
                    href="/"
                    className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                  >
                    Go Home
                  </a>
                </div>
              </div>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                  <p className="text-xl text-gray-600 mb-8">Page Not Found</p>
                  <a
                    href="/"
                    className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                  >
                    Go Home
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
