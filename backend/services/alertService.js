import { getAllEnriched } from "./hazardStore.js";

const SEVERITY_ORDER = { critical: 4, high: 3, medium: 2, low: 1 };

function severityFromRisk(score) {
  if (score >= 55) return "critical";
  if (score >= 35) return "high";
  if (score >= 18) return "medium";
  return "low";
}

/**
 * @returns {{ alerts: object[], generatedAt: string }}
 */
export function buildAlerts() {
  const hazards = getAllEnriched();
  const alerts = hazards
    .filter((h) => h.computedRisk >= 18)
    .map((h) => ({
      id: `ALT-${h.id}`,
      hazardId: h.id,
      title: `${h.type} — ${h.location}`,
      severity: severityFromRisk(h.computedRisk),
      score: h.computedRisk,
      category: h.category,
      message: `Elevated likelihood-weighted risk (${h.computedRisk}). Review mitigation (${h.mitigation}%).`,
    }))
    .sort(
      (a, b) =>
        SEVERITY_ORDER[b.severity] - SEVERITY_ORDER[a.severity] ||
        b.score - a.score
    );

  return {
    alerts,
    generatedAt: new Date().toISOString(),
  };
}
