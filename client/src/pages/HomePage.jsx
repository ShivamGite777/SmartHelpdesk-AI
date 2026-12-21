import React from "react";
import { Link } from "react-router-dom";
import Dashboard from "../components/Dashboard";

/* ✅ ADD THIS LINE */
import "../navbar.css";

function HomePage() {
  return (
    <div>
      <div className="top-nav">
        <h2>Smart Helpdesk</h2>

        <div className="nav-buttons">
          <Link to="/admin/login" className="glass-btn admin-glass">
            Admin Login
          </Link>

          <Link to="/staff/login" className="glass-btn staff-glass">
            Staff Login
          </Link>
        </div>
      </div>

      <Dashboard />
    </div>
  );
}

export default HomePage;