
# Heartly – System Architecture

## 1. Introduction
Heartly follows a modular client-server architecture. The frontend communicates with a Python backend, which coordinates AI generation, machine learning recommendations, location services, and database operations.

## 2. System Components

### 2.1 Frontend
Technology: React and Tailwind CSS

Responsibilities:
- Provide the user interface.
- Collect user preferences and information.
- Display generated letters and date recommendations.
- Display recommended locations on a map.

### 2.2 Backend
Technology: Python and FastAPI

Responsibilities:
- Receive requests from the frontend.
- Validate user inputs.
- Communicate with the AI model.
- Coordinate machine learning recommendations.
- Retrieve location information.
- Manage database operations.

### 2.3 AI Engine
Technology: Ollama with Qwen 2.5

Responsibilities:
- Generate personalized letters.
- Generate creative date ideas.
- Produce suggested date itineraries.

### 2.4 Machine Learning Engine
Technology: Python and Scikit-learn

Responsibilities:
- Analyze activity preferences.
- Calculate similarity between user interests and activities.
- Rank activities according to user preferences.
- Improve recommendations using feedback.

### 2.5 Location Services
Technology: OpenStreetMap and Leaflet

Responsibilities:
- Retrieve relevant real-world locations.
- Support location-based recommendations.
- Display recommended places on an interactive map.

### 2.6 Database
Technology: SQLite

Responsibilities:
- Store user preferences.
- Save generated letters.
- Save date plans.
- Store activity information and feedback.

## 3. System Workflow

1. The user interacts with the React frontend.
2. The frontend sends requests to the FastAPI backend.
3. The backend processes and validates requests.
4. The backend communicates with the appropriate services.
5. AI-generated content and recommendations are returned.
6. The backend stores relevant information in SQLite.
7. The frontend displays the results.

## 4. Architecture Design Principle

The system will use a modular structure. Each component will have a specific responsibility, making the application easier to develop, test, maintain, and extend.
