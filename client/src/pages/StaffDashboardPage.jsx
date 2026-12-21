import React from "react";
import { useNavigate } from "react-router-dom";
import StaffDashboard from "../components/StaffDashboard";

function StaffDashboardPage() {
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
        <h2>Staff Dashboard</h2>

        <div className="nav-buttons">
          <span className="welcome-text">Welcome, {user?.name}</span>
          <button className="nav-btn logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard">
        <StaffDashboard />
      </div>
    </div>
  );
}

export default StaffDashboardPage;