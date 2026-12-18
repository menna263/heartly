
import requests

from app.services.location_service import search_location


# Main and backup Overpass servers
OVERPASS_URLS = [
    "https://overpass-api.de/api/interpreter",
    "https://ethiopia.overpass.openplaceguide.org/api/interpreter"
]


# Available place categories
CATEGORIES = {
    "cafes": ("amenity", "cafe"),
    "restaurants": ("amenity", "restaurant"),
    "parks": ("leisure", "park")
}


def find_nearby_places(location: str, category: str):

    # Step 1: Validate the category
    category = category.lower().strip()

    if category not in CATEGORIES:
        raise ValueError(
            "Choose cafes, restaurants, or parks."
        )

    # Step 2: Find the location coordinates
    coordinates = search_location(location)

    if coordinates is None:
        return []

    # Step 3: Get the category information
    tag, value = CATEGORIES[category]

    latitude = coordinates["latitude"]
    longitude = coordinates["longitude"]

    # Step 4: Build the Overpass query
    query = f"""
    [out:json][timeout:25];
    (
      node["{tag}"="{value}"](around:3000,{latitude},{longitude});
      way["{tag}"="{value}"](around:3000,{latitude},{longitude});
      relation["{tag}"="{value}"](around:3000,{latitude},{longitude});
    );
    out center tags;
    """

    # Step 5: Try the main server and backup server
    last_error = None

    for server_url in OVERPASS_URLS:

        try:
            response = requests.post(
                server_url,
                data={"data": query},
                headers={
                    "User-Agent": "HeartlyProject/1.0"
                },
                timeout=90
            )

            response.raise_for_status()

            results = response.json()

            # Stop when a server succeeds
            break

        except requests.RequestException as error:
            last_error = error

    else:
        # Both servers failed
        raise last_error

    # Step 6: Extract nearby places
    places = []

    for element in results.get("elements", []):

        tags = element.get("tags", {})

        name = tags.get("name")

        if not name:
            continue

        # Get coordinates
        lat = element.get("lat")
        lon = element.get("lon")

        # Ways and relations may use center coordinates
        if lat is None or lon is None:

            center = element.get("center", {})

            lat = center.get("lat")
            lon = center.get("lon")

        # Skip places without coordinates
        if lat is None or lon is None:
            continue

        # Add the place to our results
        places.append({
            "name": name,
            "category": category,
            "latitude": lat,
            "longitude": lon
        })

    # Step 7: Return all found places
    return places
