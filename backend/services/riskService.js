import { computeRiskScore } from "../models/hazardModel.js";
import { runBayesianRefinement } from "./bnService.js";
import { evaluateFaultTree } from "./ftaService.js";
import { runMonteCarlo } from "./mcsService.js";
import { evaluateFMEA } from "./fmeaService.js";

/**
 * Core risk per product requirement:
 * Risk = Likelihood × Consequence × (1 − Mitigation/100)
 * Scales: likelihood 0–10, consequence 0–10, mitigation 0–100 (%).
 */
export function calculateBaseRisk(likelihood, consequence, mitigation) {
  return computeRiskScore(likelihood, consequence, mitigation);
}

/**
 * @param {object} payload
 * @returns {object}
 */
export function runFullAssessment(payload) {
  const likelihood = toNum(payload.likelihood);
  const consequence = toNum(payload.consequence);
  const mitigation = toNum(payload.mitigation);

  const baseRisk = calculateBaseRisk(likelihood, consequence, mitigation);

  const bn = runBayesianRefinement({
    likelihood,
    consequence,
    priorBelief: payload.priorBelief,
    dependencies: payload.dependencies,
  });

  const fta = evaluateFaultTree({
    gate: payload.ftaGate ?? "OR",
    childFailureProbs: payload.childFailureProbs ?? [0.15, 0.08, 0.22],
  });

  const mcs = runMonteCarlo({
    likelihoodMean: bn.posteriorLikelihood,
    consequenceMean: consequence,
    mitigationMean: mitigation,
    iterations: payload.mcsIterations,
  });

  const fmea = evaluateFMEA({
    severity: Math.ceil(consequence),
    occurrence: Math.ceil(bn.posteriorLikelihood),
    detection: 10 - Math.floor(mitigation / 10),
  });

  const adjustedRisk = calculateBaseRisk(
    bn.posteriorLikelihood,
    consequence,
    mitigation
  );

  return {
    baseRisk: Math.round(baseRisk * 100) / 100,
    adjustedRisk: Math.round(adjustedRisk * 100) / 100,
    engines: {
      bayesianNetwork: bn,
      faultTreeAnalysis: fta,
      monteCarlo: mcs,
      fmea,
    },
    summary: {
      riskBand: bandFromScore(adjustedRisk),
      uncertaintyNote: `MCS mean ${mcs.meanRisk}, p90 ${mcs.p90Risk} (${mcs.samples} samples).`,
    },
  };
}

function toNum(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function bandFromScore(score) {
  if (score >= 60) return "critical";
  if (score >= 35) return "high";
  if (score >= 15) return "medium";
  return "low";
}
