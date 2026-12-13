from app.services.places_service import find_nearby_places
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
class CompleteDateRequest(DateRequest):
     category: str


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

@router.post("/complete-plan")
def create_complete_date_plan(request: CompleteDateRequest):

    # Step 1: Generate the AI date plan
    try:
        date_plan = generate_date_plan(
            f"""
            Create a personalized date plan.

            Location: {request.location}
            Budget: {request.budget}
            Interests: {request.interests}
            Occasion: {request.occasion}
            Preferences: {request.preferences}

            Provide three creative date ideas,
            an itinerary, estimated budget breakdown,
            and practical suggestions.

            Do not invent specific venue names
            or claim prices are verified.
            """
        )

    except requests.RequestException:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to the local AI model."
        )

    # Step 2: Find nearby places
    places = []
    places_error = None

    try:
        places = find_nearby_places(
            request.location,
            request.category
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except requests.RequestException:
        places_error = "Nearby places are temporarily unavailable."

    # Step 3: Return the results
    return {
        "success": True,
        "date_plan": date_plan,
        "places": places,
        "total_places": len(places),
        "places_error": places_error
    }
