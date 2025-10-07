import { useState } from "react";

export default function ReportModal({ scenarioId, onClose }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("https://roi-be.onrender.com/report/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenario_id: scenarioId, email })
      });

      if (!res.ok) {
        throw new Error("Failed to generate report");
      }

      const html = await res.text();

      // Open HTML in a new tab
      const newWindow = window.open();
      newWindow.document.write(html);
      newWindow.document.close();

      onClose(); // Close modal
    } catch (err) {
      console.error(err);
      alert("Failed to generate report. Make sure the backend is running and scenario exists.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modal}>
        <h3>Generate Report</h3>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={modalStyles.input}
          disabled={loading}
        />
        <div style={modalStyles.buttons}>
          <button onClick={handleGenerate} disabled={loading}>
            {loading ? "Generating..." : "Generate Report"}
          </button>
          <button onClick={onClose} disabled={loading} style={{ marginLeft: "1rem" }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000
  },
  modal: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "8px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
  },
  input: {
    width: "100%",
    padding: "0.5rem",
    marginBottom: "1rem",
    borderRadius: "4px",
    border: "1px solid #ccc"
  },
  buttons: {
    display: "flex",
    justifyContent: "center"
  }
};
