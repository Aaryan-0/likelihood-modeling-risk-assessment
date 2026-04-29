import Dashboard from "./pages/Dashboard.jsx";
import "./App.css";

/**
 * App shell — single primary view supports situation awareness:
 * one coherent workspace vs. fragmented navigation (Endsley Level 1: perception).
 */
export default function App() {
  return (
    <div className="app">
      <Dashboard />
    </div>
  );
}
