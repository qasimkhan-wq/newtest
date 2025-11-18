from fastapi import APIRouter, HTTPException, status, Depends
from datetime import datetime
from database import get_database
from models.chat_message import (
    StudentChatMessageRequest, ChatMessageResponse, ChatMessagesListResponse,
    ChatMessageInDB, ChatRole
)
from utils.auth_dependency import get_current_student
import uuid


router = APIRouter(prefix="/api/v1/student", tags=["Student"])


@router.post("/chat/messages", response_model=ChatMessageResponse)
async def save_student_chat_message(
    request: StudentChatMessageRequest,
    current_user: dict = Depends(get_current_student)
):
    """
    Save a student's chat response during onboarding.
    """
    db = get_database()
    
    # Create chat message
    message_data = ChatMessageInDB(
        message_id=str(uuid.uuid4()),
        user_id=current_user["user_id"],
        child_id=None,  # Students don't have child_id
        role=ChatRole.STUDENT,
        step=request.step.value,
        response=request.response,
        created_at=datetime.utcnow()
    )
    
    # Insert into database
    await db.chat_messages.insert_one(message_data.model_dump())
    
    # Return message response
    return ChatMessageResponse(
        message_id=message_data.message_id,
        user_id=message_data.user_id,
        child_id=message_data.child_id,
        role=message_data.role,
        step=message_data.step,
        response=message_data.response,
        created_at=message_data.created_at
    )


@router.get("/chat/messages", response_model=ChatMessagesListResponse)
async def get_student_chat_messages(
    current_user: dict = Depends(get_current_student)
):
    """
    Get all chat messages for the authenticated student.
    """
    db = get_database()
    
    # Find all messages for this student
    messages_cursor = db.chat_messages.find({
        "user_id": current_user["user_id"],
        "role": ChatRole.STUDENT.value
    }).sort("created_at", 1)  # Sort chronologically
    
    messages_list = await messages_cursor.to_list(length=None)
    
    # Convert to response format
    messages_responses = [
        ChatMessageResponse(
            message_id=msg["message_id"],
            user_id=msg["user_id"],
            child_id=msg.get("child_id"),
            role=ChatRole(msg["role"]),
            step=msg["step"],
            response=msg["response"],
            created_at=msg["created_at"]
        )
        for msg in messages_list
    ]
    
    return ChatMessagesListResponse(messages=messages_responses)