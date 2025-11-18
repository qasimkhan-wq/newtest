from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from enum import Enum
import uuid


class ChatRole(str, Enum):
    """Chat role enumeration."""
    PARENT = "parent"
    STUDENT = "student"


class ParentChatStep(str, Enum):
    """Parent chat step enumeration."""
    ANXIETY = "anxiety"
    STRENGTHS = "strengths"
    ACADEMIC = "academic"
    PRIORITY = "priority"


class StudentChatStep(str, Enum):
    """Student chat step enumeration."""
    HELP = "help"
    CLASS = "class"
    GPA = "gpa"
    VIBE = "vibe"


# Database Models (MongoDB documents)
class ChatMessageInDB(BaseModel):
    """Chat message model as stored in MongoDB."""
    message_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    child_id: Optional[str] = None  # For parent chats
    role: ChatRole
    step: str  # Can be ParentChatStep or StudentChatStep value
    response: str
    created_at: datetime = Field(default_factory=datetime.utcnow)


# Request/Response Schemas
class ParentChatMessageRequest(BaseModel):
    """Request schema for saving parent chat message."""
    child_id: str
    step: ParentChatStep
    response: str


class StudentChatMessageRequest(BaseModel):
    """Request schema for saving student chat message."""
    step: StudentChatStep
    response: str


class ChatMessageResponse(BaseModel):
    """Response schema for chat message."""
    message_id: str
    user_id: str
    child_id: Optional[str] = None
    role: ChatRole
    step: str
    response: str
    created_at: datetime


class ChatMessagesListResponse(BaseModel):
    """Response schema for list of chat messages."""
    messages: list[ChatMessageResponse]