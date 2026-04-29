/**
 * Failure Mode and Effects Analysis (FMEA) — placeholder service.
 * In production: RPN = severity × occurrence × detection; action tracking.
 */

/**
 * @param {object} context { severity, occurrence, detection } each 1–10 typical FMEA scales (simplified)
 * @returns {{ rpn: number, priority: 'high'|'medium'|'low', recommendation: string }}
 */
export function evaluateFMEA(context) {
  const s = Math.min(10, Math.max(1, Number(context.severity) || 5));
  const o = Math.min(10, Math.max(1, Number(context.occurrence) || 5));
  const d = Math.min(10, Math.max(1, Number(context.detection) || 5));
  const rpn = s * o * d;

  let priority = "medium";
  if (rpn >= 200) priority = "high";
  else if (rpn <= 80) priority = "low";

  const recommendation =
    priority === "high"
      ? "FMEA placeholder: escalate review, add detection controls, reduce occurrence."
      : priority === "low"
        ? "FMEA placeholder: monitor; document in risk register."
        : "FMEA placeholder: schedule mitigation within normal planning cycle.";

  return { rpn, priority, recommendation };
}
