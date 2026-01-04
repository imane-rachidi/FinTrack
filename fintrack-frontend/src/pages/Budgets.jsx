import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import BudgetCard from "../components/BudgetCard";
import { getBudgets, setBudget } from "../api/budgetService";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form state
  const [category, setCategory] = useState("");
  const [limitAmount, setLimitAmount] = useState("");

  const now = new Date();
  const currentMonth = now.getMonth() + 1; // 1-12
  const currentYear = now.getFullYear();

  // Common categories suggestion
  const commonCategories = ["Food", "Transport", "Rent", "Entertainment", "Shopping", "Health", "Utilities", "Other"];

  const loadBudgets = async () => {
    setLoading(true);
    try {
      const res = await getBudgets(currentMonth, currentYear);
      setBudgets(res.data);
    } catch (err) {
      console.error("Failed to load budgets", err);
      setBudgets([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadBudgets();
  }, []);

  const handleSetBudget = async (e) => {
    e.preventDefault();
    if (!category.trim() || !limitAmount || limitAmount <= 0) {
      alert("Please enter a valid category and amount");
      return;
    }

    const budgetData = {
      month: currentMonth,
      year: currentYear,
      category: category.trim(),
      limitAmount: parseFloat(limitAmount),
    };

    try {
      await setBudget(budgetData);
      setCategory("");
      setLimitAmount("");
      loadBudgets(); // Refresh list
      alert("Budget saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save budget");
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          Monthly Budgets – {currentMonth}/{currentYear}
        </h1>

        {/* Set Budget Form */}
        <div className="form-card">
  <h2 className="form-title">Set Budget for {currentMonth}/{currentYear}</h2>
  <form onSubmit={handleSetBudget} className="form-grid">
    <div className="form-group">
      <label className="form-label">Category</label>
      <select
        className="form-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      >
        <option value="">Select a category</option>
        {commonCategories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Or type a custom category"
        className="form-input mt-3"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
    </div>

    <div className="form-group">
      <label className="form-label">Budget Limit (MAD)</label>
      <input
        type="number"
        min="1"
        step="1"
        placeholder="e.g. 2000"
        className="form-input"
        value={limitAmount}
        onChange={(e) => setLimitAmount(e.target.value)}
        required
      />
    </div>

    <button type="submit" className="form-button">
      Save Budget
    </button>
  </form>
</div>

        {/* Budget List */}
        {loading ? (
          <p>Loading budgets...</p>
        ) : budgets.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600 text-lg">
              No budgets set for this month yet.
            </p>
            <p className="text-sm mt-2">
              Use the form above to create your first budget!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {budgets.map((b) => (
              <BudgetCard
                key={b.category}
                budget={{
                  category: b.category,
                  limit: b.limitAmount,
                  spent: b.spentAmount,
                  remaining: b.remainingAmount,
                  status: b.status, // For future color enhancements
                }}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}