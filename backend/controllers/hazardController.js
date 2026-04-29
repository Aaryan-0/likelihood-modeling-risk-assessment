import { getAllEnriched } from "../services/hazardStore.js";

export function listHazards(req, res) {
  try {
    const data = getAllEnriched();
    res.json({ count: data.length, hazards: data });
  } catch (err) {
    res.status(500).json({ error: "Failed to load hazards", detail: err.message });
  }
}
