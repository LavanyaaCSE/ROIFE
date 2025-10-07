const API_BASE = "https://roi-be.onrender.com";

export async function simulate(inputs) {
  const res = await fetch(`${API_BASE}/simulate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inputs)
  });
  return res.json();
}

export async function saveScenario(data) {
  const res = await fetch(`${API_BASE}/scenarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function listScenarios() {
  const res = await fetch(`${API_BASE}/scenarios`);
  return res.json();
}

export async function deleteScenario(id) {
  const res = await fetch(`${API_BASE}/scenarios/${id}`, { method: "DELETE" });
  return res.json();
}

export async function generateReport(scenario_id, email) {
  const res = await fetch(`${API_BASE}/report/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scenario_id, email })
  });

  if (!res.ok) throw new Error("Failed to generate report");

  const html = await res.text();
  const newWindow = window.open();
  newWindow.document.write(html);
  newWindow.document.close();
}