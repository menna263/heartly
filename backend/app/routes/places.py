from fastapi import APIRouter, HTTPException
import requests

from app.services.places_service import find_nearby_places

router = APIRouter()


@router.get("/search")
def search_places(location: str, category: str):

    try:
        places = find_nearby_places(location, category)

        return {
            "success": True,
            "location": location,
            "category": category,
            "total": len(places),
            "places": places
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except requests.RequestException as error:
        print("Places service error:", error)

    raise HTTPException(
        status_code=503,
        detail="The location service is temporarily unavailable."
    )