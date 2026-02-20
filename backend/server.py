from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime, date, time, timedelta

from models import (
    User, UserCreate, UserLogin, UserResponse,
    ChefProfile, ChefApplicationCreate, ChefProfileResponse,
    Dish, DishCreate, DishResponse,
    FreeTrial, Subscription, SubscriptionCreate, SubscriptionResponse,
    Order, OrderCreate, OrderResponse,
    Payment, EmailVerification,
    UserRole, ChefStatus, MealType, SubscriptionStatus, OrderStatus
)
from auth import (
    hash_password, verify_password, create_access_token, 
    get_current_user, generate_verification_code
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'dabba_dreams')]

# Create the main app
app = FastAPI(title="Dabba Dreams API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ============= HELPER FUNCTIONS =============

async def get_user_by_email(email: str):
    """Get user by email"""
    user = await db.users.find_one({"email": email}, {"_id": 0})
    return user


async def get_user_by_id(user_id: str):
    """Get user by ID"""
    user = await db.users.find_one({"id": user_id}, {"_id": 0})
    return user


async def send_email_mock(to_email: str, subject: str, body: str):
    """Mock email sending - prints to console"""
    logger.info(f"📧 EMAIL SENT to {to_email}")
    logger.info(f"Subject: {subject}")
    logger.info(f"Body: {body}")
    return True


def is_subscription_editable(delivery_date: date) -> bool:
    """Check if subscription can still be edited (before midnight of previous day)"""
    today = date.today()
    return delivery_date > today


# ============= AUTHENTICATION ROUTES =============

@api_router.post("/auth/register", response_model=dict)
async def register(user_data: UserCreate):
    """Register a new user"""
    # Check if user already exists
    existing_user = await get_user_by_email(user_data.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create user
    verification_code = generate_verification_code()
    user = User(
        email=user_data.email,
        password_hash=hash_password(user_data.password),
        name=user_data.name,
        phone=user_data.phone,
        role=user_data.role,
        verification_code=verification_code
    )
    
    user_dict = user.model_dump()
    user_dict['created_at'] = user_dict['created_at'].isoformat()
    user_dict['updated_at'] = user_dict['updated_at'].isoformat()
    
    await db.users.insert_one(user_dict)
    
    # Send verification email (mocked)
    await send_email_mock(
        user.email,
        "Verify your Dabba Dreams account",
        f"Your verification code is: {verification_code}"
    )
    
    return {
        "message": "Registration successful. Please verify your email.",
        "user_id": user.id,
        "verification_required": True
    }


@api_router.post("/auth/verify-email")
async def verify_email(verification: EmailVerification):
    """Verify email with code"""
    user = await get_user_by_email(verification.email)
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    if user.get("email_verified"):
        return {"message": "Email already verified"}
    
    if user.get("verification_code") != verification.code:
        raise HTTPException(status_code=400, detail="Invalid verification code")
    
    # Update user as verified
    await db.users.update_one(
        {"email": verification.email},
        {"$set": {"email_verified": True, "verification_code": None}}
    )
    
    return {"message": "Email verified successfully"}


@api_router.post("/auth/login")
async def login(credentials: UserLogin):
    """Login user and return JWT token"""
    user = await get_user_by_email(credentials.email)
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    if not verify_password(credentials.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    if not user.get("email_verified"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Please verify your email first"
        )
    
    # Create access token
    access_token = create_access_token(data={
        "sub": user["id"],
        "email": user["email"],
        "role": user["role"]
    })
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "email": user["email"],
            "name": user["name"],
            "role": user["role"]
        }
    }


@api_router.get("/auth/me", response_model=UserResponse)
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    """Get current logged-in user info"""
    user = await get_user_by_id(current_user["sub"])
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return UserResponse(**user)


# ============= CHEF ROUTES =============

@api_router.post("/chef/apply")
async def apply_as_chef(
    application: ChefApplicationCreate,
    current_user: dict = Depends(get_current_user)
):
    """Apply to become a chef"""
    user_id = current_user["sub"]
    
    # Check if already applied
    existing = await db.chef_profiles.find_one({"user_id": user_id}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Application already submitted")
    
    # Create chef profile
    chef_profile = ChefProfile(
        user_id=user_id,
        kitchen_name=application.kitchen_name,
        fssai_number=application.fssai_number,
        address=application.address,
        city=application.city,
        state=application.state,
        pincode=application.pincode,
        bio=application.bio
    )
    
    profile_dict = chef_profile.model_dump()
    profile_dict['created_at'] = profile_dict['created_at'].isoformat()
    profile_dict['updated_at'] = profile_dict['updated_at'].isoformat()
    
    await db.chef_profiles.insert_one(profile_dict)
    
    # Notify admin (mocked)
    await send_email_mock(
        "admin@dabbadreams.com",
        "New Chef Application",
        f"New chef application from {application.kitchen_name}"
    )
    
    return {"message": "Application submitted successfully", "status": "pending"}


@api_router.get("/chef/profile", response_model=ChefProfileResponse)
async def get_chef_profile(current_user: dict = Depends(get_current_user)):
    """Get chef's own profile"""
    user_id = current_user["sub"]
    
    profile = await db.chef_profiles.find_one({"user_id": user_id}, {"_id": 0})
    if not profile:
        raise HTTPException(status_code=404, detail="Chef profile not found")
    
    user = await get_user_by_id(user_id)
    profile['user_name'] = user['name']
    profile['user_email'] = user['email']
    
    return ChefProfileResponse(**profile)


@api_router.patch("/chef/status")
async def update_chef_online_status(
    is_online: bool,
    current_user: dict = Depends(get_current_user)
):
    """Update chef online/offline status"""
    user_id = current_user["sub"]
    
    result = await db.chef_profiles.update_one(
        {"user_id": user_id, "status": ChefStatus.APPROVED},
        {"$set": {"is_online": is_online, "updated_at": datetime.utcnow().isoformat()}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Chef profile not found or not approved")
    
    return {"message": f"Status updated to {'online' if is_online else 'offline'}"}


@api_router.post("/chef/menu", response_model=DishResponse)
async def add_dish(
    dish_data: DishCreate,
    current_user: dict = Depends(get_current_user)
):
    """Add a dish to chef's menu"""
    user_id = current_user["sub"]
    
    # Get chef profile
    chef = await db.chef_profiles.find_one(
        {"user_id": user_id, "status": ChefStatus.APPROVED},
        {"_id": 0}
    )
    
    if not chef:
        raise HTTPException(status_code=403, detail="Chef not approved")
    
    # Create dish
    dish = Dish(
        chef_id=chef["id"],
        name=dish_data.name,
        description=dish_data.description,
        price=dish_data.price,
        meal_types=dish_data.meal_types,
        is_vegetarian=dish_data.is_vegetarian,
        image_url=dish_data.image_url
    )
    
    dish_dict = dish.model_dump()
    dish_dict['created_at'] = dish_dict['created_at'].isoformat()
    dish_dict['updated_at'] = dish_dict['updated_at'].isoformat()
    
    await db.dishes.insert_one(dish_dict)
    
    dish_dict['kitchen_name'] = chef['kitchen_name']
    return DishResponse(**dish_dict)


@api_router.get("/chef/menu", response_model=List[DishResponse])
async def get_chef_menu(current_user: dict = Depends(get_current_user)):
    """Get chef's own menu"""
    user_id = current_user["sub"]
    
    chef = await db.chef_profiles.find_one({"user_id": user_id}, {"_id": 0})
    if not chef:
        raise HTTPException(status_code=404, detail="Chef profile not found")
    
    dishes = await db.dishes.find({"chef_id": chef["id"]}, {"_id": 0}).to_list(1000)
    
    for dish in dishes:
        dish['kitchen_name'] = chef['kitchen_name']
    
    return [DishResponse(**dish) for dish in dishes]


@api_router.patch("/chef/menu/{dish_id}")
async def update_dish(
    dish_id: str,
    dish_data: DishCreate,
    current_user: dict = Depends(get_current_user)
):
    """Update a dish"""
    user_id = current_user["sub"]
    
    chef = await db.chef_profiles.find_one({"user_id": user_id}, {"_id": 0})
    if not chef:
        raise HTTPException(status_code=404, detail="Chef profile not found")
    
    update_data = dish_data.model_dump()
    update_data['updated_at'] = datetime.utcnow().isoformat()
    
    result = await db.dishes.update_one(
        {"id": dish_id, "chef_id": chef["id"]},
        {"$set": update_data}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Dish not found")
    
    return {"message": "Dish updated successfully"}


@api_router.delete("/chef/menu/{dish_id}")
async def delete_dish(
    dish_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a dish"""
    user_id = current_user["sub"]
    
    chef = await db.chef_profiles.find_one({"user_id": user_id}, {"_id": 0})
    if not chef:
        raise HTTPException(status_code=404, detail="Chef profile not found")
    
    result = await db.dishes.delete_one({"id": dish_id, "chef_id": chef["id"]})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Dish not found")
    
    return {"message": "Dish deleted successfully"}


@api_router.get("/chef/orders", response_model=List[OrderResponse])
async def get_chef_orders(current_user: dict = Depends(get_current_user)):
    """Get orders for chef"""
    user_id = current_user["sub"]
    
    chef = await db.chef_profiles.find_one({"user_id": user_id}, {"_id": 0})
    if not chef:
        raise HTTPException(status_code=404, detail="Chef profile not found")
    
    orders = await db.orders.find({"chef_id": chef["id"]}, {"_id": 0}).to_list(1000)
    
    # Enrich with user details
    for order in orders:
        user = await get_user_by_id(order["user_id"])
        if user:
            order['user_name'] = user['name']
            order['user_email'] = user['email']
            order['user_phone'] = user.get('phone', '')
        order['kitchen_name'] = chef['kitchen_name']
        order['delivery_date'] = order['delivery_date'].isoformat() if isinstance(order['delivery_date'], date) else order['delivery_date']
        order['created_at'] = order['created_at'] if isinstance(order['created_at'], str) else order['created_at'].isoformat()
    
    return [OrderResponse(**order) for order in orders]


# ============= CUSTOMER ROUTES =============

@api_router.get("/meals/{meal_type}/chefs", response_model=List[ChefProfileResponse])
async def browse_chefs_by_meal(
    meal_type: MealType,
    current_user: dict = Depends(get_current_user)
):
    """Browse online chefs who serve this meal type"""
    # Get all online approved chefs
    chefs = await db.chef_profiles.find(
        {"status": ChefStatus.APPROVED, "is_online": True},
        {"_id": 0}
    ).to_list(1000)
    
    # Filter chefs who have dishes for this meal type
    valid_chef_ids = await db.dishes.distinct(
        "chef_id",
        {"meal_types": meal_type, "is_available": True}
    )
    
    filtered_chefs = [chef for chef in chefs if chef["id"] in valid_chef_ids]
    
    # Add user details
    for chef in filtered_chefs:
        user = await get_user_by_id(chef["user_id"])
        if user:
            chef['user_name'] = user['name']
            chef['user_email'] = user['email']
    
    return [ChefProfileResponse(**chef) for chef in filtered_chefs]


@api_router.get("/chefs/{chef_id}/menu", response_model=List[DishResponse])
async def get_chef_menu_public(
    chef_id: str,
    meal_type: Optional[MealType] = None,
    current_user: dict = Depends(get_current_user)
):
    """Get a chef's menu (filtered by meal type if provided)"""
    chef = await db.chef_profiles.find_one({"id": chef_id}, {"_id": 0})
    if not chef:
        raise HTTPException(status_code=404, detail="Chef not found")
    
    query = {"chef_id": chef_id, "is_available": True}
    if meal_type:
        query["meal_types"] = meal_type
    
    dishes = await db.dishes.find(query, {"_id": 0}).to_list(1000)
    
    for dish in dishes:
        dish['kitchen_name'] = chef['kitchen_name']
    
    return [DishResponse(**dish) for dish in dishes]


@api_router.get("/customer/free-trials")
async def get_free_trial_status(current_user: dict = Depends(get_current_user)):
    """Get free trial usage status for all meal types"""
    user_id = current_user["sub"]
    
    used_trials = await db.free_trials.find({"user_id": user_id}, {"_id": 0}).to_list(100)
    
    used_meal_types = [trial["meal_type"] for trial in used_trials]
    
    status = {
        "breakfast": "available" if MealType.BREAKFAST not in used_meal_types else "used",
        "lunch": "available" if MealType.LUNCH not in used_meal_types else "used",
        "evening_snacks": "available" if MealType.EVENING_SNACKS not in used_meal_types else "used",
        "dinner": "available" if MealType.DINNER not in used_meal_types else "used"
    }
    
    return status


@api_router.post("/customer/subscribe")
async def create_subscription(
    subscription_data: SubscriptionCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create subscriptions for selected dates"""
    user_id = current_user["sub"]
    
    # Validate chef is online and approved
    chef = await db.chef_profiles.find_one(
        {"id": subscription_data.chef_id, "status": ChefStatus.APPROVED},
        {"_id": 0}
    )
    
    if not chef:
        raise HTTPException(status_code=404, detail="Chef not found or not approved")
    
    if not chef["is_online"]:
        raise HTTPException(status_code=400, detail="Chef is currently offline")
    
    # If free trial, check if already used
    if subscription_data.is_free_trial:
        existing_trial = await db.free_trials.find_one({
            "user_id": user_id,
            "meal_type": subscription_data.meal_type
        })
        
        if existing_trial:
            raise HTTPException(
                status_code=400,
                detail=f"Free trial for {subscription_data.meal_type} already used"
            )
        
        if len(subscription_data.delivery_dates) > 1:
            raise HTTPException(
                status_code=400,
                detail="Free trial is only for one day"
            )
    
    # Get dish price for this meal type
    dish = await db.dishes.find_one({
        "chef_id": subscription_data.chef_id,
        "meal_types": subscription_data.meal_type,
        "is_available": True
    }, {"_id": 0})
    
    if not dish:
        raise HTTPException(
            status_code=404,
            detail="No dishes available for this meal type"
        )
    
    price = 0.0 if subscription_data.is_free_trial else dish["price"]
    
    # Create subscriptions for each date
    created_subs = []
    for delivery_date in subscription_data.delivery_dates:
        # Check if date is in the future
        if delivery_date <= date.today():
            continue
        
        subscription = Subscription(
            user_id=user_id,
            chef_id=subscription_data.chef_id,
            meal_type=subscription_data.meal_type,
            delivery_date=delivery_date,
            is_free_trial=subscription_data.is_free_trial,
            price=price
        )
        
        sub_dict = subscription.model_dump()
        sub_dict['delivery_date'] = sub_dict['delivery_date'].isoformat()
        sub_dict['created_at'] = sub_dict['created_at'].isoformat()
        sub_dict['updated_at'] = sub_dict['updated_at'].isoformat()
        
        await db.subscriptions.insert_one(sub_dict)
        created_subs.append(subscription.id)
        
        # If free trial, mark it as used
        if subscription_data.is_free_trial:
            trial = FreeTrial(
                user_id=user_id,
                meal_type=subscription_data.meal_type,
                used_date=delivery_date,
                chef_id=subscription_data.chef_id
            )
            trial_dict = trial.model_dump()
            trial_dict['used_date'] = trial_dict['used_date'].isoformat()
            trial_dict['created_at'] = trial_dict['created_at'].isoformat()
            await db.free_trials.insert_one(trial_dict)
    
    return {
        "message": "Subscription created successfully",
        "subscription_ids": created_subs,
        "count": len(created_subs)
    }


@api_router.get("/customer/subscriptions", response_model=List[SubscriptionResponse])
async def get_my_subscriptions(
    status: Optional[SubscriptionStatus] = None,
    current_user: dict = Depends(get_current_user)
):
    """Get user's subscriptions"""
    user_id = current_user["sub"]
    
    query = {"user_id": user_id}
    if status:
        query["status"] = status
    
    subscriptions = await db.subscriptions.find(query, {"_id": 0}).to_list(1000)
    
    # Update status based on date
    for sub in subscriptions:
        delivery_date_obj = sub['delivery_date']
        if isinstance(delivery_date_obj, str):
            delivery_date_obj = date.fromisoformat(delivery_date_obj)
        
        if sub['status'] == SubscriptionStatus.EDITABLE:
            if not is_subscription_editable(delivery_date_obj):
                sub['status'] = SubscriptionStatus.LOCKED
                await db.subscriptions.update_one(
                    {"id": sub["id"]},
                    {"$set": {"status": SubscriptionStatus.LOCKED}}
                )
        
        # Get kitchen name
        chef = await db.chef_profiles.find_one({"id": sub["chef_id"]}, {"_id": 0})
        if chef:
            sub['kitchen_name'] = chef['kitchen_name']
        
        sub['delivery_date'] = delivery_date_obj.isoformat() if isinstance(delivery_date_obj, date) else delivery_date_obj
    
    return [SubscriptionResponse(**sub) for sub in subscriptions]


@api_router.delete("/customer/subscriptions/{subscription_id}")
async def cancel_subscription(
    subscription_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Cancel a subscription (only if editable)"""
    user_id = current_user["sub"]
    
    subscription = await db.subscriptions.find_one(
        {"id": subscription_id, "user_id": user_id},
        {"_id": 0}
    )
    
    if not subscription:
        raise HTTPException(status_code=404, detail="Subscription not found")
    
    delivery_date_obj = subscription['delivery_date']
    if isinstance(delivery_date_obj, str):
        delivery_date_obj = date.fromisoformat(delivery_date_obj)
    
    if not is_subscription_editable(delivery_date_obj):
        raise HTTPException(
            status_code=400,
            detail="Cannot cancel - subscription is locked (past midnight before delivery)"
        )
    
    await db.subscriptions.update_one(
        {"id": subscription_id},
        {"$set": {
            "status": SubscriptionStatus.CANCELLED,
            "updated_at": datetime.utcnow().isoformat()
        }}
    )
    
    return {"message": "Subscription cancelled successfully"}


@api_router.post("/customer/payment/create")
async def create_payment_order(
    subscription_ids: List[str],
    current_user: dict = Depends(get_current_user)
):
    """Create payment order for selected subscriptions"""
    user_id = current_user["sub"]
    
    # Get subscriptions
    subscriptions = await db.subscriptions.find({
        "id": {"$in": subscription_ids},
        "user_id": user_id,
        "is_free_trial": False
    }, {"_id": 0}).to_list(1000)
    
    if not subscriptions:
        raise HTTPException(status_code=404, detail="No valid subscriptions found")
    
    # Calculate total amount
    total_amount = sum(sub["price"] for sub in subscriptions)
    gst_amount = total_amount * 0.05  # 5% GST
    final_amount = total_amount + gst_amount
    
    # Mock payment creation (Razorpay integration placeholder)
    payment = Payment(
        user_id=user_id,
        order_ids=[],  # Will be filled after order creation
        amount=final_amount,
        payment_status="pending",
        razorpay_order_id=f"MOCK_ORDER_{datetime.utcnow().timestamp()}"
    )
    
    payment_dict = payment.model_dump()
    payment_dict['created_at'] = payment_dict['created_at'].isoformat()
    payment_dict['updated_at'] = payment_dict['updated_at'].isoformat()
    
    await db.payments.insert_one(payment_dict)
    
    # Mock payment success (in real app, this comes from Razorpay webhook)
    # For now, mark as completed and create orders
    await db.payments.update_one(
        {"id": payment["id"]},
        {"$set": {"payment_status": "completed"}}
    )
    
    # Create orders from subscriptions
    order_ids = []
    for sub in subscriptions:
        order = Order(
            user_id=user_id,
            chef_id=sub["chef_id"],
            meal_type=sub["meal_type"],
            delivery_date=date.fromisoformat(sub["delivery_date"]) if isinstance(sub["delivery_date"], str) else sub["delivery_date"],
            dishes=[],
            total_amount=sub["price"],
            gst_amount=sub["price"] * 0.05,
            final_amount=sub["price"] * 1.05,
            is_free_trial=False,
            status=OrderStatus.CONFIRMED
        )
        
        order_dict = order.model_dump()
        order_dict['delivery_date'] = order_dict['delivery_date'].isoformat()
        order_dict['created_at'] = order_dict['created_at'].isoformat()
        order_dict['updated_at'] = order_dict['updated_at'].isoformat()
        
        await db.orders.insert_one(order_dict)
        order_ids.append(order.id)
        
        # Update subscription status
        await db.subscriptions.update_one(
            {"id": sub["id"]},
            {"$set": {"status": SubscriptionStatus.COMPLETED}}
        )
    
    # Update payment with order IDs
    await db.payments.update_one(
        {"id": payment["id"]},
        {"$set": {"order_ids": order_ids}}
    )
    
    return {
        "message": "Payment successful",
        "payment_id": payment["id"],
        "order_ids": order_ids,
        "amount": final_amount
    }


@api_router.get("/customer/orders", response_model=List[OrderResponse])
async def get_my_orders(current_user: dict = Depends(get_current_user)):
    """Get user's orders"""
    user_id = current_user["sub"]
    
    orders = await db.orders.find({"user_id": user_id}, {"_id": 0}).to_list(1000)
    
    # Enrich with kitchen name
    for order in orders:
        chef = await db.chef_profiles.find_one({"id": order["chef_id"]}, {"_id": 0})
        if chef:
            order['kitchen_name'] = chef['kitchen_name']
        
        user = await get_user_by_id(user_id)
        if user:
            order['user_name'] = user['name']
            order['user_email'] = user['email']
            order['user_phone'] = user.get('phone', '')
        
        order['delivery_date'] = order['delivery_date'].isoformat() if isinstance(order['delivery_date'], date) else order['delivery_date']
        order['created_at'] = order['created_at'] if isinstance(order['created_at'], str) else order['created_at'].isoformat()
    
    return [OrderResponse(**order) for order in orders]


# ============= ADMIN ROUTES =============

async def verify_admin(current_user: dict = Depends(get_current_user)):
    """Verify user is admin"""
    if current_user.get("role") != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user


@api_router.get("/admin/users", response_model=List[UserResponse])
async def get_all_users(admin: dict = Depends(verify_admin)):
    """Get all users"""
    users = await db.users.find({}, {"_id": 0, "password_hash": 0, "verification_code": 0}).to_list(1000)
    return [UserResponse(**user) for user in users]


@api_router.delete("/admin/users/{user_id}")
async def delete_user(user_id: str, admin: dict = Depends(verify_admin)):
    """Delete a user"""
    result = await db.users.delete_one({"id": user_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {"message": "User deleted successfully"}


@api_router.get("/admin/chef-applications", response_model=List[ChefProfileResponse])
async def get_chef_applications(
    status: Optional[ChefStatus] = None,
    admin: dict = Depends(verify_admin)
):
    """Get all chef applications"""
    query = {}
    if status:
        query["status"] = status
    
    chefs = await db.chef_profiles.find(query, {"_id": 0}).to_list(1000)
    
    # Add user details
    for chef in chefs:
        user = await get_user_by_id(chef["user_id"])
        if user:
            chef['user_name'] = user['name']
            chef['user_email'] = user['email']
    
    return [ChefProfileResponse(**chef) for chef in chefs]


@api_router.patch("/admin/chefs/{chef_id}/approve")
async def approve_chef(chef_id: str, admin: dict = Depends(verify_admin)):
    """Approve a chef application"""
    result = await db.chef_profiles.update_one(
        {"id": chef_id},
        {"$set": {
            "status": ChefStatus.APPROVED,
            "updated_at": datetime.utcnow().isoformat()
        }}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Chef not found")
    
    # Get chef details
    chef = await db.chef_profiles.find_one({"id": chef_id}, {"_id": 0})
    user = await get_user_by_id(chef["user_id"])
    
    # Send notification (mocked)
    await send_email_mock(
        user["email"],
        "Chef Application Approved!",
        f"Congratulations! Your kitchen '{chef['kitchen_name']}' has been approved."
    )
    
    return {"message": "Chef approved successfully"}


@api_router.patch("/admin/chefs/{chef_id}/decline")
async def decline_chef(chef_id: str, admin: dict = Depends(verify_admin)):
    """Decline a chef application"""
    result = await db.chef_profiles.update_one(
        {"id": chef_id},
        {"$set": {
            "status": ChefStatus.DECLINED,
            "updated_at": datetime.utcnow().isoformat()
        }}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Chef not found")
    
    return {"message": "Chef application declined"}


@api_router.patch("/admin/chefs/{chef_id}/kitchen-name")
async def update_kitchen_name(
    chef_id: str,
    kitchen_name: str,
    admin: dict = Depends(verify_admin)
):
    """Update chef's kitchen name"""
    result = await db.chef_profiles.update_one(
        {"id": chef_id},
        {"$set": {
            "kitchen_name": kitchen_name,
            "updated_at": datetime.utcnow().isoformat()
        }}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Chef not found")
    
    return {"message": "Kitchen name updated successfully"}


@api_router.delete("/admin/chefs/{chef_id}")
async def delete_chef(chef_id: str, admin: dict = Depends(verify_admin)):
    """Delete a chef profile (allows re-registration)"""
    result = await db.chef_profiles.delete_one({"id": chef_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Chef not found")
    
    return {"message": "Chef profile deleted successfully"}


@api_router.get("/admin/orders", response_model=List[OrderResponse])
async def get_all_orders(admin: dict = Depends(verify_admin)):
    """Get all orders"""
    orders = await db.orders.find({}, {"_id": 0}).to_list(1000)
    
    # Enrich with details
    for order in orders:
        chef = await db.chef_profiles.find_one({"id": order["chef_id"]}, {"_id": 0})
        if chef:
            order['kitchen_name'] = chef['kitchen_name']
        
        user = await get_user_by_id(order["user_id"])
        if user:
            order['user_name'] = user['name']
            order['user_email'] = user['email']
            order['user_phone'] = user.get('phone', '')
        
        order['delivery_date'] = order['delivery_date'].isoformat() if isinstance(order['delivery_date'], date) else order['delivery_date']
        order['created_at'] = order['created_at'] if isinstance(order['created_at'], str) else order['created_at'].isoformat()
    
    return [OrderResponse(**order) for order in orders]


# ============= GENERAL ROUTES =============

@api_router.get("/")
async def root():
    return {"message": "Dabba Dreams API - Dil Se Dabba ❤️"}


@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Dabba Dreams"}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
