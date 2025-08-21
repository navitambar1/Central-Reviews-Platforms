from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import schemas, crud
from ..database import get_db

router = APIRouter(prefix="/locations", tags=["locations"])

@router.post("/", response_model=schemas.LocationOut)
def create_location(location: schemas.LocationCreate, db: Session = Depends(get_db)):
    return crud.create_location(db, location)

@router.get("/", response_model=list[schemas.LocationOut])
def list_locations(db: Session = Depends(get_db)):
    return crud.get_locations(db)
