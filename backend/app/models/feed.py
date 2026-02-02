from sqlalchemy import Column, String, Text, DateTime, JSON
from datetime import datetime
from app.core.database import Base


class Feed(Base):
    __tablename__ = "feeds"

    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False)
    summary = Column(Text)
    ai_summary = Column(Text)
    source = Column(String, nullable=False)  # arxiv, github, huggingface
    url = Column(String, nullable=False)
    authors = Column(JSON)  # Store as JSON for SQLite compatibility
    tags = Column(JSON)  # Store as JSON for SQLite compatibility
    metadata_ = Column("metadata", JSON)  # Renamed to avoid conflict with SQLAlchemy
    embedding = Column(JSON)  # Vector embedding as JSON
    published_at = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
