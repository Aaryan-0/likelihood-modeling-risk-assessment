import { useEffect, useId, useState } from "react";
import { calculateRisk } from "../api";
import "./HazardModal.css";

/**
 * Hazard detail modal — progressive disclosure: core facts first, expandable engine outputs second.
 * Cognitive load: chunked sections with headings (Miller’s magic number — avoid long prose blocks).
 * Nielsen: user control & freedom (explicit close, Esc handled via native dialog where supported).
 */

function bandFromScore(score) {
  if (score >= 55) return { label: "Critical", color: "var(--risk-critical)" };
  if (score >= 35) return { label: "High", color: "var(--risk-high)" };
  if (score >= 18) return { label: "Medium", color: "var(--risk-medium)" };
  return { label: "Low", color: "var(--risk-low)" };
}

export default function HazardModal({ hazard, open, onClose }) {
  const titleId = useId();
  const [engines, setEngines] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!open || !hazard) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      setErr(null);
      setEngines(null);
      try {
        const res = await calculateRisk({
          likelihood: hazard.likelihood,
          consequence: hazard.consequence,
          mitigation: hazard.mitigation,
          priorBelief: 0.55,
          dependencies: [hazard.category, hazard.type],
          ftaGate: "OR",
          childFailureProbs: [0.12, 0.18, 0.09],
        });
        if (!cancelled) setEngines(res);
      } catch (e) {
        if (!cancelled) setErr(e.message || "Assessment failed");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, hazard]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !hazard) return null;

  const band = bandFromScore(hazard.computedRisk ?? 0);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="modal__head">
          <div>
            <p className="modal__eyebrow">Hazard</p>
            <h2 id={titleId} className="modal__title">
              {hazard.id} — {hazard.location}
            </h2>
          </div>
          <button type="button" className="modal__close" onClick={() => onClose?.()} aria-label="Close">
            ×
          </button>
        </header>

        <div className="modal__band" style={{ borderColor: band.color }}>
          <span className="modal__band-label" style={{ color: band.color }}>
            {band.label} risk
          </span>
          <span className="modal__band-score">{hazard.computedRisk?.toFixed(2) ?? "—"}</span>
        </div>

        <dl className="modal__facts">
          <div>
            <dt>Type</dt>
            <dd>{hazard.type}</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd>{hazard.category}</dd>
          </div>
          <div>
            <dt>Likelihood</dt>
            <dd>{hazard.likelihood}</dd>
          </div>
          <div>
            <dt>Consequence</dt>
            <dd>{hazard.consequence}</dd>
          </div>
          <div>
            <dt>Mitigation %</dt>
            <dd>{hazard.mitigation}</dd>
          </div>
          <div>
            <dt>Owner</dt>
            <dd>{hazard.ownerTeam}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{hazard.status}</dd>
          </div>
          <div>
            <dt>Last review</dt>
            <dd>{hazard.lastReview}</dd>
          </div>
        </dl>

        <p className="modal__notes">{hazard.controlNotes}</p>

        <section className="modal__engines" aria-label="Model outputs">
          <h3>Integrated engines (BN, FTA, MCS, FMEA)</h3>
          {loading && <p className="modal__muted">Running assessment…</p>}
          {err && <p className="modal__error">{err}</p>}
          {engines && !loading && (
            <pre className="modal__pre">{JSON.stringify(engines.engines, null, 2)}</pre>
          )}
        </section>
      </div>
    </div>
  );
}
