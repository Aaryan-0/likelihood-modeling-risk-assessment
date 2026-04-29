/**
 * Hazard data shape and validation helpers.
 * Keeps API responses consistent for frontend consumption (HCI: consistency and standards).
 */

export const HAZARD_TYPES = [
  "operational",
  "environmental",
  "equipment",
  "human_factor",
  "security",
];

export const CATEGORIES = [
  "fires",
  "chemical",
  "natural",
  "infrastructure",
  "biological",
];

/**
 * @param {object} raw
 * @returns {boolean}
 */
export function isValidHazardShape(raw) {
  return (
    raw &&
    typeof raw.id === "string" &&
    typeof raw.likelihood === "number" &&
    typeof raw.consequence === "number" &&
    typeof raw.mitigation === "number"
  );
}

/**
 * @param {number} likelihood 0–10 scale
 * @param {number} consequence 0–10 scale
 * @param {number} mitigation 0–100 percent effectiveness
 * @returns {number}
 */
export function computeRiskScore(likelihood, consequence, mitigation) {
  const m = Math.min(100, Math.max(0, mitigation));
  return likelihood * consequence * (1 - m / 100);
}
