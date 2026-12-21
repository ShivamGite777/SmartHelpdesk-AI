import React from "react";
import { useNavigate } from "react-router-dom";
import AdminDashboard from "../components/AdminDashboard";

function AdminDashboardPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div>
      <div className="top-nav">
        <h2>Admin Dashboard</h2>

        <div className="nav-buttons">
          <span className="welcome-text">Welcome, {user?.name}</span>
          <button className="nav-btn logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard">
        <AdminDashboard />
      </div>
    </div>
  );
}

export default AdminDashboardPage;