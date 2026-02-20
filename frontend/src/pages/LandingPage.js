import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DabbaDreamsLogo } from '../components/Logo';
import { ChefHat, Heart, Shield, Clock, Utensils, Users } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Home-Style Meals",
      description: "Authentic home-cooked food, made with love by verified home chefs"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "FSSAI Verified",
      description: "All chefs are FSSAI-certified ensuring safety and hygiene"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Subscription-Based",
      description: "Subscribe to your favorite kitchens for hassle-free daily meals"
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "Free Trial",
      description: "Try each meal category once for free before subscribing"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Driven",
      description: "Support local home chefs while enjoying delicious meals"
    },
    {
      icon: <ChefHat className="w-8 h-8" />,
      title: "For Chefs",
      description: "Cook from home, earn with dignity, and grow your business"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <DabbaDreamsLogo size="default" />
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2 text-orange-600 hover:text-orange-700 font-medium"
              data-testid="login-button"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium"
              data-testid="register-button"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative">
        {/* Hero Background Image */}
        <div className="absolute inset-0 h-[600px]">
          <img 
            src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTJ8MHwxfHNlYXJjaHwxfHxob21lJTIwY29va2VkJTIwaW5kaWFufGVufDB8fHx8MTc3MTU3NjE3OHww&ixlib=rb-4.1.0&q=85"
            alt="Traditional Indian thali"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative container mx-auto px-4 py-32 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Home-Style Meals,
            <br />
            <span className="text-orange-400">Delivered with Trust</span>
          </h1>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Connect with verified home chefs in your area. Enjoy authentic, home-cooked meals through safe, subscription-based service.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/register')}
              className="px-8 py-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-lg font-medium shadow-lg"
              data-testid="hero-get-started"
            >
              Order Your First Meal
            </button>
            <button
              onClick={() => navigate('/register?role=chef')}
              className="px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 text-lg font-medium shadow-lg"
              data-testid="hero-become-chef"
            >
              Become a Chef Partner
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Why Choose Dabba Dreams?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              data-testid={`feature-${index}`}
            >
              <div className="text-orange-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
        
        {/* Featured Images Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="relative h-64 rounded-xl overflow-hidden shadow-lg group">
            <img 
              src="https://images.unsplash.com/photo-1633504785850-018cae02cb47?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwdGlmZmlufGVufDB8fHx8MTc3MTU3NjE3NHww&ixlib=rb-4.1.0&q=85"
              alt="Traditional tiffin boxes"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white font-semibold text-lg">Traditional Dabba Delivery</p>
            </div>
          </div>
          <div className="relative h-64 rounded-xl overflow-hidden shadow-lg group">
            <img 
              src="https://images.unsplash.com/photo-1643474003664-42ad6632c039?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGNvb2tpbmd8ZW58MHx8fHwxNzcxNTc2MjUxfDA&ixlib=rb-4.1.0&q=85"
              alt="Home chef cooking"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white font-semibold text-lg">Verified Home Chefs</p>
            </div>
          </div>
          <div className="relative h-64 rounded-xl overflow-hidden shadow-lg group">
            <img 
              src="https://images.pexels.com/photos/13084520/pexels-photo-13084520.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Fresh roti being made"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white font-semibold text-lg">Authentic Home Cooking</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-orange-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-semibold mb-2">Browse Chefs</h3>
              <p className="text-gray-600 text-sm">Choose from verified home chefs by meal type</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-semibold mb-2">Free Trial</h3>
              <p className="text-gray-600 text-sm">Try one free meal from each category</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-semibold mb-2">Subscribe</h3>
              <p className="text-gray-600 text-sm">Subscribe to your favorite kitchens for specific dates</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-semibold mb-2">Enjoy</h3>
              <p className="text-gray-600 text-sm">Get fresh, homemade meals delivered daily</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-900">
          Ready to Experience Home-Style Food?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Join thousands enjoying delicious, trustworthy meals
        </p>
        <button
          onClick={() => navigate('/register')}
          className="px-8 py-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-lg font-medium"
          data-testid="cta-register"
        >
          Start Your Free Trial
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <DabbaDreamsLogo className="justify-center mb-4" />
          <p className="text-gray-400">© 2025 Dabba Dreams. All rights reserved.</p>
          <p className="text-gray-500 text-sm mt-2">Care with responsibility. Authenticity with standards.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
