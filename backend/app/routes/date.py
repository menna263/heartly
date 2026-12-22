from app.services.places_service import find_nearby_places
from app.services.date_service import generate_date_plan
from app.database import get_db
from app.models.date_plan import DatePlan
from app.models.user import User
from app.dependencies.auth_dependencies import get_current_user

from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
import requests


router = APIRouter()


class DateRequest(BaseModel):
    location: str
    budget: str
    interests: str
    occasion: str
    preferences: str


class CompleteDateRequest(DateRequest):
    category: str


# Save a generated date plan in SQLite
def save_date_plan(
    db: Session,
    request: DateRequest,
    date_plan: str,
    user_id: int,
    category=None,
    places=None,
    places_error=None
):
    new_plan = DatePlan(
        location=request.location,
        budget=request.budget,
        interests=request.interests,
        occasion=request.occasion,
        preferences=request.preferences,
        category=category,
        generated_plan=date_plan,
        places=places,
        places_error=places_error,
        user_id=user_id
    )

    db.add(new_plan)
    db.commit()
    db.refresh(new_plan)

    return new_plan


# Generate a basic date plan
@router.post("/plan")
def create_date_plan(
    request: DateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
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

    except requests.RequestException:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to the local AI model."
        )

    try:
        saved_plan = save_date_plan(
            db=db,
            request=request,
            date_plan=date_plan,
            user_id=current_user.id
        )

        return {
            "success": True,
            "date_plan": date_plan,
            "id": saved_plan.id,
            "message": "Date plan generated and saved successfully."
        }

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Date plan was generated but could not be saved."
        )


# Generate a date plan with nearby places
@router.post("/complete-plan")
def create_complete_date_plan(
    request: CompleteDateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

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

    # Step 3: Save the date plan and places
    try:
        saved_plan = save_date_plan(
            db=db,
            request=request,
            date_plan=date_plan,
            user_id=current_user.id,
            category=request.category,
            places=places,
            places_error=places_error
        )

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Date plan was generated but could not be saved."
        )

    # Step 4: Return the results
    return {
        "success": True,
        "id": saved_plan.id,
        "date_plan": date_plan,
        "places": places,
        "total_places": len(places),
        "places_error": places_error,
        "message": "Date plan generated and saved successfully."
    }


# Retrieve only the logged-in user's saved date plans
@router.get("/history")
def get_date_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    plans = (
        db.query(DatePlan)
        .filter(DatePlan.user_id == current_user.id)
        .order_by(DatePlan.created_at.desc())
        .all()
    )

    return {
        "success": True,
        "date_plans": [
            {
                "id": item.id,
                "location": item.location,
                "budget": item.budget,
                "occasion": item.occasion,
                "date_plan": item.generated_plan,
                "places": item.places or [],
                "places_error": item.places_error,
                "created_at": (
                    item.created_at.isoformat()
                    if item.created_at else None
                )
            }
            for item in plans
        ]
    }
@router.delete("/{plan_id}")
def delete_date_plan(
    plan_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    date_plan = (
        db.query(DatePlan)
        .filter(
            DatePlan.id == plan_id,
            DatePlan.user_id == current_user.id
        )
        .first()
    )

    if not date_plan:
        raise HTTPException(
            status_code=404,
            detail="Date plan not found."
        )

    db.delete(date_plan)
    db.commit()

    return {
        "success": True,
        "message": "Date plan deleted successfully."
    }