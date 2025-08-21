from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Optional
from .. import schemas, crud
from ..database import get_db

router = APIRouter(prefix="/reviews", tags=["reviews"])

@router.get("/", response_model=list[schemas.ReviewOut])
def list_reviews(location_id: Optional[int] = None, db: Session = Depends(get_db)):
    return crud.get_reviews(db, location_id)
