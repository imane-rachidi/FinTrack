import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/transactions.css";
import "../styles/forms.css";
import {
  getTransactions,
  addTransaction,
  deleteTransaction
} from "../api/transactionService";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filtered, setFiltered] = useState([]);

  
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("EXPENSE");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const [filterType, setFilterType] = useState("ALL");

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    setDate(today);
    loadTransactions();
  }, []);

  useEffect(() => {
    if (filterType === "ALL") {
      setFiltered(transactions);
    } else {
      setFiltered(transactions.filter(t => t.type === filterType));
    }
  }, [filterType, transactions]);

  const loadTransactions = async () => {
    const res = await getTransactions();
    setTransactions(res.data);
    setFiltered(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !category || !date) {
    alert("Please fill amount, category, and date");
    return;
  }
    await addTransaction({ amount, type, category, date, description });
    setAmount("");
    setCategory("");
    setDate(new Date().toISOString().split('T')[0]);
    setDescription("");
    loadTransactions();
  };

  const handleDelete = async (id) => {
  if (window.confirm("Are you sure you want to delete this transaction?")) {
    try {
      await deleteTransaction(id);
      
      setTransactions(prev => prev.filter(t => t.id !== id));
      setFiltered(prev => prev.filter(t => t.id !== id));
      
      
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete transaction");
      loadTransactions();
    }
  }
};

  return (
    <>
      <Navbar />
      <div className="page-container">
        <h1 className="page-title">Transactions</h1>

        {/* Add Transaction */}
        <div className="form-card">
  <h2 className="form-title">Add New Transaction</h2>
  <form onSubmit={handleSubmit} className="form-grid">
    <div className="form-group">
      <label className="form-label">Amount (MAD)</label>
      <input
        type="number"
        step="0.01"
        placeholder="e.g. 150.50"
        className="form-input"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
    </div>

    <div className="form-group">
      <label className="form-label">Type</label>
      <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="EXPENSE">Expense</option>
        <option value="INCOME">Income</option>
      </select>
    </div>

    <div className="form-group">
      <label className="form-label">Category</label>
      <input
        type="text"
        placeholder="e.g. Food, Rent, Salary"
        className="form-input"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />
    </div>

    <div className="form-group">
      <label className="form-label">Date</label>
      <input
        type="date"
        className="form-input"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
    </div>

    <div className="form-group">
      <label className="form-label">Description (optional)</label>
      <input
        type="text"
        placeholder="e.g. Grocery shopping"
        className="form-input"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
    </div>

    <button type="submit" className="form-button">
      Add Transaction
    </button>
  </form>
</div>

        {/* Filters */}
        <div className="filters">
          <select
            className="border p-2 rounded"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="ALL">All</option>
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expense</option>
          </select>
        </div>

        {/* Table */}
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td>{t.description}</td>
                  <td>{t.category}</td>
                  <td>
                    <span
                      className={`badge ${
                        t.type === "INCOME"
                          ? "badge-income"
                          : "badge-expense"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className={
                      t.type === "INCOME"
                        ? "amount-income"
                        : "amount-expense"
                    }
                  >
                    {t.amount} MAD
                  </td>
                  <td>
                    <button
                      className="text-red-500"
                      onClick={() => handleDelete(t.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-gray-500 p-4">
                    No transactions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
