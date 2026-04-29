import "./TrendChart.css";

/**
 * Trend chart — dummy series; Nielsen heuristic: match the real world (users expect time on X).
 * Progressive disclosure: summary chart here, export/reporting can be a later step.
 */

const SERIES = [
  { label: "Jan", v: 42 },
  { label: "Feb", v: 48 },
  { label: "Mar", v: 45 },
  { label: "Apr", v: 52 },
  { label: "May", v: 49 },
  { label: "Jun", v: 55 },
];

export default function TrendChart() {
  const max = Math.max(...SERIES.map((s) => s.v), 1);
  return (
    <section className="trend" aria-labelledby="trend-title">
      <div className="trend__head">
        <h2 id="trend-title">Risk trend (dummy)</h2>
        <p className="trend__sub">
          Synthetic monthly composite index — reduces clutter vs. raw hazard lists on the landing view.
        </p>
      </div>
      <div className="trend__chart" role="img" aria-label="Dummy bar chart of six monthly values">
        {SERIES.map((s) => (
          <div key={s.label} className="trend__col">
            <div
              className="trend__bar"
              style={{
                height: `${(s.v / max) * 100}%`,
                background:
                  s.v >= max * 0.92
                    ? "linear-gradient(180deg, var(--risk-high), var(--risk-critical))"
                    : "linear-gradient(180deg, var(--risk-medium), var(--risk-high))",
              }}
              title={`${s.label}: ${s.v}`}
            />
            <span className="trend__tick">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
