/**
 * Monte Carlo Simulation (MCS) — placeholder service.
 * In production: sample distributions for likelihood/consequence, uncertainty bands.
 */

/**
 * @param {object} context { likelihoodMean, consequenceMean, mitigationMean, iterations?: number }
 * @returns {{ meanRisk: number, p90Risk: number, samples: number }}
 */
export function runMonteCarlo(context) {
  const iterations = Math.min(10_000, Math.max(100, context.iterations ?? 500));
  const like = Number(context.likelihoodMean) || 0;
  const cons = Number(context.consequenceMean) || 0;
  const mit = Number(context.mitigationMean) ?? 0;

  const risks = [];
  let sum = 0;
  for (let i = 0; i < iterations; i++) {
    const l = Math.min(10, Math.max(0, like + (Math.random() - 0.5) * 1.2));
    const c = Math.min(10, Math.max(0, cons + (Math.random() - 0.5) * 1.2));
    const m = Math.min(100, Math.max(0, mit + (Math.random() - 0.5) * 10));
    const r = l * c * (1 - m / 100);
    risks.push(r);
    sum += r;
  }
  risks.sort((a, b) => a - b);
  const meanRisk = sum / iterations;
  const p90Idx = Math.floor(iterations * 0.9);
  const p90Risk = risks[p90Idx] ?? meanRisk;

  return {
    meanRisk: Math.round(meanRisk * 100) / 100,
    p90Risk: Math.round(p90Risk * 100) / 100,
    samples: iterations,
  };
}
