export default function ResultPanel({ results }) {
  if (!results) return <div>No results yet</div>;
  return (
    <div>
      <h2>Simulation Results</h2>
      <p>Monthly Savings: ${results.monthly_savings}</p>
      <p>ROI: {results.roi_percent}%</p>
      <p>Payback Months: {results.payback_months}</p>
      <p>Cumulative Savings: ${results.cumulative_savings}</p>
    </div>
  );
}
