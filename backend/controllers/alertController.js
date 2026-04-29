import { buildAlerts } from "../services/alertService.js";

export function listAlerts(req, res) {
  try {
    const payload = buildAlerts();
    res.json(payload);
  } catch (err) {
    res.status(500).json({ error: "Failed to build alerts", detail: err.message });
  }
}
