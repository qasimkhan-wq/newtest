from pydantic import BaseModel
from datetime import datetime
import uuid


class RefreshTokenInDB(BaseModel):
    """Refresh token model as stored in MongoDB."""
    token_id: str = str(uuid.uuid4())
    user_id: str
    token_hash: str
    expires_at: datetime
    revoked: bool = False
    created_at: datetime = datetime.utcnow()