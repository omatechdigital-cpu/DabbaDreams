# 🧪 Dabba Dreams - Test Accounts & Demo Guide

## 📱 Live Application URL
**https://dabba-trust.preview.emergentagent.com**

---

## 👥 Test Accounts (All Email Verified & Ready to Use)

### 1️⃣ Admin Account
```
Email: admin@dabbadreams.com
Password: admin123
Role: Admin
Status: ✓ Email Verified
```

**Admin Capabilities:**
- ✅ View all users
- ✅ Approve/decline chef applications
- ✅ Edit kitchen names
- ✅ Delete users/chefs
- ✅ Monitor all orders

---

### 2️⃣ Customer Account
```
Email: customer@test.com
Password: customer123
Name: Test Customer
Phone: +91 9876543210
Role: Customer
Status: ✓ Email Verified
```

**Customer Features Available:**
- ✅ Browse meals by category (Breakfast, Lunch, Evening Snacks, Dinner)
- ✅ View free trial status (all 4 categories available)
- ✅ See "Priya's Home Kitchen" online with dishes
- ✅ Subscribe to meals
- ✅ Use free trial (one per meal category)
- ✅ Track subscriptions in "My Plan"
- ✅ View orders

**What You'll See:**
- Free Trial Status card showing all 4 meal types available
- Meal type selector with time windows
- "Priya's Home Kitchen" in Bangalore showing as Online
- FSSAI verified chef with bio
- Subscribe button to start meal subscription

---

### 3️⃣ Chef Account
```
Email: chef@test.com
Password: chef123
Name: Priya Sharma
Kitchen: Priya's Home Kitchen
Location: Bangalore, Karnataka
Phone: +91 9876543211
Role: Chef
Status: ✓ Email Verified ✓ Application Approved ✓ Currently Online
```

**Chef Features Available:**
- ✅ Approved kitchen profile
- ✅ Online status (customers can see and order)
- ✅ Menu with 4 dishes added
- ✅ Can add/delete dishes
- ✅ Toggle online/offline status
- ✅ View incoming orders

**Menu Items Available:**
1. **Aloo Paratha with Curd** - ₹80 (Breakfast)
   - Fresh whole wheat paratha stuffed with spiced potato filling, served with homemade curd

2. **Dal Khichdi Combo** - ₹120 (Lunch)
   - Nutritious moong dal khichdi with ghee, served with papad and pickle

3. **Crispy Samosa** - ₹60 (Evening Snacks)
   - 4 pieces of freshly fried samosas with green chutney and sweet tamarind chutney

4. **Rajma Chawal** - ₹140 (Dinner)
   - Authentic Punjabi rajma curry with jeera rice, served with salad

**Chef Profile Details:**
- Kitchen: Priya's Home Kitchen
- FSSAI: 12345678901234
- Address: 123 MG Road, Koramangala, Bangalore, Karnataka - 560034
- Bio: "Specializing in authentic North Indian home-style cooking. 15 years of experience cooking for family and friends!"

---

## 🎮 Demo Flow Walkthrough

### 🔵 Customer Journey Test

1. **Login as Customer**
   - Go to https://dabba-trust.preview.emergentagent.com
   - Click "Login"
   - Email: `customer@test.com`
   - Password: `customer123`

2. **Browse Meals**
   - You'll land on "Browse Meals" tab
   - See Free Trial Status - all 4 categories available ✓
   - Select "Breakfast" (default selected)
   - See "Priya's Home Kitchen" card
   - Kitchen shows "Online" status
   - View FSSAI number and chef bio

3. **Subscribe to a Meal**
   - Click "Subscribe" on Priya's kitchen
   - Choose if you want to use free trial ✓
   - Select dates from the next 30 days
   - Click "Confirm Subscription"

4. **View My Plan**
   - Click "My Plan" tab
   - See all your subscriptions
   - Each shows: Kitchen, Meal type, Date, Price, Status
   - Status can be: Editable, Locked, or Completed
   - Can cancel if status is "Editable"

5. **Payment**
   - If you have paid subscriptions, click "Pay Now"
   - See breakdown: Subtotal, GST (5%), Total
   - Click "Pay" (mock payment)
   - Orders are created

6. **View Orders**
   - Click "Orders" tab
   - See confirmed orders with order numbers
   - View delivery dates and amounts

---

### 🟢 Chef Journey Test

1. **Login as Chef**
   - Go to https://dabba-trust.preview.emergentagent.com
   - Click "Login"
   - Email: `chef@test.com`
   - Password: `chef123`

2. **View Profile**
   - Green header shows "Priya's Home Kitchen"
   - See "Online" button (currently online)
   - Profile tab shows:
     - Kitchen name
     - FSSAI number
     - Full address
     - Bio
     - Approval status (Approved ✓)

3. **Manage Menu**
   - Click "My Menu" tab
   - See 4 dishes already added
   - Each dish shows:
     - Name and description
     - Price
     - Meal types (breakfast/lunch/evening_snacks/dinner tags)
   - Click "Add Dish" to add more
   - Click "Delete" to remove dishes

4. **Toggle Online/Offline**
   - Click the "Online" button in top right
   - Changes to "Offline"
   - When offline, customers cannot see your kitchen
   - Click again to go back online

5. **View Orders**
   - Click "Orders" tab
   - See incoming orders (if any)
   - View customer details:
     - Name, email, phone
     - Meal type and delivery date
     - Order amount

---

### 🔴 Admin Journey Test

1. **Login as Admin**
   - Go to https://dabba-trust.preview.emergentagent.com
   - Click "Login"
   - Email: `admin@dabbadreams.com`
   - Password: `admin123`

2. **Manage Users**
   - Click "Users" tab
   - See all registered users
   - View: Name, Email, Role, Email Verification status
   - Delete users if needed

3. **Manage Chef Applications**
   - Click "Chef Applications" tab
   - See all chef applications with status:
     - Pending (yellow) - needs review
     - Approved (green) - active chef
     - Declined (red) - rejected
   - For pending applications:
     - Click "Approve" to approve
     - Click "Decline" to reject
   - Edit kitchen names by clicking edit icon
   - Delete chef profiles to allow re-registration

4. **Monitor Orders**
   - Click "Orders" tab
   - See all orders across platform
   - View: Customer, Kitchen, Meal type, Date, Amount
   - Check order status

---

## 🧪 Testing Scenarios

### Scenario 1: Customer Free Trial
1. Login as customer
2. Click "Subscribe" on Priya's kitchen for Breakfast
3. Check "Use Free Trial" ✓
4. Select ONE date only (free trial limitation)
5. Confirm subscription
6. Go to "My Plan" - see free trial subscription
7. Go back to "Browse" - Breakfast free trial now shows "Used"

### Scenario 2: Paid Subscription
1. Login as customer
2. Subscribe to Lunch (free trial available)
3. Uncheck "Use Free Trial"
4. Select multiple dates
5. Confirm subscription
6. Go to "My Plan"
7. Click "Pay Now"
8. Complete payment
9. Check "Orders" tab - orders created

### Scenario 3: Chef Goes Offline
1. Login as chef
2. Click "Online" button to go offline
3. Logout
4. Login as customer
5. Browse Breakfast - Priya's kitchen disappears
6. Logout, login as chef again
7. Go back online

### Scenario 4: Admin Workflow
1. Register a new chef account
2. Verify email
3. Login and submit chef application
4. Logout
5. Login as admin
6. Go to "Chef Applications"
7. Approve the new chef
8. Logout
9. Login as new chef - see approved status

---

## 📊 Database Quick Check Commands

```bash
# View all users
mongosh --quiet "mongodb://localhost:27017/test_database" --eval 'db.users.find({}, {email:1, name:1, role:1, email_verified:1, _id:0}).toArray()'

# View all chefs
mongosh --quiet "mongodb://localhost:27017/test_database" --eval 'db.chef_profiles.find({}, {kitchen_name:1, status:1, is_online:1, _id:0}).toArray()'

# View all dishes
mongosh --quiet "mongodb://localhost:27017/test_database" --eval 'db.dishes.find({}, {name:1, price:1, meal_types:1, _id:0}).toArray()'

# View all subscriptions
mongosh --quiet "mongodb://localhost:27017/test_database" --eval 'db.subscriptions.find({}, {meal_type:1, delivery_date:1, status:1, is_free_trial:1, _id:0}).toArray()'

# View all orders
mongosh --quiet "mongodb://localhost:27017/test_database" --eval 'db.orders.find({}, {order_number:1, meal_type:1, status:1, final_amount:1, _id:0}).toArray()'
```

---

## 🎯 Key Features Demonstrated

✅ **Multi-Role Authentication**
- JWT-based auth with email verification
- Role-based dashboards (Customer, Chef, Admin)

✅ **Customer Experience**
- Browse by meal category with time windows
- Free trial system (one per meal type)
- Subscription management
- Smart status (Editable/Locked/Completed)
- Payment flow with GST

✅ **Chef Experience**
- Application and approval workflow
- Menu management (CRUD)
- Online/offline visibility control
- Order management

✅ **Admin Control**
- User management
- Chef approval system
- Kitchen name editing
- Platform-wide monitoring

✅ **Business Logic**
- Free trial tracking per user per meal
- Date-based subscriptions
- Mock payment integration
- Order creation from paid subscriptions
- FSSAI verification requirement

---

## 🖼️ Screenshots

### Customer Dashboard
- Shows free trial status for all 4 meal categories
- Meal type selector (Breakfast, Lunch, Evening Snacks, Dinner)
- Available online chefs with FSSAI numbers
- Subscribe button for each kitchen

### Chef Dashboard
- Green header with kitchen name and location
- Online/Offline toggle button
- Profile tab with full details
- Menu tab showing all dishes with prices and meal types
- Orders tab for incoming orders

### Admin Dashboard
- Users table with all registered users
- Chef applications with approve/decline actions
- Kitchen name editing capability
- Orders monitoring

---

## 🎨 Design Highlights

- **Logo**: Custom SVG tiffin box with heart ❤️
- **Colors**: Warm orange/saffron + green (Indian aesthetic)
- **Layout**: Clean, modern, responsive
- **Typography**: Clear hierarchy, readable
- **UX**: Intuitive navigation, clear CTAs

---

## 🚀 Ready to Test!

All accounts are set up and ready. The platform is fully functional with:
- 1 Admin account
- 1 Customer account  
- 1 Approved Chef account with 4 menu items
- Chef is currently online and visible to customers

**Start testing at:** https://dabba-trust.preview.emergentagent.com

**Enjoy exploring Dabba Dreams - "Dil Se Dabba" ❤️🍱**
