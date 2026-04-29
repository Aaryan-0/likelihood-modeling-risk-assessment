import "./KPICards.css";

/**
 * KPI Cards — Nielsen: visibility of system status; users see aggregate risk posture at a glance.
 * Cognitive load: few numbers with clear labels vs. dense tables.
 */

function bandColor(band) {
  const map = {
    critical: "var(--risk-critical)",
    high: "var(--risk-high)",
    medium: "var(--risk-medium)",
    low: "var(--risk-low)",
    unknown: "var(--muted)",
  };
  return map[band] || map.unknown;
}

export default function KPICards({ kpis, loading }) {
  if (loading) {
    return (
      <section className="kpi-grid" aria-busy="true" aria-label="Loading KPIs">
        {[1, 2, 3, 4].map((k) => (
          <div key={k} className="kpi-card kpi-card--skeleton" />
        ))}
      </section>
    );
  }

  const items = [
    { label: "Hazards tracked", value: kpis.count, hint: "Inventory" },
    { label: "Mean risk score", value: kpis.meanRisk.toFixed(1), hint: "Likelihood × impact × residual" },
    { label: "Open alerts", value: kpis.alertCount, hint: "Thresholded items" },
    {
      label: "Top band",
      value: kpis.topBand.replace(/^\w/, (c) => c.toUpperCase()),
      hint: "Worst prevailing level",
      band: kpis.topBand,
    },
  ];

  return (
    <section className="kpi-grid" aria-label="Key performance indicators">
      {items.map((item) => (
        <article key={item.label} className="kpi-card">
          <p className="kpi-card__hint">{item.hint}</p>
          <p
            className="kpi-card__value"
            style={
              item.band
                ? { color: bandColor(item.band) }
                : undefined
            }
          >
            {item.value}
          </p>
          <h3 className="kpi-card__label">{item.label}</h3>
        </article>
      ))}
    </section>
  );
}
