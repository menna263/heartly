from app.routes.places import router as places_router
from fastapi import FastAPI
from app.routes.health import router as health_router
from app.routes.letters import router as letters_router
from app.routes.date import router as dates_router
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.models.letter import Letter
from app.models.date_plan import DatePlan
from app.models.user import User
from app.routes.auth import router as auth_router
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Heartly API",
    description="AI-powered Love Letter Writer and Date Organizer",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Heartly!",
        "status": "Backend is running successfully"
    }


app.include_router(health_router, prefix="/api")
app.include_router(letters_router, prefix="/api/letters", tags=["Letters"])
app.include_router(dates_router, prefix="/api/dates", tags=["Date Planner"])
app.include_router(auth_router, prefix="/api/auth", tags=["Authentication"])
app.include_router(
    places_router,
    prefix="/api/places",
    tags=["Places"]
)
