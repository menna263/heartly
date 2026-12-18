from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from datetime import datetime, timezone

from app.database import Base


class Letter(Base):
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    __tablename__ = "letters"

    id = Column(Integer, primary_key=True, index=True)

    interests = Column(String(500), nullable=False)
    occasion = Column(String(200), nullable=False)
    tone = Column(String(100), nullable=False)
    personality = Column(Text, nullable=False)
    relationship = Column(String(200), nullable=False)
    personal_message = Column(Text, nullable=False)

    generated_letter = Column(Text, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )
