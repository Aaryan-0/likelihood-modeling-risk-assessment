import express from "express";
import cors from "cors";
import hazardsRouter from "./routes/hazards.js";
import riskRouter from "./routes/risk.js";
import alertsRouter from "./routes/alerts.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: ["http://localhost:5173", "http://127.0.0.1:5173"] }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "risk-assessment-hci-api" });
});

app.use("/hazards", hazardsRouter);
app.use("/risk", riskRouter);
app.use("/alerts", alertsRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`Risk API listening on http://localhost:${PORT}`);
});
