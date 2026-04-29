/**
 * Fault Tree Analysis (FTA) — placeholder service.
 * In production: OR/AND gates, minimal cut sets, top-event probability.
 */

/**
 * @param {object} context { gate: 'OR'|'AND', childFailureProbs: number[] }
 * @returns {{ topEventProb: number, cutSetHint: string }}
 */
export function evaluateFaultTree(context) {
  const probs = Array.isArray(context.childFailureProbs)
    ? context.childFailureProbs.filter((p) => p >= 0 && p <= 1)
    : [0.1];
  const gate = context.gate === "AND" ? "AND" : "OR";

  let topEventProb;
  if (gate === "OR") {
    const product = probs.reduce((acc, p) => acc * (1 - p), 1);
    topEventProb = 1 - product;
  } else {
    topEventProb = probs.reduce((acc, p) => acc * p, 1);
  }

  return {
    topEventProb: Math.round(topEventProb * 10000) / 10000,
    cutSetHint:
      gate === "OR"
        ? "FTA OR-gate placeholder: any child can trigger the top event."
        : "FTA AND-gate placeholder: all children required for top event.",
  };
}
