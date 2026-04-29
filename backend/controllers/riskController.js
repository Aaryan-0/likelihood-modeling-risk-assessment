import { runFullAssessment } from "../services/riskService.js";

export function calculateRisk(req, res) {
  try {
    const body = req.body || {};
    if (
      body.likelihood === undefined ||
      body.consequence === undefined ||
      body.mitigation === undefined
    ) {
      return res.status(400).json({
        error: "likelihood, consequence, and mitigation are required",
      });
    }
    const result = runFullAssessment(body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Risk calculation failed", detail: err.message });
  }
}
