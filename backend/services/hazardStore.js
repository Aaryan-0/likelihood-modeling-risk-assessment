import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { computeRiskScore } from "../models/hazardModel.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, "..", "data", "hazards.json");

let cache = null;

export function loadHazards() {
  if (cache) return cache;
  const raw = fs.readFileSync(DATA_PATH, "utf8");
  cache = JSON.parse(raw);
  return cache;
}

export function enrichHazard(h) {
  const score = computeRiskScore(h.likelihood, h.consequence, h.mitigation);
  return {
    ...h,
    computedRisk: Math.round(score * 100) / 100,
  };
}

export function getAllEnriched() {
  return loadHazards().map(enrichHazard);
}

export function resetCacheForTests() {
  cache = null;
}
