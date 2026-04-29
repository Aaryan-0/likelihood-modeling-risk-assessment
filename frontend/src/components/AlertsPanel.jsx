import "./AlertsPanel.css";

/**
 * Alerts panel — progressive disclosure: summary list first; detail on row focus or hazard modal.
 * Nielsen: error prevention / recovery messaging via severity styling (red → green).
 */

const severityClass = {
  critical: "alerts-panel__item--critical",
  high: "alerts-panel__item--high",
  medium: "alerts-panel__item--medium",
  low: "alerts-panel__item--low",
};

export default function AlertsPanel({ alerts, loading, onSelectHazard }) {
  return (
    <section className="alerts-panel" aria-labelledby="alerts-title">
      <div className="alerts-panel__head">
        <h2 id="alerts-title">Alerts</h2>
        <span className="alerts-panel__badge" aria-live="polite">
          {loading ? "…" : alerts.length}
        </span>
      </div>
      {loading ? (
        <p className="alerts-panel__empty">Loading alerts…</p>
      ) : alerts.length === 0 ? (
        <p className="alerts-panel__empty">No threshold alerts. Portfolio within tolerance.</p>
      ) : (
        <ul className="alerts-panel__list">
          {alerts.map((a) => (
            <li
              key={a.id}
              className={`alerts-panel__item ${severityClass[a.severity] || ""}`}
            >
              <div className="alerts-panel__row">
                <span className="alerts-panel__sev">{a.severity}</span>
                <span className="alerts-panel__score">{a.score}</span>
              </div>
              <p className="alerts-panel__title">{a.title}</p>
              <p className="alerts-panel__msg">{a.message}</p>
              <button
                type="button"
                className="alerts-panel__link"
                onClick={() => onSelectHazard?.(a.hazardId)}
              >
                View hazard
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
