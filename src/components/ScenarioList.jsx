import { useEffect, useState } from "react";
import { listScenarios, deleteScenario } from "../api";

export default function ScenarioList() {
  const [scenarios, setScenarios] = useState([]);
  const [reportScenario, setReportScenario] = useState(null); // ID of scenario to report

  const fetchScenarios = async () => {
    const data = await listScenarios();
    setScenarios(data);
  };

  useEffect(() => {
    fetchScenarios();
  }, []);

  const handleDelete = async (id) => {
    await deleteScenario(id);
    fetchScenarios();
  };

  return (
    <div>
      <h3>Saved Scenarios</h3>
      {scenarios.length === 0 && <p>No scenarios saved</p>}
      <ul>
        {scenarios.map((s) => (
          <li key={s._id}>
            {s.scenario_name}{" "}
            <button onClick={() => setReportScenario(s._id)}>Report</button>
            <button onClick={() => handleDelete(s._id)}>Delete</button>
          </li>
        ))}
      </ul>

      {/* Report Modal */}
      {reportScenario && (
        <ReportModal
          scenarioId={reportScenario}
          onClose={() => setReportScenario(null)}
        />
      )}
    </div>
  );
}
