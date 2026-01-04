import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const { logout } = useContext(AuthContext);

  return (
    <nav>
      <h1>FinTrack</h1>
      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/budgets">Budgets</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}