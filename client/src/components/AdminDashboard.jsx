import React, { useState } from "react";
import Chatbot from "./Chatbot";
import TicketList from "./TicketList";
import StatsCards from "./StatsCards";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("chatbot");

  return (
    <div>
      <div className="tabs">
        <button
          className={activeTab === "chatbot" ? "tab active-tab" : "tab"}
          onClick={() => setActiveTab("chatbot")}
        >
          Chatbot
        </button>

        <button
          className={activeTab === "tickets" ? "tab active-tab" : "tab"}
          onClick={() => setActiveTab("tickets")}
        >
          Tickets
        </button>

        <button
          className={activeTab === "stats" ? "tab active-tab" : "tab"}
          onClick={() => setActiveTab("stats")}
        >
          Stats
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "chatbot" && <Chatbot />}
        {activeTab === "tickets" && <TicketList />}
        {activeTab === "stats" && <StatsCards />}
      </div>
    </div>
  );
}

export default AdminDashboard;