from pydantic import BaseModel
from datetime import datetime
from typing import Optional, Literal, List

################ Reviews ###############
class ReviewBase(BaseModel):
    rating: int
    text: str
    author: str
    created_at: datetime

class ReviewCreate(ReviewBase):
    location_id: int
    provider: str
    review_id: str

class ReviewOut(ReviewBase):
    id: int
    location_id: int
    provider: str
    review_id: str
    retrieved_at: datetime

    class Config:
        orm_mode = True

class LocationBase(BaseModel):
    franchise_name: str
    location_name: str
    yelp_business_id: Optional[str] = None

class LocationCreate(LocationBase):
    pass

class LocationOut(LocationBase):
    id: int
    created_at: datetime
    reviews: List[ReviewOut] = []

    class Config:
        orm_mode = True
        
################## Social Media #################
class SocialPostBase(BaseModel):
    platform: Literal["instagram", "linkedin", "tiktok"]
    content: str
    image_url: Optional[str] = None
    scheduled_at: Optional[datetime] = None
    location_id: Optional[int] = None

class SocialPostCreate(SocialPostBase):
    status: Optional[Literal["draft", "scheduled"]] = "scheduled"

class SocialPostOut(SocialPostBase):
    id: int
    status: Literal["draft", "scheduled", "published", "failed", "cancelled"]
    created_at: datetime
    updated_at: datetime
    class Config:
        orm_mode = True

class SocialPostStatusUpdate(BaseModel):
    status: Literal["draft", "scheduled", "published", "failed", "cancelled"]
