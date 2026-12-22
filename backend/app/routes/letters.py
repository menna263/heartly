

import requests
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.services.ai_service import generate_letter
from app.database import get_db
from app.models.letter import Letter
from app.dependencies.auth_dependencies import get_current_user
from app.models.user import User

router = APIRouter()


class LetterRequest(BaseModel):
    interests: str
    occasion: str
    tone: str
    personality: str
    relationship: str
    personal_message: str


@router.post("/generate")
def create_letter(
    request: LetterRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    prompt = f"""
Write a personalized and meaningful letter.

Recipient's interests: {request.interests}
Occasion: {request.occasion}
Preferred tone: {request.tone}
Personality: {request.personality}
Relationship context: {request.relationship}
Personal message to include: {request.personal_message}

Make the letter natural, thoughtful, and specific.
Avoid repetitive and generic expressions.
"""

    try:
        letter = generate_letter(prompt)

        new_letter = Letter(
            interests=request.interests,
            occasion=request.occasion,
            tone=request.tone,
            personality=request.personality,
            relationship=request.relationship,
            personal_message=request.personal_message,
            generated_letter=letter,
            user_id=current_user.id
        )

        db.add(new_letter)
        db.commit()
        db.refresh(new_letter)

        return {
            "success": True,
            "letter": letter,
            "id": new_letter.id,
            "message": "Letter generated and saved successfully."
        }

    except requests.RequestException:
        db.rollback()
        raise HTTPException(
            status_code=503,
            detail="Could not connect to the local AI model."
        )

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="An error occurred while generating or saving your letter."
        )


@router.get("/history")
def get_letter_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    letters = (
        db.query(Letter)
        .filter(Letter.user_id == current_user.id)
        .order_by(Letter.created_at.desc())
        .all()
    )

    return {
        "success": True,
        "letters": [
            {
                "id": item.id,
                "occasion": item.occasion,
                "tone": item.tone,
                "letter": item.generated_letter,
                "created_at": item.created_at.isoformat()
                if item.created_at else None
            }
            for item in letters
        ]
    }
@router.delete("/{letter_id}")
def delete_letter(
    letter_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    letter = (
        db.query(Letter)
        .filter(
            Letter.id == letter_id,
            Letter.user_id == current_user.id
        )
        .first()
    )

    if not letter:
        raise HTTPException(
            status_code=404,
            detail="Letter not found."
        )

    db.delete(letter)
    db.commit()

    return {
        "success": True,
        "message": "Letter deleted successfully."
    }