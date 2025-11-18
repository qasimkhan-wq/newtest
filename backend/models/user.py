from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime
from enum import Enum
import uuid


class UserRole(str, Enum):
    """User role enumeration."""
    PARENT = "parent"
    STUDENT = "student"


class SubscriptionStatus(str, Enum):
    """Subscription status enumeration."""
    FREE = "free"
    PREMIUM = "premium"


# Database Models (MongoDB documents)
class UserInDB(BaseModel):
    """User model as stored in MongoDB."""
    user_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    role: UserRole
    first_name: str
    last_name: str
    email: EmailStr
    phone: Optional[str] = None
    password_hash: str
    verified: bool = False
    verification_code: Optional[str] = None
    verification_expires: Optional[datetime] = None
    subscription_status: SubscriptionStatus = SubscriptionStatus.FREE
    subscription_unlocked_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# Request/Response Schemas
class ParentSignupRequest(BaseModel):
    """Parent signup request schema."""
    phone: str


class ParentSignupResponse(BaseModel):
    """Parent signup response schema."""
    message: str
    user_id: str


class ParentVerifyRequest(BaseModel):
    """Parent verification request schema."""
    user_id: str
    code: str
    first_name: str
    last_name: str
    email: EmailStr
    password: str


class StudentSignupRequest(BaseModel):
    """Student signup request schema."""
    invite_code: str
    first_name: str
    last_name: str
    email: EmailStr
    password: str


class StudentSignupResponse(BaseModel):
    """Student signup response schema."""
    message: str
    user_id: str


class StudentVerifyRequest(BaseModel):
    """Student verification request schema."""
    user_id: str
    code: str


class LoginRequest(BaseModel):
    """Login request schema."""
    email: EmailStr
    password: str


class LogoutRequest(BaseModel):
    """Logout request schema."""
    refresh_token: str


class RefreshTokenRequest(BaseModel):
    """Refresh token request schema."""
    refresh_token: str


class UserResponse(BaseModel):
    """User response schema (without sensitive data)."""
    user_id: str
    role: UserRole
    first_name: str
    last_name: str
    email: EmailStr
    phone: Optional[str] = None
    verified: bool
    subscription_status: SubscriptionStatus
    created_at: datetime


class AuthResponse(BaseModel):
    """Authentication response with tokens."""
    access_token: str
    refresh_token: str
    user: UserResponse


class RefreshTokenResponse(BaseModel):
    """Refresh token response."""
    access_token: str


class LogoutResponse(BaseModel):
    """Logout response."""
    message: str


class MeResponse(BaseModel):
    """Current user response."""
    user: UserResponse
    role: UserRole