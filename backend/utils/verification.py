import random
from datetime import datetime, timedelta
from config import settings


def generate_verification_code() -> str:
    """Generate a 6-digit verification code."""
    # For development, always return '123456' for easy testing
    # In production, this would generate a random code
    return "123456"
    # return str(random.randint(100000, 999999))


def get_verification_expiry() -> datetime:
    """Get the expiry time for a verification code."""
    return datetime.utcnow() + timedelta(seconds=settings.verification_code_expires_in)


def is_code_expired(expires_at: datetime) -> bool:
    """Check if a verification code has expired."""
    return datetime.utcnow() > expires_at