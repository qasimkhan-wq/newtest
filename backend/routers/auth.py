from fastapi import APIRouter, HTTPException, status, Depends
from datetime import datetime, timedelta
from database import get_database
from models.user import (
    ParentSignupRequest, ParentSignupResponse,
    ParentVerifyRequest, StudentSignupRequest, StudentSignupResponse,
    StudentVerifyRequest, LoginRequest, LogoutRequest, RefreshTokenRequest,
    AuthResponse, RefreshTokenResponse, LogoutResponse, MeResponse,
    UserResponse, UserRole, SubscriptionStatus
)
from models.refresh_token import RefreshTokenInDB
from utils.password import hash_password, verify_password
from utils.jwt import create_access_token, create_refresh_token, decode_token, hash_token
from utils.verification import generate_verification_code, get_verification_expiry, is_code_expired
from utils.auth_dependency import get_current_user
import uuid

router = APIRouter(prefix="/api/v1/auth", tags=["Authentication"])


@router.post("/parent/signup", response_model=ParentSignupResponse)
async def parent_signup(request: ParentSignupRequest):
    """
    Parent signup - Step 1: Enter phone number and receive verification code.
    """
    print(f"DEBUG SIGNUP: Received signup request for phone: {request.phone}")
    db = get_database()
    
    # Check if phone already exists
    existing_user = await db.users.find_one({"phone": request.phone})
    print(f"DEBUG SIGNUP: Existing user found: {existing_user is not None}")
    if existing_user and existing_user.get("verified"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Phone number already registered"
        )
    
    # Generate verification code
    verification_code = generate_verification_code()
    verification_expires = get_verification_expiry()
    
    # Create or update user
    user_id = str(uuid.uuid4())
    user_data = {
        "user_id": user_id,
        "role": UserRole.PARENT.value,
        "phone": request.phone,
        "verified": False,
        "verification_code": verification_code,
        "verification_expires": verification_expires,
        "subscription_status": SubscriptionStatus.FREE.value,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
        # Placeholder fields (will be filled in verification step)
        "first_name": "",
        "last_name": "",
        "email": "",
        "password_hash": ""
    }
    
    if existing_user:
        # Update existing unverified user
        await db.users.update_one(
            {"phone": request.phone},
            {"$set": user_data}
        )
        user_id = existing_user["user_id"]
    else:
        # Insert new user
        print(f"DEBUG SIGNUP: Inserting new user with user_id: {user_id}")
        result = await db.users.insert_one(user_data)
        print(f"DEBUG SIGNUP: Insert result: {result.inserted_id}")
    
    # Verify the user was created
    check_user = await db.users.find_one({"user_id": user_id})
    print(f"DEBUG SIGNUP: User verification after insert: {check_user is not None}")
    if check_user:
        print(f"DEBUG SIGNUP: Created user_id: {check_user.get('user_id')}")
    
    # In production, send SMS with verification code
    # For development, code is always "123456"
    
    return ParentSignupResponse(
        message="Verification code sent to your phone",
        user_id=user_id
    )


@router.post("/parent/verify", response_model=AuthResponse)
async def parent_verify(request: ParentVerifyRequest):
    """
    Parent signup - Step 2: Verify code and complete account setup.
    """
    print(f"DEBUG: Received verify request for user_id: {request.user_id}")
    db = get_database()
    
    # Find user
    user = await db.users.find_one({"user_id": request.user_id})
    print(f"DEBUG: User found: {user is not None}")
    if user:
        print(f"DEBUG: User data: user_id={user.get('user_id')}, verified={user.get('verified')}")
    if not user:
        print(f"DEBUG: User not found in database for user_id: {request.user_id}")
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Check if already verified
    if user.get("verified"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already verified"
        )
    
    # Verify code
    if user.get("verification_code") != request.code:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid verification code"
        )
    
    # Check expiry
    if is_code_expired(user.get("verification_expires")):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Verification code expired"
        )
    
    # Validate password length
    if len(request.password) < 8:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password must be at least 8 characters"
        )
    
    # Check if email already exists
    existing_email = await db.users.find_one({
        "email": request.email,
        "user_id": {"$ne": request.user_id}
    })
    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash password
    password_hash = hash_password(request.password)
    
    # Update user with account details
    await db.users.update_one(
        {"user_id": request.user_id},
        {
            "$set": {
                "first_name": request.first_name,
                "last_name": request.last_name,
                "email": request.email,
                "password_hash": password_hash,
                "verified": True,
                "verification_code": None,
                "verification_expires": None,
                "updated_at": datetime.utcnow()
            }
        }
    )
    
    # Get updated user
    user = await db.users.find_one({"user_id": request.user_id})
    
    # Generate tokens
    access_token = create_access_token({"sub": user["user_id"]})
    refresh_token, token_id, token_hash = create_refresh_token(user["user_id"])
    
    # Store refresh token
    refresh_token_data = RefreshTokenInDB(
        token_id=token_id,
        user_id=user["user_id"],
        token_hash=token_hash,
        expires_at=datetime.utcnow() + timedelta(seconds=2592000),
        revoked=False,
        created_at=datetime.utcnow()
    )
    await db.refresh_tokens.insert_one(refresh_token_data.model_dump())
    
    # Create user response
    user_response = UserResponse(
        user_id=user["user_id"],
        role=UserRole(user["role"]),
        first_name=user["first_name"],
        last_name=user["last_name"],
        email=user["email"],
        phone=user.get("phone"),
        verified=user["verified"],
        subscription_status=SubscriptionStatus(user["subscription_status"]),
        created_at=user["created_at"]
    )
    
    return AuthResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=user_response
    )


@router.post("/student/signup", response_model=StudentSignupResponse)
async def student_signup(request: StudentSignupRequest):
    """
    Student signup - Step 1: Enter invitation code and account details.
    """
    db = get_database()
    
    # Validate invitation code
    invitation = await db.invitations.find_one({"invite_code": request.invite_code})
    if not invitation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Invalid invitation code"
        )
    
    if invitation.get("used"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invitation code already used"
        )
    
    if datetime.utcnow() > invitation.get("expires_at"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invitation code expired"
        )
    
    # Check if email already exists
    existing_user = await db.users.find_one({"email": request.email})
    if existing_user and existing_user.get("verified"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Validate password length
    if len(request.password) < 8:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password must be at least 8 characters"
        )
    
    # Generate verification code
    verification_code = generate_verification_code()
    verification_expires = get_verification_expiry()
    
    # Hash password
    password_hash = hash_password(request.password)
    
    # Create user
    user_id = str(uuid.uuid4())
    user_data = {
        "user_id": user_id,
        "role": UserRole.STUDENT.value,
        "first_name": request.first_name,
        "last_name": request.last_name,
        "email": request.email,
        "password_hash": password_hash,
        "verified": False,
        "verification_code": verification_code,
        "verification_expires": verification_expires,
        "subscription_status": SubscriptionStatus.FREE.value,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    if existing_user:
        # Update existing unverified user
        await db.users.update_one(
            {"email": request.email},
            {"$set": user_data}
        )
        user_id = existing_user["user_id"]
    else:
        # Insert new user
        await db.users.insert_one(user_data)
    
    # Store invitation code with user_id for verification step
    await db.invitations.update_one(
        {"invite_code": request.invite_code},
        {"$set": {"pending_user_id": user_id}}
    )
    
    # In production, send email with verification code
    # For development, code is always "123456"
    
    return StudentSignupResponse(
        message="Verification code sent to your email",
        user_id=user_id
    )


@router.post("/student/verify", response_model=AuthResponse)
async def student_verify(request: StudentVerifyRequest):
    """
    Student signup - Step 2: Verify email code and complete signup.
    """
    db = get_database()
    
    # Find user
    user = await db.users.find_one({"user_id": request.user_id})
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Check if already verified
    if user.get("verified"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already verified"
        )
    
    # Verify code
    if user.get("verification_code") != request.code:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid verification code"
        )
    
    # Check expiry
    if is_code_expired(user.get("verification_expires")):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Verification code expired"
        )
    
    # Update user as verified
    await db.users.update_one(
        {"user_id": request.user_id},
        {
            "$set": {
                "verified": True,
                "verification_code": None,
                "verification_expires": None,
                "updated_at": datetime.utcnow()
            }
        }
    )
    
    # Find and update invitation
    invitation = await db.invitations.find_one({"pending_user_id": request.user_id})
    if invitation:
        await db.invitations.update_one(
            {"invite_code": invitation["invite_code"]},
            {
                "$set": {
                    "used": True,
                    "used_by": request.user_id,
                    "used_at": datetime.utcnow()
                },
                "$unset": {"pending_user_id": ""}
            }
        )
        
        # Link student to child record
        await db.children.update_one(
            {"child_id": invitation["child_id"]},
            {"$set": {"student_id": request.user_id}}
        )
    
    # Get updated user
    user = await db.users.find_one({"user_id": request.user_id})
    
    # Generate tokens
    access_token = create_access_token({"sub": user["user_id"]})
    refresh_token, token_id, token_hash = create_refresh_token(user["user_id"])
    
    # Store refresh token
    refresh_token_data = RefreshTokenInDB(
        token_id=token_id,
        user_id=user["user_id"],
        token_hash=token_hash,
        expires_at=datetime.utcnow() + timedelta(seconds=2592000),
        revoked=False,
        created_at=datetime.utcnow()
    )
    await db.refresh_tokens.insert_one(refresh_token_data.model_dump())
    
    # Create user response
    user_response = UserResponse(
        user_id=user["user_id"],
        role=UserRole(user["role"]),
        first_name=user["first_name"],
        last_name=user["last_name"],
        email=user["email"],
        phone=user.get("phone"),
        verified=user["verified"],
        subscription_status=SubscriptionStatus(user["subscription_status"]),
        created_at=user["created_at"]
    )
    
    return AuthResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=user_response
    )


@router.post("/login", response_model=AuthResponse)
async def login(request: LoginRequest):
    """
    Login endpoint for both parents and students.
    """
    db = get_database()
    
    # Find user by email
    user = await db.users.find_one({"email": request.email})
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Verify password
    if not verify_password(request.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Check if verified
    if not user.get("verified"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Account not verified"
        )
    
    # Generate tokens
    access_token = create_access_token({"sub": user["user_id"]})
    refresh_token, token_id, token_hash = create_refresh_token(user["user_id"])
    
    # Store refresh token
    refresh_token_data = RefreshTokenInDB(
        token_id=token_id,
        user_id=user["user_id"],
        token_hash=token_hash,
        expires_at=datetime.utcnow() + timedelta(seconds=2592000),
        revoked=False,
        created_at=datetime.utcnow()
    )
    await db.refresh_tokens.insert_one(refresh_token_data.model_dump())
    
    # Create user response
    user_response = UserResponse(
        user_id=user["user_id"],
        role=UserRole(user["role"]),
        first_name=user["first_name"],
        last_name=user["last_name"],
        email=user["email"],
        phone=user.get("phone"),
        verified=user["verified"],
        subscription_status=SubscriptionStatus(user["subscription_status"]),
        created_at=user["created_at"]
    )
    
    return AuthResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=user_response
    )


@router.post("/logout", response_model=LogoutResponse)
async def logout(request: LogoutRequest):
    """
    Logout endpoint - revokes refresh token.
    """
    db = get_database()
    
    # Decode refresh token
    payload = decode_token(request.refresh_token)
    if not payload or payload.get("type") != "refresh":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token"
        )
    
    token_id = payload.get("token_id")
    
    # Revoke token
    result = await db.refresh_tokens.update_one(
        {"token_id": token_id},
        {"$set": {"revoked": True}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Token not found or already revoked"
        )
    
    return LogoutResponse(message="Logged out successfully")


@router.post("/refresh", response_model=RefreshTokenResponse)
async def refresh_token(request: RefreshTokenRequest):
    """
    Refresh access token using refresh token.
    """
    db = get_database()
    
    # Decode refresh token
    payload = decode_token(request.refresh_token)
    if not payload or payload.get("type") != "refresh":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token"
        )
    
    user_id = payload.get("sub")
    token_id = payload.get("token_id")
    
    # Verify token in database
    token_hash = hash_token(request.refresh_token)
    stored_token = await db.refresh_tokens.find_one({
        "token_id": token_id,
        "token_hash": token_hash
    })
    
    if not stored_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token"
        )
    
    if stored_token.get("revoked"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has been revoked"
        )
    
    if datetime.utcnow() > stored_token.get("expires_at"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token expired"
        )
    
    # Generate new access token
    access_token = create_access_token({"sub": user_id})
    
    return RefreshTokenResponse(access_token=access_token)


@router.get("/me", response_model=MeResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    """
    Get current authenticated user profile.
    """
    user_response = UserResponse(
        user_id=current_user["user_id"],
        role=UserRole(current_user["role"]),
        first_name=current_user["first_name"],
        last_name=current_user["last_name"],
        email=current_user["email"],
        phone=current_user.get("phone"),
        verified=current_user["verified"],
        subscription_status=SubscriptionStatus(current_user["subscription_status"]),
        created_at=current_user["created_at"]
    )
    
    return MeResponse(
        user=user_response,
        role=UserRole(current_user["role"])
    )