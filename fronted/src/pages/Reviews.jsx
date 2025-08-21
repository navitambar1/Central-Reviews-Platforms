import { useEffect, useState } from "react";
import { listReviews, listLocations } from "../api/reviews";
import ReviewCard from "../components/ReviewCard";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [locations, setLocations] = useState([]);
  const [filters, setFilters] = useState({ location_id: "" });

  useEffect(() => {
    listLocations().then(setLocations);
  }, []);

  useEffect(() => {
    listReviews(filters).then(setReviews);
  }, [filters]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Reviews</h1>
      <select onChange={(e) => setFilters({ location_id: e.target.value })}>
        <option value="">All Locations</option>
        {locations.map((l) => (
          <option key={l.id} value={l.id}>
            {l.franchise_name} - {l.location_name}
          </option>
        ))}
      </select>

      <div className="grid gap-4 mt-4">
        {reviews.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
    </div>
  );
}

