import { useState } from "react";

export default function YelpSearch() {
  const [term, setTerm] = useState("");
  const [location, setLocation] = useState("");
  const [results, setResults] = useState([]);
  const [reviews, setReviews] = useState([]);

  const handleSearch = async () => {
    const res = await fetch(`http://localhost:8000/yelp/search?term=${term}&location=${location}`);
    const data = await res.json();
    setResults(data);
    setReviews([]); 
  };

  const handleShowReviews = async (id) => {
    try {
        const res = await fetch(`http://localhost:8000/yelp/reviews/${id}`);
        const data = await res.json();

        // Yelp API wraps reviews in an object, so make sure it's always an array
        if (Array.isArray(data)) {
        setReviews(data);
        } else if (data.reviews && Array.isArray(data.reviews)) {
        setReviews(data.reviews);
        } else {
        setReviews([]); // fallback in case of error
        }
    } catch (err) {
        console.error("Error fetching reviews", err);
        setReviews([]);
    }
    };

  return (
    <div className="p-4">
      <h1>Search Yelp Businesses</h1>
      <div>
        <input
          placeholder="Business Name"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <ul>
        {results.map((biz) => (
          <li key={biz.id}>
            <strong>{biz.name}</strong> ({biz.location.city})
            <button onClick={() => handleShowReviews(biz.id)}>Show Reviews</button>
          </li>
        ))}
      </ul>

      <div>
        {Array.isArray(reviews) && reviews.length > 0 ? (
            reviews.map((r, i) => (
            <div key={i} style={{ border: "1px solid #ccc", margin: "5px", padding: "5px" }}>
                <p><b>{r.user.name}</b>: {r.text}</p>
                <p>⭐ {r.rating}</p>
            </div>
            ))
        ) : (
            <p>No reviews found.</p>
        )}
        </div>
    </div>
  );
}
