from pydantic import BaseModel
from typing import Optional
from datetime import datetime
import uuid


class InvitationInDB(BaseModel):
    """Invitation model as stored in MongoDB."""
    invite_code: str
    parent_id: str
    child_id: str
    email: Optional[str] = None
    used: bool = False
    used_by: Optional[str] = None
    used_at: Optional[datetime] = None
    expires_at: datetime
    created_at: datetime = datetime.utcnow()