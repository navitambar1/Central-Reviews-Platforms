from sqlalchemy.orm import Session
from . import models, schemas

####################### Reviews #######################
def create_location(db: Session, location: schemas.LocationCreate):
    db_location = models.Location(**location.dict())
    db.add(db_location)
    db.commit()
    db.refresh(db_location)
    return db_location

def get_locations(db: Session):
    return db.query(models.Location).all()

def get_reviews(db: Session, location_id: int = None):
    query = db.query(models.Review)
    if location_id:
        query = query.filter(models.Review.location_id == location_id)
    return query.all()

############### Social Media ###################
def create_social_post(db: Session, data: schemas.SocialPostCreate) -> models.SocialPost:
    post = models.SocialPost(
        platform=data.platform,
        content=data.content,
        image_url=data.image_url,
        scheduled_at=data.scheduled_at,
        status=data.status or models.SocialStatus.scheduled,
        location_id=data.location_id,
    )
    db.add(post)
    db.commit()
    db.refresh(post)
    return post

def list_social_posts(db: Session, platform: str | None = None, status: str | None = None):
    q = db.query(models.SocialPost).order_by(models.SocialPost.created_at.desc())
    if platform:
        q = q.filter(models.SocialPost.platform == platform)
    if status:
        q = q.filter(models.SocialPost.status == status)
    return q.all()

def update_social_post_status(db: Session, post_id: int, status: str):
    post = db.query(models.SocialPost).get(post_id)
    if not post:
        return None
    post.status = status  # validated by schema before
    db.commit()
    db.refresh(post)
    return post
