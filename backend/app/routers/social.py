from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from datetime import datetime, timezone

from ..database import get_db
from .. import schemas, models, crud

router = APIRouter(prefix="/social", tags=["Social"])

@router.post("/posts", response_model=schemas.SocialPostOut)
def create_post(payload: schemas.SocialPostCreate, db: Session = Depends(get_db)):
    # safety: block “google” platform implicitly
    allowed = {"instagram", "linkedin", "tiktok"}
    if payload.platform not in allowed:
        raise HTTPException(status_code=400, detail="Unsupported platform")
    return crud.create_social_post(db, payload)

@router.get("/posts", response_model=list[schemas.SocialPostOut])
def list_posts(
    platform: str | None = Query(None),
    status: str | None = Query(None),
    db: Session = Depends(get_db),
):
    return crud.list_social_posts(db, platform, status)

@router.patch("/posts/{post_id}/status", response_model=schemas.SocialPostOut)
def set_status(post_id: int, payload: schemas.SocialPostStatusUpdate, db: Session = Depends(get_db)):
    post = crud.update_social_post_status(db, post_id, payload.status)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return post

@router.post("/posts/{post_id}/publish-now", response_model=schemas.SocialPostOut)
def publish_now(post_id: int, db: Session = Depends(get_db)):
    """Simulated publish: mark as published now.
       (Real API calls to Instagram/LinkedIn/TikTok can be wired here later.)"""
    post = db.query(models.SocialPost).get(post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    post.status = models.SocialStatus.published
    post.scheduled_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(post)
    return post
