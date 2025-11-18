from fastapi import APIRouter, HTTPException, status, Depends
from datetime import datetime, timedelta
from database import get_database
from models.invitation import InvitationInDB
from pydantic import BaseModel
from typing import Optional
from utils.auth_dependency import get_current_parent
import uuid
import random
import string


router = APIRouter(prefix="/api/v1/invitations", tags=["Invitations"])


# Request/Response Schemas
class CreateInvitationRequest(BaseModel):
    """Request schema for creating an invitation."""
    child_id: str
    email: Optional[str] = None


class CreateInvitationResponse(BaseModel):
    """Response schema for created invitation."""
    invite_code: str
    invite_link: str


class ValidateInvitationResponse(BaseModel):
    """Response schema for invitation validation."""
    valid: bool
    parent_name: str
    child_name: str


def generate_invite_code(length: int = 8) -> str:
    """Generate a random alphanumeric invite code."""
    characters = string.ascii_uppercase + string.digits
    return ''.join(random.choice(characters) for _ in range(length))


@router.post("/create", response_model=CreateInvitationResponse)
async def create_invitation(
    request: CreateInvitationRequest,
    current_user: dict = Depends(get_current_parent)
):
    """
    Create a student invitation for a child.
    Parent creates invitation with unique code and link.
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
    
    # Check if child already has a student linked
    if child.get("student_id"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This child already has a student account linked"
        )
    
    # Generate unique invite code
    invite_code = generate_invite_code()
    
    # Ensure code is unique
    while await db.invitations.find_one({"invite_code": invite_code}):
        invite_code = generate_invite_code()
    
    # Create invitation
    invitation_data = InvitationInDB(
        invite_code=invite_code,
        parent_id=current_user["user_id"],
        child_id=request.child_id,
        email=request.email,
        used=False,
        expires_at=datetime.utcnow() + timedelta(days=30),
        created_at=datetime.utcnow()
    )
    
    # Insert into database
    await db.invitations.insert_one(invitation_data.model_dump())
    
    # Generate invite link (frontend URL)
    # In production, this would be the actual frontend URL
    invite_link = f"http://localhost:5173/student/join?code={invite_code}"
    
    return CreateInvitationResponse(
        invite_code=invite_code,
        invite_link=invite_link
    )


@router.get("/{code}", response_model=ValidateInvitationResponse)
async def validate_invitation(code: str):
    """
    Validate an invitation code and return parent/child information.
    This endpoint does not require authentication.
    """
    db = get_database()
    
    # Find invitation
    invitation = await db.invitations.find_one({"invite_code": code})
    
    if not invitation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Invalid invitation code"
        )
    
    # Check if already used
    if invitation.get("used"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invitation code already used"
        )
    
    # Check if expired
    if datetime.utcnow() > invitation.get("expires_at"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invitation code expired"
        )
    
    # Get parent information
    parent = await db.users.find_one({"user_id": invitation["parent_id"]})
    if not parent:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Parent not found"
        )
    
    # Get child information
    child = await db.children.find_one({"child_id": invitation["child_id"]})
    if not child:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Child not found"
        )
    
    # Return validation response
    parent_name = f"{parent['first_name']} {parent['last_name']}"
    child_name = f"{child['first_name']} {child['last_name']}"
    
    return ValidateInvitationResponse(
        valid=True,
        parent_name=parent_name,
        child_name=child_name
    )