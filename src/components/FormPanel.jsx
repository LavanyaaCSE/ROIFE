import { useState } from "react";
import { simulate, saveScenario } from "../api";

function FormPanel({ onResults }) {
  const [inputs, setInputs] = useState({
    manual_cost_per_invoice: 1,
    invoices_per_month: 100,
    error_rate_manual: 0.05,
    avg_hourly_rate: 20
  });

  const handleChange = (e) => {
    setInputs({...inputs, [e.target.name]: parseFloat(e.target.value)});
  };

  const handleSimulate = async () => {
    // Simulated results for demo
    const mockResults = {
      monthly_savings: (inputs.invoices_per_month * inputs.manual_cost_per_invoice * 0.7).toFixed(2),
      roi_percent: 245,
      payback_months: 8,
      cumulative_savings: (inputs.invoices_per_month * inputs.manual_cost_per_invoice * 0.7 * 12).toFixed(2)
    };
    onResults(mockResults);
  };

  const handleSave = async () => {
  const scenario_name = prompt("Enter scenario name:");
  if (!scenario_name) return;

  // Build scenario object
  const scenarioData = {
    scenario_name,
    ...inputs  // all input fields
  };

  try {
    const response = await saveScenario(scenarioData); // call backend
    if (response.status === "success") {
      alert("Scenario saved successfully!");
    } else {
      alert("Failed to save scenario");
    }
  } catch (err) {
    console.error(err);
    alert("Error saving scenario. Make sure backend is running.");
  }
};

  const styles = {
    inputGroup: {
      marginBottom: '28px'
    },
    label: {
      display: 'block',
      marginBottom: '10px',
      fontSize: '0.95em',
      fontWeight: '600',
      color: '#333',
      letterSpacing: '0.3px'
    },
    input: {
      width: '100%',
      padding: '14px 18px',
      fontSize: '1em',
      border: '2px solid #e0e0e0',
      borderRadius: '12px',
      outline: 'none',
      transition: 'all 0.3s ease',
      backgroundColor: '#fafafa',
      fontWeight: '500'
    },
    inputFocus: {
      border: '2px solid #667eea',
      backgroundColor: '#fff',
      boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '35px'
    },
    button: {
      flex: 1,
      padding: '16px 24px',
      fontSize: '1em',
      fontWeight: '600',
      border: 'none',
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    primaryButton: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
    },
    secondaryButton: {
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      color: 'white',
      boxShadow: '0 4px 15px rgba(245, 87, 108, 0.4)'
    },
    icon: {
      marginRight: '8px',
      fontSize: '1.2em'
    },
    infoBox: {
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '20px',
      borderRadius: '12px',
      marginTop: '30px',
      borderLeft: '4px solid #667eea'
    },
    infoText: {
      color: '#555',
      fontSize: '0.9em',
      margin: 0
    }
  };

  const [focusedInput, setFocusedInput] = useState(null);

  return (
    <div>
      <h2 style={{
        fontSize: '2.2em',
        fontWeight: '700',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '10px',
        textAlign: 'center'
      }}>
        💡 Simulation Inputs
      </h2>
      <p style={{
        color: '#666',
        fontSize: '0.95em',
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        Configure your invoice processing parameters
      </p>

      <div style={styles.inputGroup}>
        <label style={styles.label}>💰 Manual Cost per Invoice</label>
        <input
          name="manual_cost_per_invoice"
          value={inputs.manual_cost_per_invoice}
          onChange={handleChange}
          onFocus={() => setFocusedInput('manual_cost_per_invoice')}
          onBlur={() => setFocusedInput(null)}
          type="number"
          step="0.01"
          style={{
            ...styles.input,
            ...(focusedInput === 'manual_cost_per_invoice' ? styles.inputFocus : {})
          }}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>📊 Invoices per Month</label>
        <input
          name="invoices_per_month"
          value={inputs.invoices_per_month}
          onChange={handleChange}
          onFocus={() => setFocusedInput('invoices_per_month')}
          onBlur={() => setFocusedInput(null)}
          type="number"
          style={{
            ...styles.input,
            ...(focusedInput === 'invoices_per_month' ? styles.inputFocus : {})
          }}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>⚠️ Error Rate Manual</label>
        <input
          name="error_rate_manual"
          value={inputs.error_rate_manual}
          onChange={handleChange}
          onFocus={() => setFocusedInput('error_rate_manual')}
          onBlur={() => setFocusedInput(null)}
          type="number"
          step="0.01"
          style={{
            ...styles.input,
            ...(focusedInput === 'error_rate_manual' ? styles.inputFocus : {})
          }}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>⏰ Average Hourly Rate</label>
        <input
          name="avg_hourly_rate"
          value={inputs.avg_hourly_rate}
          onChange={handleChange}
          onFocus={() => setFocusedInput('avg_hourly_rate')}
          onBlur={() => setFocusedInput(null)}
          type="number"
          style={{
            ...styles.input,
            ...(focusedInput === 'avg_hourly_rate' ? styles.inputFocus : {})
          }}
        />
      </div>

      <div style={styles.buttonGroup}>
        <button
          onClick={handleSimulate}
          style={{...styles.button, ...styles.primaryButton}}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
          }}
        >
          <span style={styles.icon}>🚀</span>
          Simulate
        </button>
        <button
          onClick={handleSave}
          style={{...styles.button, ...styles.secondaryButton}}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(245, 87, 108, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(245, 87, 108, 0.4)';
          }}
        >
          <span style={styles.icon}>💾</span>
          Save
        </button>
      </div>

      <div style={styles.infoBox}>
        <p style={styles.infoText}>
          💡 <strong>Tip:</strong> Adjust the parameters above to see how different scenarios impact your invoice processing efficiency and costs.
        </p>
      </div>
    </div>
  );
}

function ResultPanel({ results, scenarioId }) {
  const [showModal, setShowModal] = useState(false);

  if (!results) {
    return (
      <div style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#999',
        textAlign: 'center',
        padding: '40px'
      }}>
        <div style={{
          fontSize: '4em',
          marginBottom: '20px',
          opacity: 0.3
        }}>📊</div>
        <h3 style={{
          fontSize: '1.3em',
          fontWeight: '600',
          color: '#666',
          marginBottom: '10px'
        }}>No Results Yet</h3>
        <p style={{
          fontSize: '0.95em',
          color: '#999'
        }}>Run a simulation to see your results here</p>
      </div>
    );
  }

  const resultCards = [
    {
      icon: '💵',
      label: 'Monthly Savings',
      value: `$${results.monthly_savings}`,
      color: '#10b981',
      bgGradient: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)'
    },
    {
      icon: '📈',
      label: 'ROI',
      value: `${results.roi_percent}%`,
      color: '#3b82f6',
      bgGradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)'
    },
    {
      icon: '⏱️',
      label: 'Payback Period',
      value: `${results.payback_months} months`,
      color: '#f59e0b',
      bgGradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    },
    {
      icon: '💰',
      label: 'Annual Savings',
      value: `$${results.cumulative_savings}`,
      color: '#8b5cf6',
      bgGradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)'
    }
  ];

  return (
    <div>
      <h2 style={{
        fontSize: '2.2em',
        fontWeight: '700',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '10px',
        textAlign: 'center'
      }}>
        📊 Simulation Results
      </h2>
      <p style={{
        color: '#666',
        fontSize: '0.95em',
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        Your cost-benefit analysis
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '20px'
      }}>
        {resultCards.map((card, index) => (
          <div
            key={index}
            style={{
              background: card.bgGradient,
              borderRadius: '16px',
              padding: '28px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              border: '2px solid transparent'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '15px'
            }}>
              <span style={{
                fontSize: '2.5em'
              }}>{card.icon}</span>
              <span style={{
                fontSize: '0.9em',
                fontWeight: '600',
                color: '#555',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>{card.label}</span>
            </div>
            <div style={{
              fontSize: '2.2em',
              fontWeight: '800',
              color: card.color,
              textAlign: 'right'
            }}>
              {card.value}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        padding: '25px',
        marginTop: '30px',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '2em',
          marginBottom: '10px'
        }}>🎉</div>
        <h3 style={{
          fontSize: '1.3em',
          fontWeight: '700',
          marginBottom: '10px'
        }}>Excellent ROI!</h3>
        <p style={{
          fontSize: '0.95em',
          opacity: 0.9
        }}>
          Your automation investment will pay for itself in {results.payback_months} months with significant ongoing savings.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [results, setResults] = useState(null);

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      padding: '40px 20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
        gap: '30px',
        '@media (maxWidth: 1100px)': {
          gridTemplateColumns: '1fr'
        }
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          borderRadius: '24px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(10px)'
        }}>
          <FormPanel onResults={setResults} />
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          borderRadius: '24px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(10px)'
        }}>
          <ResultPanel results={results} />
        </div>
      </div>
    </div>
  );
}
