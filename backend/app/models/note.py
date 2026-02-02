from sqlalchemy import Column, String, Text, DateTime, JSON, Boolean
from datetime import datetime
from app.core.database import Base


class Note(Base):
    __tablename__ = "notes"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, nullable=False, index=True)
    title = Column(String, nullable=False)
    content = Column(Text)
    ai_summary = Column(Text)
    tags = Column(JSON)  # Store as JSON for SQLite compatibility
    linked_notes = Column(JSON)  # Double-link references as JSON
    file_url = Column(String)  # PDF file URL
    file_type = Column(String)  # pdf, md, etc.
    embedding = Column(JSON)  # Vector embedding as JSON
    metadata_ = Column("metadata", JSON)  # Renamed to avoid conflict
    is_public = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
