from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid


# Database Models (MongoDB documents)
class ChildInDB(BaseModel):
    """Child model as stored in MongoDB."""
    child_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    parent_id: str
    student_id: Optional[str] = None
    first_name: str
    last_name: str
    grade: str
    graduation_year: int
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# Request/Response Schemas
class AddChildRequest(BaseModel):
    """Request schema for adding a child."""
    first_name: str
    last_name: str
    grade: str
    graduation_year: int


class ChildResponse(BaseModel):
    """Response schema for child data."""
    child_id: str
    parent_id: str
    student_id: Optional[str] = None
    first_name: str
    last_name: str
    grade: str
    graduation_year: int
    created_at: datetime


class ChildrenListResponse(BaseModel):
    """Response schema for list of children."""
    children: list[ChildResponse]