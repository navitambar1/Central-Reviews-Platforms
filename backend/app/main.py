from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, engine
from .routers import locations, reviews, yelp, social

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(locations.router)
app.include_router(reviews.router)
app.include_router(yelp.router) 
app.include_router(social.router)

# ✅ Allow CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(locations.router)
app.include_router(reviews.router)

@app.get("/")
def root():
    return {"message": "Review Dashboard API is running"}
