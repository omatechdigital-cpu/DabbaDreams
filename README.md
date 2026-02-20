# Dabba Dreams - Full-Stack Food Marketplace Platform

**Tagline:** "Dil Se Dabba" — From the Heart ❤️

## 🎯 Overview

Dabba Dreams is a compliance-first food marketplace that connects customers with verified home chefs through structured, subscription-based meal services. The platform is a facilitator only—it does not cook or operate kitchens.

## 🌟 Key Features

### For Customers
- ✅ Browse verified home chefs by meal category (Breakfast, Lunch, Evening Snacks, Dinner)
- 🎁 **One free trial per meal category** before subscribing
- 📅 Subscription-based meal planning with flexible date selection
- 🔒 Smart locking system (changes allowed until midnight before delivery)
- 💳 Razorpay-ready payment integration (mocked for now)
- 📦 Track orders and subscriptions

### For Home Chefs
- 👨‍🍳 Apply with FSSAI certification
- 📋 Manage menu and dishes
- 🟢 Go online/offline to control order visibility
- 📊 View incoming orders with customer details
- 💰 Platform-managed settlements

### For Admins
- 👥 Manage all users
- ✓ Approve/decline chef applications
- ✏️ Edit kitchen names
- 📦 Monitor all orders
- 🗑️ Delete users/chefs

## 🏗️ Tech Stack

### Backend
- **Framework:** FastAPI (Python)
- **Database:** MongoDB with Motor (async driver)
- **Authentication:** JWT with bcrypt password hashing
- **Email:** Mock notifications (console logs, Resend-ready)
- **Payment:** Mock Razorpay integration (ready for production)

### Frontend
- **Framework:** React 19
- **Routing:** React Router v7
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI
- **Icons:** Lucide React
- **HTTP Client:** Axios

## 📁 Project Structure

```
/app/
├── backend/
│   ├── server.py           # Main FastAPI application
│   ├── models.py           # Pydantic models
│   ├── auth.py             # Authentication utilities
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Backend environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── Logo.js           # Custom SVG logo
│   │   │   ├── Navbar.js         # Navigation bar
│   │   │   └── ProtectedRoute.js # Route protection
│   │   ├── context/
│   │   │   └── AuthContext.js    # Authentication context
│   │   ├── pages/         # Page components
│   │   │   ├── LandingPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── VerifyEmailPage.js
│   │   │   ├── CustomerDashboard.js
│   │   │   ├── SubscribePage.js
│   │   │   ├── PaymentPage.js
│   │   │   ├── ChefDashboard.js
│   │   │   ├── ChefApplicationPage.js
│   │   │   ├── AddDishPage.js
│   │   │   └── AdminDashboard.js
│   │   ├── utils/
│   │   │   └── api.js            # API configuration
│   │   ├── App.js        # Main app with routing
│   │   └── index.js      # Entry point
│   ├── package.json
│   └── .env              # Frontend environment variables
```

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+ with Yarn
- MongoDB running on localhost:27017

### Backend Setup

```bash
cd /app/backend

# Install dependencies
pip install -r requirements.txt

# Environment variables are already configured in .env:
# - MONGO_URL=mongodb://localhost:27017
# - DB_NAME=test_database
# - JWT_SECRET_KEY=your-super-secret-key-change-in-production-dabba-dreams-2025

# Backend runs on port 8001 via supervisor
```

### Frontend Setup

```bash
cd /app/frontend

# Install dependencies
yarn install

# Environment variables are in .env:
# - REACT_APP_BACKEND_URL=https://dabba-trust.preview.emergentagent.com

# Frontend runs on port 3000 via supervisor
```

### Run Services

```bash
# Restart all services
sudo supervisorctl restart all

# Check status
sudo supervisorctl status

# View backend logs
tail -f /var/log/supervisor/backend.out.log

# View frontend logs
tail -f /var/log/supervisor/frontend.out.log
```

## 📱 Application URL

**Production URL:** https://dabba-trust.preview.emergentagent.com

## 👤 Test Accounts

### Admin Account
- **Email:** admin@dabbadreams.com
- **Password:** admin123
- **Status:** ✓ Email verified

### Create Customer/Chef
1. Visit the registration page
2. Choose role (Customer or Chef)
3. Fill in details
4. Verify email using code from backend logs
5. Login and explore!

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/verify-email` - Verify email
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Customer
- `GET /api/meals/{meal_type}/chefs` - Browse chefs by meal
- `GET /api/customer/free-trials` - Check free trial status
- `POST /api/customer/subscribe` - Create subscription
- `GET /api/customer/subscriptions` - Get subscriptions
- `DELETE /api/customer/subscriptions/{id}` - Cancel subscription
- `POST /api/customer/payment/create` - Create payment
- `GET /api/customer/orders` - Get orders

### Chef
- `POST /api/chef/apply` - Apply as chef
- `GET /api/chef/profile` - Get chef profile
- `PATCH /api/chef/status` - Update online/offline
- `POST /api/chef/menu` - Add dish
- `GET /api/chef/menu` - Get menu
- `PATCH /api/chef/menu/{id}` - Update dish
- `DELETE /api/chef/menu/{id}` - Delete dish
- `GET /api/chef/orders` - Get orders

### Admin
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/{id}` - Delete user
- `GET /api/admin/chef-applications` - Get applications
- `PATCH /api/admin/chefs/{id}/approve` - Approve chef
- `PATCH /api/admin/chefs/{id}/decline` - Decline chef
- `PATCH /api/admin/chefs/{id}/kitchen-name` - Update kitchen name
- `DELETE /api/admin/chefs/{id}` - Delete chef
- `GET /api/admin/orders` - Get all orders

## 🎨 Logo Design

The Dabba Dreams logo features:
- 🍱 **Stylized tiffin box (dabba)** in warm orange/saffron tones
- ❤️ **Heart symbol** integrated into the design (representing "Dil Se")
- 🇮🇳 **Indian color palette** with warm, trustworthy colors
- ✨ **Steam lines** for the home-cooked feel

## 🔄 User Flows

### Customer Journey
1. Register → Verify Email → Login
2. Browse Meals by Category → View Online Chefs
3. Use Free Trial (one per meal type)
4. Subscribe to Favorite Kitchens for Specific Dates
5. Manage Subscriptions (My Plan)
6. Pay for Selected Days
7. Track Orders

### Chef Journey
1. Register as Chef → Verify Email → Login
2. Apply with FSSAI Details → Wait for Admin Approval
3. Once Approved: Build Menu (Add Dishes)
4. Go Online to Receive Orders
5. View Incoming Orders with Customer Details
6. Manage Online/Offline Status

### Admin Journey
1. Login as Admin
2. Review Chef Applications → Approve/Decline
3. Edit Kitchen Names if Needed
4. Monitor All Users and Orders
5. Delete Users/Chefs as Needed

## 🔒 Security Features

- ✅ JWT-based authentication
- ✅ Bcrypt password hashing
- ✅ Email verification required
- ✅ Role-based access control (Customer, Chef, Admin)
- ✅ Protected routes on frontend
- ✅ CORS configured
- ✅ FSSAI verification for chefs

## 📋 Business Rules

### Free Trial System
- One free trial per user per meal category
- Free trial is single-day only
- Once used, user must subscribe for paid meals

### Subscription Locking
- Subscriptions are **editable** until midnight before delivery
- After midnight, status changes to **locked**
- Locked subscriptions cannot be modified or cancelled
- Only locked subscriptions are converted to orders

### Chef Visibility
- Chefs must be **approved** by admin
- Only **online** chefs appear in customer browse
- Chefs can toggle online/offline status

### Payment
- Mock payment system (Razorpay integration ready)
- 5% GST applied to all orders
- Payment required before order confirmation

## 🛠️ Development Notes

### Hot Reload
- Backend and frontend have hot reload enabled
- Changes reflect automatically without restart
- Only restart for:
  - Installing new dependencies
  - Changing .env files

### Database
- MongoDB uses UUID for all IDs (no ObjectId serialization issues)
- All timestamps stored as ISO strings
- Database: `test_database`
- Collections: users, chef_profiles, dishes, free_trials, subscriptions, orders, payments

### Environment Variables
**CRITICAL:** Never modify these in .env files:
- `REACT_APP_BACKEND_URL` (frontend)
- `MONGO_URL` (backend)
- URLs are production-configured

## 🐛 Known Limitations

1. **Email Notifications:** Currently mocked (console logs). Ready for Resend integration.
2. **Payment Gateway:** Razorpay integration is mocked. Ready for production keys.
3. **Image Uploads:** Dish images use URLs (no file upload yet).
4. **Midnight Locking:** Requires cron job or scheduled task (not implemented).

## 🚧 Future Enhancements

- [ ] Real email service integration (Resend/SendGrid)
- [ ] Actual Razorpay payment gateway
- [ ] Image upload for dishes
- [ ] Cron job for subscription locking at midnight
- [ ] Push notifications for order updates
- [ ] Reviews and ratings system
- [ ] Search and filters for chefs
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)

## 📞 Support

For questions or issues:
- Check backend logs: `tail -f /var/log/supervisor/backend.out.log`
- Check frontend logs: `tail -f /var/log/supervisor/frontend.out.log`
- MongoDB shell: `mongosh mongodb://localhost:27017/test_database`

## 📄 License

© 2025 Dabba Dreams. All rights reserved.

**Built with ❤️ for home-style food lovers and home chefs**

---

## 🎉 Quick Test Commands

```bash
# Create admin user (already created)
curl -X POST "https://dabba-trust.preview.emergentagent.com/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@dabbadreams.com", "password": "admin123", "name": "Admin User", "role": "admin"}'

# Login
curl -X POST "https://dabba-trust.preview.emergentagent.com/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@dabbadreams.com", "password": "admin123"}'

# Health check
curl "https://dabba-trust.preview.emergentagent.com/api/health"
```

---

**Ready to serve delicious, trustworthy home-cooked meals! 🍱❤️**
