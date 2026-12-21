import React, { useEffect, useState } from "react";
import axios from "axios";

function StatsCards() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tickets");
      setTickets(res.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "Open").length;
  const inProgress = tickets.filter((t) => t.status === "In Progress").length;
  const resolved = tickets.filter((t) => t.status === "Resolved").length;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <h3>{total}</h3>
        <p>Total Tickets</p>
      </div>

      <div className="stat-card">
        <h3>{open}</h3>
        <p>Open</p>
      </div>

      <div className="stat-card">
        <h3>{inProgress}</h3>
        <p>In Progress</p>
      </div>

      <div className="stat-card">
        <h3>{resolved}</h3>
        <p>Resolved</p>
      </div>
    </div>
  );
}

export default StatsCards;