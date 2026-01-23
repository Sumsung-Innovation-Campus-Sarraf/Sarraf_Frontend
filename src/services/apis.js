const API_BASE_URL = "http://localhost:8000";

export async function getHealth() {
  const res = await fetch(`${API_BASE_URL}/health`);
  if (!res.ok) throw new Error("Health check failed");
  return res.json();
}

export async function getModels() {
  const res = await fetch(`${API_BASE_URL}/models`);
  if (!res.ok) throw new Error("Failed to load models");
  return res.json();
}

export async function getLatestFeatures() {
  const res = await fetch(`${API_BASE_URL}/features/latest`);
  if (!res.ok) throw new Error("Failed to fetch features");
  return res.json();
}

export async function predictGold(data = {}) {
  const res = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Prediction failed");
  }

  return res.json();
}
