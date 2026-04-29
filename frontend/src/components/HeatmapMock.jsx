import "./HeatmapMock.css";

/**
 * Mock facility heatmap — supports situation awareness (spatial aggregation is a common ops pattern).
 * Data is illustrative only; real HCI systems would bind to sensor GIS or floorplans.
 */

const ZONES = [
  { id: "N-1", label: "North hall", intensity: 0.85 },
  { id: "E-1", label: "East yard", intensity: 0.45 },
  { id: "C-1", label: "Central plant", intensity: 0.72 },
  { id: "W-1", label: "West lab", intensity: 0.58 },
  { id: "S-1", label: "South dock", intensity: 0.62 },
];

function heatColor(t) {
  if (t >= 0.75) return "var(--risk-critical)";
  if (t >= 0.6) return "var(--risk-high)";
  if (t >= 0.45) return "var(--risk-medium)";
  return "var(--risk-low)";
}

export default function HeatmapMock() {
  return (
    <section className="heatmap" aria-labelledby="heatmap-title">
      <div className="heatmap__head">
        <h2 id="heatmap-title">Facility heatmap</h2>
        <p className="heatmap__sub">
          Mock spatial load (red → green). Cognitive load: one glanceable map before tabular drill-down.
        </p>
      </div>
      <div className="heatmap__canvas" role="img" aria-label="Mock heatmap of five facility zones">
        {ZONES.map((z) => (
          <div
            key={z.id}
            className="heatmap__zone"
            style={{
              background: heatColor(z.intensity),
              opacity: 0.35 + z.intensity * 0.55,
            }}
            title={`${z.label}: relative load ${Math.round(z.intensity * 100)}%`}
          >
            <span className="heatmap__zone-id">{z.id}</span>
            <span className="heatmap__zone-label">{z.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
