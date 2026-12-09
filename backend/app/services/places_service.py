
import requests

from app.services.location_service import search_location

OVERPASS_URL = "https://overpass-api.de/api/interpreter"

CATEGORIES = {
    "cafes": ('amenity', 'cafe'),
    "restaurants": ('amenity', 'restaurant'),
    "parks": ('leisure', 'park')
}


def find_nearby_places(location: str, category: str):

    category = category.lower().strip()

    if category not in CATEGORIES:
        raise ValueError(
            "Choose cafes, restaurants, or parks."
        )

    coordinates = search_location(location)

    if coordinates is None:
        return []

    tag, value = CATEGORIES[category]

    latitude = coordinates["latitude"]
    longitude = coordinates["longitude"]

    query = f"""
    [out:json][timeout:25];
    (
      node["{tag}"="{value}"]
      (around:3000,{latitude},{longitude});

      way["{tag}"="{value}"]
      (around:3000,{latitude},{longitude});

      relation["{tag}"="{value}"]
      (around:3000,{latitude},{longitude});
    );
    out center tags;
    """

    response = requests.post(
        OVERPASS_URL,
        data={"data": query},
        headers={
            "User-Agent": "HeartlyProject/1.0"
        },
        timeout=90
    )

    response.raise_for_status()

    results = response.json()

    places = []

    for element in results.get("elements", []):

        tags = element.get("tags", {})

        name = tags.get("name")

        if not name:
            continue

        lat = element.get("lat")
        lon = element.get("lon")

        if lat is None or lon is None:
            center = element.get("center", {})
            lat = center.get("lat")
            lon = center.get("lon")

        if lat is None or lon is None:
            continue

        places.append({
            "name": name,
            "category": category,
            "latitude": lat,
            "longitude": lon
        })

    return places
