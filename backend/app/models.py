from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, func
from sqlalchemy import Enum as SqlEnum
from sqlalchemy.orm import relationship
from .database import Base
from datetime import datetime
from enum import Enum as PyEnum

################## Reviews ###################
class Location(Base):
    __tablename__ = "locations"
    id = Column(Integer, primary_key=True, index=True)
    franchise_name = Column(String(255), nullable=False)
    location_name = Column(String(255), nullable=False)
    yelp_business_id = Column(String(255))
    created_at = Column(DateTime, default=datetime.utcnow)

    reviews = relationship("Review", back_populates="location")

class Review(Base):
    __tablename__ = "reviews"
    id = Column(Integer, primary_key=True, index=True)
    location_id = Column(Integer, ForeignKey("locations.id"))
    provider = Column(String(50), nullable=False)  # yelp
    review_id = Column(String(255))
    rating = Column(Integer)
    text = Column(Text)
    author = Column(String(255))
    created_at = Column(DateTime)
    retrieved_at = Column(DateTime, default=datetime.utcnow)

    location = relationship("Location", back_populates="reviews")

################### Social Media #################
class SocialPlatform(str, PyEnum):
    instagram = "instagram"
    linkedin = "linkedin"
    tiktok = "tiktok"   

class SocialStatus(str, PyEnum):
    draft = "draft"
    scheduled = "scheduled"
    published = "published"
    failed = "failed"
    cancelled = "cancelled"

class SocialPost(Base):
    __tablename__ = "social_posts"
    id = Column(Integer, primary_key=True, index=True)
    platform = Column(SqlEnum(SocialPlatform), nullable=False, index=True)
    content = Column(Text, nullable=False)
    image_url = Column(String(500), nullable=True)
    scheduled_at = Column(DateTime(timezone=True), nullable=True)
    status = Column(SqlEnum(SocialStatus), nullable=False, default=SocialStatus.scheduled)
    location_id = Column(Integer, ForeignKey("locations.id"), nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    location = relationship("Location")


