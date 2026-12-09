
import requests

NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"

# Store successful searches during this running session
location_cache = {}


def search_location(location: str):

    location = location.strip()

    if not location:
        raise ValueError("Please enter a location.")

    # Check whether we already searched for this location
    if location.lower() in location_cache:
        return location_cache[location.lower()]

    response = requests.get(
        NOMINATIM_URL,
        params={
            "q": location,
            "format": "jsonv2",
            "limit": 1
        },
        headers={
            "User-Agent": "HeartlyProject/1.0"
        },
        timeout=15
    )

    response.raise_for_status()

    results = response.json()

    if not results:
        return None

    place = {
        "name": results[0]["display_name"],
        "latitude": float(results[0]["lat"]),
        "longitude": float(results[0]["lon"])
    }

    location_cache[location.lower()] = place

    return place
