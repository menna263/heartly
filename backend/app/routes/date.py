
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import requests

from app.services.date_service import generate_date_plan

router = APIRouter()


class DateRequest(BaseModel):
    location: str
    budget: str
    interests: str
    occasion: str
    preferences: str


@router.post("/plan")
def create_date_plan(request: DateRequest):

    prompt = f"""
    Create a personalized date plan using these details.

    Location: {request.location}
    Budget: {request.budget}
    Interests: {request.interests}
    Occasion: {request.occasion}
    Preferences: {request.preferences}

    Provide:
    1. Three creative date ideas.
    2. A suggested itinerary.
    3. An estimated budget breakdown.
    4. Practical suggestions.

    Keep the suggestions realistic and consider the user's budget.
    Do not invent specific venue names or claim prices are verified.
    """

    try:
        date_plan = generate_date_plan(prompt)

        return {
            "success": True,
            "date_plan": date_plan
        }

    except requests.RequestException:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to the local AI model."
        )
