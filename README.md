# Likelihood Modeling in Risk Assessment using HCI

Human–computer interaction (HCI) principles drive the layout and interaction design of this dashboard: **clear status visibility**, **low cognitive load**, **progressive disclosure**, and **consistent color semantics** for risk bands (red → orange → yellow → green).

## Overview

This project is a **GitHub-ready** starter that turns structured hazard data into an **at-a-glance risk cockpit**. A Node/Express API serves hazards and alert summaries; a React (Vite) frontend visualizes portfolio posture, a risk matrix, alerts, a mock heatmap, a dummy trend, and a detail modal that calls the integrated assessment endpoint.

## Problem Statement

Operational risk programs accumulate **complex models** (graphs, trees, simulations, FMEA worksheets). Stakeholders often cannot see **how quantitative methods relate to day-to-day priorities**. The problem is not only computation—it is **communication**: translating model outputs into **simple, trustworthy visuals** without hiding rigor entirely.

## Methodology

| Method | Role in this repo |
|--------|-------------------|
| **Bayesian Networks (BN)** | `bnService.js` adjusts likelihood using a prior and dependency count (placeholder). |
| **Fault Tree Analysis (FTA)** | `ftaService.js` combines child failure probabilities under OR/AND gates (placeholder). |
| **Event Tree Analysis (ETA)** | Documented for forward branching scenarios; extend the API with branch probabilities as needed. |
| **Monte Carlo Simulation (MCS)** | `mcsService.js` samples noisy L/C/M and reports mean and p90 risk (placeholder). |
| **FMEA** | `fmeaService.js` computes a simplified RPN-style priority (placeholder). |

All engines feed into **`POST /risk/calculate`**, while list views use the closed-form score **Risk = L × C × (1 − M/100)**.

## Features

- **50-record** `hazards.json` across categories: fires, chemical, natural, infrastructure, biological  
- **KPI cards** for inventory, mean risk, alerts, and prevailing band  
- **5×5 risk matrix** with R/O/Y/G cell semantics  
- **Alerts panel** with severity styling  
- **Mock heatmap** and **dummy trend** chart  
- **Modal** with hazard facts + JSON engine outputs (on demand)  
- **Category filters** on the register table  

## Tech stack

- **Frontend:** React 18, Vite 5, plain CSS  
- **Backend:** Node.js, Express 4, CORS  
- **Data:** JSON file 

## How to run

### Prerequisites

- Node.js 18+ recommended  

### Backend

```bash
cd backend
npm install
npm start
```

API default: `http://localhost:3001`  
- `GET /hazards`  
- `GET /alerts`  
- `POST /risk/calculate` with JSON `{ "likelihood": 5, "consequence": 6, "mitigation": 40 }`  

### Frontend

In a **second** terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies `/api` to the backend.

### Production build (frontend only)

```bash
cd frontend
npm run build
npm run preview
```

For a full production deploy, serve `frontend/dist` behind a static host and run the API separately, updating the frontend `fetch` base URL or reverse proxy as needed.

## Documentation

- **[docs/architecture.md](docs/architecture.md)** — components, data flow, API notes  

## Future scope

- Persist hazards in PostgreSQL or Mongo with versioning  
- Real BN/FTA/ETA graphs with visual editors (e.g. React Flow)  
- Authentication, roles, and audit trails  
- Calibration to organizational risk appetite and corporate color tokens  
- Export to PDF/HTML reports and integration with ticketing (Jira, ServiceNow)  

## License

MIT (or assign per your organization—this scaffold has no bundled license file by default).
