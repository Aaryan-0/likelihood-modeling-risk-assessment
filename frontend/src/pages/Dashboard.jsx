import { useCallback, useMemo, useState, useEffect } from "react";
import { fetchAlerts, fetchHazards } from "../api";
import KPICards from "../components/KPICards.jsx";
import RiskMatrix from "../components/RiskMatrix.jsx";
import AlertsPanel from "../components/AlertsPanel.jsx";
import HeatmapMock from "../components/HeatmapMock.jsx";
import TrendChart from "../components/TrendChart.jsx";
import HazardModal from "../components/HazardModal.jsx";
import "./Dashboard.css";

/**
 * Dashboard — primary workspace orchestrating data fetches and visualization.
 * Situation awareness: ordered layout (1) KPI posture, (2) spatial/mock context, (3) portfolio table.
 * Nielsen: recognition rather than recall — risk colors reused consistently across widgets.
 */

const CATEGORIES = ["all", "fires", "chemical", "natural", "infrastructure", "biological"];

function worstBand(hazards) {
  const order = { critical: 4, high: 3, medium: 2, low: 1 };
  let best = "low";
  let bestScore = 1;
  for (const h of hazards) {
    const s = h.computedRisk ?? 0;
    let b = "low";
    if (s >= 55) b = "critical";
    else if (s >= 35) b = "high";
    else if (s >= 18) b = "medium";
    if (order[b] > bestScore) {
      bestScore = order[b];
      best = b;
    }
  }
  return best;
}

export default function Dashboard() {
  const [hazards, setHazards] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loadingH, setLoadingH] = useState(true);
  const [loadingA, setLoadingA] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("all");
  const [modalHazard, setModalHazard] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoadingH(true);
      setError(null);
      try {
        const data = await fetchHazards();
        if (!cancelled) setHazards(data.hazards || []);
      } catch (e) {
        if (!cancelled) setError(e.message || "Failed to load hazards");
      } finally {
        if (!cancelled) setLoadingH(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoadingA(true);
      try {
        const data = await fetchAlerts();
        if (!cancelled) setAlerts(data.alerts || []);
      } catch {
        if (!cancelled) setAlerts([]);
      } finally {
        if (!cancelled) setLoadingA(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [hazards.length]);

  const filtered = useMemo(() => {
    if (category === "all") return hazards;
    return hazards.filter((h) => h.category === category);
  }, [hazards, category]);

  const kpis = useMemo(() => {
    const count = filtered.length;
    const meanRisk =
      count === 0
        ? 0
        : filtered.reduce((a, h) => a + (h.computedRisk || 0), 0) / count;
    return {
      count,
      meanRisk,
      alertCount: alerts.length,
      topBand: worstBand(filtered),
    };
  }, [filtered, alerts.length]);

  const openHazard = useCallback((id) => {
    const h = hazards.find((x) => x.id === id);
    if (h) setModalHazard(h);
  }, [hazards]);

  return (
    <div className="dashboard">
      <header className="dashboard__hero">
        <div>
          <p className="dashboard__eyebrow">Likelihood modeling · HCI cockpit</p>
          <h1 className="dashboard__title">Risk assessment dashboard</h1>
          <p className="dashboard__lede">
            Bayesian networks, fault trees, Monte Carlo, and FMEA outputs converge on a single
            interpretable score: <strong>Risk = L × C × (1 − M/100)</strong>.
          </p>
        </div>
        <div className="dashboard__badge-row" aria-label="Model coverage">
          {["BN", "FTA", "ETA", "MCS", "FMEA"].map((t) => (
            <span key={t} className="dashboard__pill">
              {t}
            </span>
          ))}
        </div>
      </header>

      {error && (
        <div className="dashboard__banner dashboard__banner--error" role="alert">
          {error}
        </div>
      )}

      <KPICards kpis={kpis} loading={loadingH} />

      <div className="dashboard__grid-2">
        <RiskMatrix hazards={filtered} />
        <AlertsPanel
          alerts={alerts}
          loading={loadingA}
          onSelectHazard={openHazard}
        />
      </div>

      <div className="dashboard__grid-2">
        <HeatmapMock />
        <TrendChart />
      </div>

      <section className="dashboard__table-section" aria-labelledby="table-title">
        <div className="dashboard__table-head">
          <h2 id="table-title">Hazard register</h2>
          <div className="dashboard__filters" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`dashboard__filter ${category === c ? "dashboard__filter--active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c === "all" ? "All" : c}
              </button>
            ))}
          </div>
        </div>

        <div className="dashboard__table-wrap">
          <table className="dashboard__table">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Location</th>
                <th scope="col">Category</th>
                <th scope="col">L</th>
                <th scope="col">C</th>
                <th scope="col">M%</th>
                <th scope="col">Risk</th>
              </tr>
            </thead>
            <tbody>
              {loadingH ? (
                <tr>
                  <td colSpan={7} className="dashboard__muted">
                    Loading hazards…
                  </td>
                </tr>
              ) : (
                filtered.map((h) => (
                  <tr
                    key={h.id}
                    className="dashboard__row"
                    onClick={() => setModalHazard(h)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setModalHazard(h);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open details for ${h.id}`}
                  >
                    <td>{h.id}</td>
                    <td>{h.location}</td>
                    <td>{h.category}</td>
                    <td>{h.likelihood}</td>
                    <td>{h.consequence}</td>
                    <td>{h.mitigation}</td>
                    <td>
                      <span
                        className="dashboard__risk-pill"
                        data-band={
                          (h.computedRisk ?? 0) >= 55
                            ? "critical"
                            : (h.computedRisk ?? 0) >= 35
                              ? "high"
                              : (h.computedRisk ?? 0) >= 18
                                ? "medium"
                                : "low"
                        }
                      >
                        {h.computedRisk?.toFixed(1)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <HazardModal
        hazard={modalHazard}
        open={Boolean(modalHazard)}
        onClose={() => setModalHazard(null)}
      />

      <footer className="dashboard__footer">
        <p>
          HCI note: filters and table sorting patterns support <em>progressive disclosure</em>; the modal
          reveals deeper model traces only on demand, limiting extraneous cognitive load.
        </p>
      </footer>
    </div>
  );
}
