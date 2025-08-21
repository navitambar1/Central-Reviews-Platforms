import { apiGet, apiPost } from "./index";

export async function listReviews(filters = {}) {
  let url = "/reviews";
  if (filters.location_id) url += `?location_id=${filters.location_id}`;
  return apiGet(url);
}

export async function listLocations() {
  return apiGet("/locations");
}

export async function addLocation(location) {
  return apiPost("/locations/", location);
}
