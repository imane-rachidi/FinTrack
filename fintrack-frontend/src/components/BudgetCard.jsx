import "../styles/budgets.css";

function BudgetCard({ budget }) {
  const percentage = Math.min(
    (budget.spent / budget.limit) * 100,
    100
  );

  const getColor = () => {
    if (percentage < 70) return "green";
    if (percentage < 100) return "orange";
    return "red";
  };

  return (
    <div className="budget-card">
      <div className="budget-header">
        <h3>{budget.category}</h3>
        <span className={`badge ${getColor()}`}>
          {percentage.toFixed(0)}%
        </span>
      </div>

      <p>
        {budget.spent} MAD spent / {budget.limit} MAD
      </p>

      <div className="progress-bar">
        <div
          className={`progress ${getColor()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {percentage >= 100 && (
        <div className="alert">
          ⚠ Budget exceeded!
        </div>
      )}
    </div>
  );
}

export default BudgetCard;
