import { useState, useEffect } from "react";
import FormPanel from "./components/FormPanel";
import ResultPanel from "./components/ResultPanel";
import ScenarioList from "./components/ScenarioList";

export default function App() {
  const [results, setResults] = useState(null);
  const [scenarios, setScenarios] = useState([]);

  return (
    <div style={{ display: "flex", gap: "2rem", padding: "1rem" }}>
      <div style={{ flex: 1 }}>
        <FormPanel onResults={setResults} />
      </div>
      <div style={{ flex: 1 }}>
        <ResultPanel results={results} />
        <ScenarioList />
      </div>
    </div>
  );
}
