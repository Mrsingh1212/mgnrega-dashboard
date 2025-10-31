// src/api/api.js
const BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export async function fetchDistricts() {
  const res = await fetch(`${BASE}/api/mgnrega`);
  const data = await res.json();

  // Extract unique district names from the response
  const districts = [...new Set(data.map((item) => item.district_name))];

  return districts;
}

export async function fetchPerformance(district) {
  // Use district route defined in backend
  const res = await fetch(`${BASE}/api/mgnrega/district/${encodeURIComponent(district)}`);
  return res.json();
}

// If you haven't yet made a /locate route in backend, comment this out for now
export async function locateFromLatLon(lat, lon) {
  try {
    const res = await fetch(`${BASE}/api/mgnrega/locate?lat=${lat}&lon=${lon}`);
    return res.json();
  } catch (err) {
    console.error("Locate failed", err);
    return null;
  }
}
