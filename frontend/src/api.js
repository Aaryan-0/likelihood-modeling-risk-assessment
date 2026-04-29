/**
 * API client — central fetch reduces duplicated logic (consistency heuristic).
 * Uses Vite proxy: /api -> http://localhost:3001
 */

const BASE = "/api";

async function handleJson(res) {
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || res.statusText);
  }
  return res.json();
}

export async function fetchHazards() {
  const res = await fetch(`${BASE}/hazards`);
  return handleJson(res);
}

export async function fetchAlerts() {
  const res = await fetch(`${BASE}/alerts`);
  return handleJson(res);
}

export async function calculateRisk(body) {
  const res = await fetch(`${BASE}/risk/calculate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handleJson(res);
}
