import os
import requests
from fastapi import APIRouter, Query, HTTPException

YELP_API_KEY = os.getenv("YELP_API_KEY")
YELP_BASE_URL = "https://api.yelp.com/v3"

headers = {"Authorization": f"Bearer {YELP_API_KEY}"}

router = APIRouter(prefix="/yelp", tags=["Yelp"])

@router.get("/search")
def search_business(term: str = Query(...), location: str = Query(...)):
    """Search businesses by name and location"""
    url = f"{YELP_BASE_URL}/businesses/search"
    params = {"term": term, "location": location, "limit": 5}
    response = requests.get(url, headers=headers, params=params)

    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.json())

    return response.json().get("businesses", [])


@router.get("/reviews/{business_id}")
def get_yelp_reviews(business_id: str):
    url = f"https://api.yelp.com/v3/businesses/{business_id}/reviews?limit=20&sort_by=yelp_sort"
    headers = {"Authorization": f"Bearer {YELP_API_KEY}"}
    response = requests.get(url, headers=headers)

    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.json())

    return response.json().get("reviews", [])
