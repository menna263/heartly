
from sqlalchemy import Column, Integer, String, Text, DateTime, JSON,ForeignKey
from datetime import datetime, timezone

from app.database import Base


class DatePlan(Base):
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    __tablename__ = "date_plans"

    id = Column(Integer, primary_key=True, index=True)

    location = Column(String(300), nullable=False)
    budget = Column(String(100), nullable=False)
    interests = Column(Text, nullable=False)
    occasion = Column(String(200), nullable=False)
    preferences = Column(Text, nullable=False)

    category = Column(String(150), nullable=True)

    generated_plan = Column(Text, nullable=False)

    places = Column(JSON, nullable=True)
    places_error = Column(Text, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )
