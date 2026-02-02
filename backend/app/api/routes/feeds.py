from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.database import get_db
from app.models.feed import Feed

router = APIRouter()


@router.get("/")
async def get_feeds(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    source: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """
    Get feeds with pagination and filtering
    """
    query = db.query(Feed)

    if source:
        query = query.filter(Feed.source == source)

    if search:
        from sqlalchemy import or_
        query = query.filter(
            or_(
                Feed.title.ilike(f"%{search}%"),
                Feed.summary.ilike(f"%{search}%")
            )
        )

    total = query.count()
    feeds = query.order_by(Feed.published_at.desc()).offset(skip).limit(limit).all()

    return {
        "total": total,
        "skip": skip,
        "limit": limit,
        "items": feeds
    }


@router.get("/{feed_id}")
async def get_feed(feed_id: str, db: Session = Depends(get_db)):
    """
    Get a specific feed by ID
    """
    feed = db.query(Feed).filter(Feed.id == feed_id).first()
    if not feed:
        return {"error": "Feed not found"}, 404
    return feed
