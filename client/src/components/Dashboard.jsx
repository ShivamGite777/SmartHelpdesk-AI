import React from "react";
import Chatbot from "./Chatbot";

function Dashboard() {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Smart Helpdesk</h1>
          <p>AI-based ticketing solution for IT services</p>
        </div>
      </header>

      <Chatbot />
    </div>
  );
}

export default Dashboard;