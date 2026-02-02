from fastapi import APIRouter, Depends, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import Optional
from app.core.database import get_db
from app.models.note import Note
import uuid

router = APIRouter()


@router.get("/")
async def get_notes(
    user_id: str,
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db)
):
    """
    Get user's notes
    """
    query = db.query(Note).filter(Note.user_id == user_id)
    total = query.count()
    notes = query.order_by(Note.updated_at.desc()).offset(skip).limit(limit).all()

    return {
        "total": total,
        "skip": skip,
        "limit": limit,
        "items": notes
    }


@router.post("/")
async def create_note(
    user_id: str = Form(...),
    title: str = Form(...),
    content: str = Form(""),
    file: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db)
):
    """
    Create a new note
    """
    note_id = str(uuid.uuid4())

    # TODO: Handle file upload and AI summary

    note = Note(
        id=note_id,
        user_id=user_id,
        title=title,
        content=content
    )

    db.add(note)
    db.commit()
    db.refresh(note)

    return note


@router.get("/search")
async def search_notes(
    user_id: str,
    query: str,
    db: Session = Depends(get_db)
):
    """
    Search notes using vector similarity
    """
    # TODO: Implement vector search
    notes = db.query(Note).filter(
        Note.user_id == user_id,
        Note.content.ilike(f"%{query}%")
    ).limit(10).all()

    return {"items": notes}
