import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import api from "../api/axiosConfig";
import "../styles/dashboard.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true); // Start as true for better UX

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const loadData = async () => {
    setLoading(true);
    try {
      const [summaryRes, predRes] = await Promise.all([
        api.get(`/dashboard/monthly?month=${currentMonth}&year=${currentYear}`),
        api.get(`/prediction?month=${currentMonth}&year=${currentYear}`)
      ]);
      setSummary(summaryRes.data);
      setPrediction(predRes.data.predicted_monthly_expense);
    } catch (err) {
      console.error("Failed to load dashboard data", err);
      setSummary(null); // Ensure empty state shows on error
      setPrediction(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const COLORS = ["#2563EB", "#16A34A", "#DC2626", "#F59E0B"];

  // Loading State
  if (loading) {
    return (
      <>
        <Navbar />
        <div className="dashboard-container text-center py-20">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mb-6"></div>
          <p className="text-xl text-gray-600">Loading your dashboard...</p>
        </div>
      </>
    );
  }

  


// Improved Empty State: Only show steps if user has ZERO transactions ever
if (!summary || 
    (summary.totalIncome === 0 && 
     summary.totalExpense === 0 && 
     summary.expenseByCategory.length === 0)) {

  // Check if user has ANY past data — if yes, just show "No data this month"
  const hasAnyData = summary && 
    (summary.totalIncome > 0 || summary.totalExpense > 0 || summary.expenseByCategory.length > 0);

  if (hasAnyData) {
    // User has past data but nothing this month → simple message, not full steps
    return (
      <>
        <Navbar />
        <div className="dashboard-container text-center py-20">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            No transactions yet this month
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Add your first January expense or income to see stats and AI predictions.
          </p>
          <Link
            to="/transactions"
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
          >
            Add Transaction
          </Link>
        </div>
      </>
    );
  }

  // True new user — show full professional steps (your compact version)
  return (
    <>
      <Navbar />
      <div className="dashboard-container" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
        {/* Compact Welcome */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1rem' }}>
            Welcome to FinTrack
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#4b5563', maxWidth: '36rem', margin: '0 auto' }}>
            Track expenses, set budgets, and get AI predictions — all in one place.
          </p>
        </div>

        {/* Compact Step Cards */}
        <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937', marginBottom: '2rem' }}>
            Get Started in 3 Steps
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {/* Step 1 */}
            <div style={{ background: 'white', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 6px 16px rgba(0,0,0,0.08)', border: '1px solid #e5e7eb' }}>
              <div style={{ width: '3rem', height: '3rem', background: '#dbeafe', borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2563eb' }}>1</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.75rem' }}>
                Add Transactions
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#4b5563', lineHeight: '1.5' }}>
                Log income and expenses daily.
              </p>
            </div>

            {/* Step 2 */}
            <div style={{ background: 'white', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 6px 16px rgba(0,0,0,0.08)', border: '1px solid #e5e7eb' }}>
              <div style={{ width: '3rem', height: '3rem', background: '#d1fae5', borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>2</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.75rem' }}>
                Set Budgets
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#4b5563', lineHeight: '1.5' }}>
                Define monthly limits per category.
              </p>
            </div>

            {/* Step 3 */}
            <div style={{ background: 'white', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 6px 16px rgba(0,0,0,0.08)', border: '1px solid #e5e7eb' }}>
              <div style={{ width: '3rem', height: '3rem', background: '#e9d5ff', borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#9333ea' }}>3</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.75rem' }}>
                See AI Predictions
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#4b5563', lineHeight: '1.5' }}>
                Forecast total spending intelligently.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ marginTop: '2.5rem' }}>
          <Link
            to="/transactions"
            style={{ 
              display: 'inline-block', 
              background: '#2563eb', 
              color: 'white', 
              padding: '0.75rem 2rem', 
              borderRadius: '0.5rem', 
              fontSize: '1.1rem', 
              fontWeight: '600',
              textDecoration: 'none',
              boxShadow: '0 6px 16px rgba(37,99,235,0.25)'
            }}
          >
            Get Started
          </Link>
        </div>
      </div>
    </>
  );
}
  // Normal Dashboard with Data
  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="flex justify-between items-center mb-6">
          <h1 className="dashboard-title">
            Dashboard – {currentMonth}/{currentYear}
          </h1>
          <button
            onClick={loadData}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            🔄 Refresh Data
          </button>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <StatCard
            label="Total Income"
            value={`${summary.totalIncome}`}
            className="income"
          />
          <StatCard
            label="Total Expenses"
            value={`${summary.totalExpense}`}
            className="expense"
          />
          <StatCard
            label="Balance"
            value={`${summary.balance}`}
            className={summary.balance >= 0 ? "balance positive" : "balance negative"}
          />
          <StatCard
            label="Predicted Expenses"
            value={prediction ? `${prediction}` : "Calculating..."}
            className="ai"
          />
        </div>

        {/* Expenses by Category Chart */}
        <div className="card mt-10">
          <h2 className="font-bold text-xl mb-6">Expenses by Category</h2>
          {summary.expenseByCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={summary.expenseByCategory}
                  dataKey="total"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={130}
                  label={({ category, total }) => `${category}: ${total} MAD`}
                >
                  {summary.expenseByCategory.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} MAD`} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500 py-10">
              No expense categories this month yet.
            </p>
          )}
        </div>
      </div>
    </>
  );
}