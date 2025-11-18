from jose import JWTError, jwt
from datetime import datetime, timedelta
from typing import Optional, Dict
from config import settings
import uuid
import hashlib


def create_access_token(data: Dict[str, str]) -> str:
    """Create a JWT access token."""
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(seconds=settings.jwt_access_expires_in)
    to_encode.update({"exp": expire, "type": "access"})
    encoded_jwt = jwt.encode(to_encode, settings.jwt_secret, algorithm="HS256")
    return encoded_jwt


def create_refresh_token(user_id: str) -> tuple[str, str, str]:
    """
    Create a JWT refresh token.
    Returns: (token, token_id, token_hash)
    """
    token_id = str(uuid.uuid4())
    expire = datetime.utcnow() + timedelta(seconds=settings.jwt_refresh_expires_in)
    
    to_encode = {
        "sub": user_id,
        "token_id": token_id,
        "exp": expire,
        "type": "refresh"
    }
    
    token = jwt.encode(to_encode, settings.jwt_secret, algorithm="HS256")
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    
    return token, token_id, token_hash


def decode_token(token: str) -> Optional[Dict]:
    """Decode and verify a JWT token."""
    try:
        payload = jwt.decode(token, settings.jwt_secret, algorithms=["HS256"])
        return payload
    except JWTError:
        return None


def hash_token(token: str) -> str:
    """Hash a token for storage."""
    return hashlib.sha256(token.encode()).hexdigest()