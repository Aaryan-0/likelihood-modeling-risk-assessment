import "./RiskMatrix.css";

/**
 * Risk matrix — 5×5 style heat bands (likelihood vs consequence) for rapid pattern matching.
 * Situation awareness: supports Endsley Level 2 (comprehension) by clustering hazards visually.
 */

const LIKELIHOOD_BUCKETS = ["Rare", "Unlikely", "Possible", "Likely", "Almost certain"];
const CONSEQUENCE_BUCKETS = ["Negligible", "Minor", "Moderate", "Major", "Severe"];

function scoreToIndex(score, max = 10) {
  const n = Math.max(0, Math.min(max, score));
  const idx = Math.floor((n / max) * 5);
  return Math.min(4, idx);
}

function cellColor(li, ci) {
  const level = li + ci;
  if (level >= 7) return "var(--risk-critical)";
  if (level >= 5) return "var(--risk-high)";
  if (level >= 3) return "var(--risk-medium)";
  return "var(--risk-low)";
}

export default function RiskMatrix({ hazards }) {
  const grid = Array.from({ length: 5 }, () => Array(5).fill(0));

  for (const h of hazards) {
    const li = scoreToIndex(h.likelihood);
    const ci = scoreToIndex(h.consequence);
    grid[4 - li][ci] += 1;
  }

  return (
    <section className="risk-matrix" aria-labelledby="risk-matrix-title">
      <div className="risk-matrix__head">
        <h2 id="risk-matrix-title">Risk matrix</h2>
        <p className="risk-matrix__sub">
          Count of hazards per likelihood × consequence bucket (HCI: Gestalt grouping by color).
        </p>
      </div>
      <div className="risk-matrix__wrap">
        <div className="risk-matrix__y-label">Likelihood ↑</div>
        <div className="risk-matrix__grid">
          {grid.map((row, ri) =>
            row.map((count, ci) => {
              const li = 4 - ri;
              const bg = cellColor(li, ci);
              return (
                <div
                  key={`${ri}-${ci}`}
                  className="risk-matrix__cell"
                  style={{
                    background: count ? bg : "var(--surface-2)",
                    opacity: count ? 0.92 : 0.35,
                    borderColor: "rgba(255,255,255,0.08)",
                  }}
                  title={`${LIKELIHOOD_BUCKETS[li]} / ${CONSEQUENCE_BUCKETS[ci]}: ${count}`}
                >
                  <span className="risk-matrix__cell-count">{count || "—"}</span>
                </div>
              );
            })
          )}
        </div>
        <div className="risk-matrix__x-labels">
          {CONSEQUENCE_BUCKETS.map((c) => (
            <span key={c} className="risk-matrix__x-tick">
              {c}
            </span>
          ))}
        </div>
        <div className="risk-matrix__legend">
          <span>
            <i style={{ background: "var(--risk-low)" }} /> Low
          </span>
          <span>
            <i style={{ background: "var(--risk-medium)" }} /> Medium
          </span>
          <span>
            <i style={{ background: "var(--risk-high)" }} /> High
          </span>
          <span>
            <i style={{ background: "var(--risk-critical)" }} /> Critical
          </span>
        </div>
      </div>
    </section>
  );
}
