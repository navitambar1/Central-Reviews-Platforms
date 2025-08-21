import { useEffect, useState } from "react";
import { addLocation, listLocations } from "../api/reviews";

export default function Locations() {
  const [locations, setLocations] = useState([]);
  const [form, setForm] = useState({ franchise_name: "", location_name: "", yelp_business_id: "" });

  useEffect(() => {
    listLocations().then(setLocations);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addLocation(form);
    setForm({ franchise_name: "", location_name: "", yelp_business_id: "" });
    listLocations().then(setLocations);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Locations</h1>
      <form onSubmit={handleSubmit} className="mb-4 space-y-2">
        <input placeholder="Franchise Name" value={form.franchise_name}
               onChange={e => setForm({...form, franchise_name: e.target.value})}
               className="border p-2" />
        <input placeholder="Location Name" value={form.location_name}
               onChange={e => setForm({...form, location_name: e.target.value})}
               className="border p-2" />
        <input placeholder="Yelp Business ID" value={form.yelp_business_id}
               onChange={e => setForm({...form, yelp_business_id: e.target.value})}
               className="border p-2" />
        <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
          Add Location
        </button>
      </form>

      <ul>
        {locations.map((l) => (
          <li key={l.id}>
            {l.franchise_name} - {l.location_name} ({l.yelp_business_id})
          </li>
        ))}
      </ul>
    </div>
  );
}
