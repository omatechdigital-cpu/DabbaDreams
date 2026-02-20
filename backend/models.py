from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import List, Optional, Literal
from datetime import datetime, date
from enum import Enum
import uuid


# Enums
class UserRole(str, Enum):
    CUSTOMER = "customer"
    CHEF = "chef"
    ADMIN = "admin"


class ChefStatus(str, Enum):
    PENDING = "pending"
    APPROVED = "approved"
    DECLINED = "declined"


class MealType(str, Enum):
    BREAKFAST = "breakfast"
    LUNCH = "lunch"
    EVENING_SNACKS = "evening_snacks"
    DINNER = "dinner"


class SubscriptionStatus(str, Enum):
    EDITABLE = "editable"
    LOCKED = "locked"
    CANCELLED = "cancelled"
    COMPLETED = "completed"


class OrderStatus(str, Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    PREPARING = "preparing"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"


# User Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    password_hash: str
    name: str
    phone: Optional[str] = None
    role: UserRole
    email_verified: bool = False
    verification_code: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str
    phone: Optional[str] = None
    role: UserRole = UserRole.CUSTOMER


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    email: EmailStr
    name: str
    phone: Optional[str] = None
    role: UserRole
    email_verified: bool


# Chef Models
class ChefProfile(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    kitchen_name: str
    fssai_number: str
    fssai_document_url: Optional[str] = None
    address: str
    city: str
    state: str
    pincode: str
    bio: Optional[str] = None
    status: ChefStatus = ChefStatus.PENDING
    is_online: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class ChefApplicationCreate(BaseModel):
    kitchen_name: str
    fssai_number: str
    address: str
    city: str
    state: str
    pincode: str
    bio: Optional[str] = None


class ChefProfileResponse(BaseModel):
    id: str
    user_id: str
    kitchen_name: str
    fssai_number: str
    address: str
    city: str
    state: str
    pincode: str
    bio: Optional[str] = None
    status: ChefStatus
    is_online: bool
    user_name: Optional[str] = None
    user_email: Optional[str] = None


# Menu/Dish Models
class Dish(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    chef_id: str
    name: str
    description: Optional[str] = None
    price: float
    meal_types: List[MealType]  # Can be served in multiple meal times
    is_vegetarian: bool = True
    image_url: Optional[str] = None
    is_available: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class DishCreate(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    meal_types: List[MealType]
    is_vegetarian: bool = True
    image_url: Optional[str] = None


class DishResponse(BaseModel):
    id: str
    chef_id: str
    name: str
    description: Optional[str] = None
    price: float
    meal_types: List[MealType]
    is_vegetarian: bool
    image_url: Optional[str] = None
    is_available: bool
    kitchen_name: Optional[str] = None


# Free Trial Models
class FreeTrial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    meal_type: MealType
    used_date: date
    chef_id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)


# Subscription Models
class Subscription(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    chef_id: str
    meal_type: MealType
    delivery_date: date
    status: SubscriptionStatus = SubscriptionStatus.EDITABLE
    is_free_trial: bool = False
    price: float = 0.0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class SubscriptionCreate(BaseModel):
    chef_id: str
    meal_type: MealType
    delivery_dates: List[date]  # Can select multiple dates
    is_free_trial: bool = False


class SubscriptionResponse(BaseModel):
    id: str
    user_id: str
    chef_id: str
    kitchen_name: Optional[str] = None
    meal_type: MealType
    delivery_date: str
    status: SubscriptionStatus
    is_free_trial: bool
    price: float


# Order Models
class Order(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    order_number: str = Field(default_factory=lambda: f"ORD-{uuid.uuid4().hex[:8].upper()}")
    user_id: str
    chef_id: str
    meal_type: MealType
    delivery_date: date
    dishes: List[str]  # List of dish IDs
    total_amount: float
    gst_amount: float = 0.0
    final_amount: float
    status: OrderStatus = OrderStatus.PENDING
    is_free_trial: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class OrderCreate(BaseModel):
    subscription_ids: List[str]  # Convert subscriptions to orders


class OrderResponse(BaseModel):
    id: str
    order_number: str
    user_id: str
    chef_id: str
    kitchen_name: Optional[str] = None
    user_name: Optional[str] = None
    user_email: Optional[str] = None
    user_phone: Optional[str] = None
    meal_type: MealType
    delivery_date: str
    total_amount: float
    gst_amount: float
    final_amount: float
    status: OrderStatus
    is_free_trial: bool
    created_at: str


# Payment Models
class Payment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    order_ids: List[str]
    amount: float
    payment_method: str = "razorpay"
    payment_status: str = "pending"  # pending, completed, failed
    razorpay_order_id: Optional[str] = None
    razorpay_payment_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# Email Verification
class EmailVerification(BaseModel):
    email: EmailStr
    code: str
