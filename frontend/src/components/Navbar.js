import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DabbaIcon } from './Logo';
import { LogOut, Home } from 'lucide-react';

const Navbar = ({ title }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardRoute = () => {
    if (user?.role === 'admin') return '/admin/dashboard';
    if (user?.role === 'chef') return '/chef/dashboard';
    return '/customer/dashboard';
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(getDashboardRoute())}
            className="flex items-center gap-2 hover:opacity-80"
          >
            <DabbaIcon size={40} />
            <span className="font-bold text-lg text-gray-900">{title || 'Dabba Dreams'}</span>
          </button>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {user?.name} <span className="text-gray-400">({user?.role})</span>
            </span>
            <button
              onClick={() => navigate(getDashboardRoute())}
              className="p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg"
              data-testid="home-button"
            >
              <Home className="w-5 h-5" />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg"
              data-testid="logout-button"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
