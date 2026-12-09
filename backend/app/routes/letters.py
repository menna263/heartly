import requests
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.ai_service import generate_letter

router = APIRouter()


class LetterRequest(BaseModel):
    interests: str
    occasion: str
    tone: str
    personality: str
    relationship: str
    personal_message: str


@router.post("/generate")
def create_letter(request: LetterRequest):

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

        return {
            "success": True,
            "letter": letter
        }

    except requests.RequestException:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to the local AI model."
        )
