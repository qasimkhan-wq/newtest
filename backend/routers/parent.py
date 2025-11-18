from fastapi import APIRouter, HTTPException, status, Depends
from datetime import datetime
from database import get_database
from models.child import (
    AddChildRequest, ChildResponse, ChildrenListResponse, ChildInDB
)
from models.chat_message import (
    ParentChatMessageRequest, ChatMessageResponse, ChatMessagesListResponse,
    ChatMessageInDB, ChatRole
)
from utils.auth_dependency import get_current_parent
import uuid

router = APIRouter(prefix="/api/v1/parent", tags=["Parent"])


@router.post("/children", response_model=ChildResponse)
async def add_child(
    request: AddChildRequest,
    current_user: dict = Depends(get_current_parent)
):
    """
    Add a child profile to the parent's account.
    """
    db = get_database()
    
    # Create child record
    child_data = ChildInDB(
        child_id=str(uuid.uuid4()),
        parent_id=current_user["user_id"],
        first_name=request.first_name,
        last_name=request.last_name,
        grade=request.grade,
        graduation_year=request.graduation_year,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )
    
    # Insert into database
    await db.children.insert_one(child_data.model_dump())
    
    # Return child response
    return ChildResponse(
        child_id=child_data.child_id,
        parent_id=child_data.parent_id,
        student_id=child_data.student_id,
        first_name=child_data.first_name,
        last_name=child_data.last_name,
        grade=child_data.grade,
        graduation_year=child_data.graduation_year,
        created_at=child_data.created_at
    )


@router.get("/children", response_model=ChildrenListResponse)
async def get_children(
    current_user: dict = Depends(get_current_parent)
):
    """
    Get all children linked to the parent's account.
    """
    db = get_database()
    
    # Find all children for this parent
    children_cursor = db.children.find({"parent_id": current_user["user_id"]})
    children_list = await children_cursor.to_list(length=None)
    
    # Convert to response format
    children_responses = [
        ChildResponse(
            child_id=child["child_id"],
            parent_id=child["parent_id"],
            student_id=child.get("student_id"),
            first_name=child["first_name"],
            last_name=child["last_name"],
            grade=child["grade"],
            graduation_year=child["graduation_year"],
            created_at=child["created_at"]
        )
        for child in children_list
    ]
    
    return ChildrenListResponse(children=children_responses)


@router.post("/chat/messages", response_model=ChatMessageResponse)
async def save_parent_chat_message(
    request: ParentChatMessageRequest,
    current_user: dict = Depends(get_current_parent)
):
    """
    Save a parent's chat response for a specific child.
    """
    db = get_database()
    
    # Verify the child belongs to this parent
    child = await db.children.find_one({
        "child_id": request.child_id,
        "parent_id": current_user["user_id"]
    })
    
    if not child:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Child not found or does not belong to this parent"
        )
    
    # Create chat message
    message_data = ChatMessageInDB(
        message_id=str(uuid.uuid4()),
        user_id=current_user["user_id"],
        child_id=request.child_id,
        role=ChatRole.PARENT,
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


@router.get("/chat/messages/{child_id}", response_model=ChatMessagesListResponse)
async def get_parent_chat_messages(
    child_id: str,
    current_user: dict = Depends(get_current_parent)
):
    """
    Get all chat messages for a specific child.
    """
    db = get_database()
    
    # Verify the child belongs to this parent
    child = await db.children.find_one({
        "child_id": child_id,
        "parent_id": current_user["user_id"]
    })
    
    if not child:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Child not found or does not belong to this parent"
        )
    
    # Find all messages for this child
    messages_cursor = db.chat_messages.find({
        "user_id": current_user["user_id"],
        "child_id": child_id,
        "role": ChatRole.PARENT.value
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