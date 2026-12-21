import React, { useMemo, useState } from "react";
import TicketList from "./TicketList";

function StaffDashboard() {
  const teams = useMemo(
    () => [
      {
        name: "Network Team",
        icon: "🌐",
        desc: "Handles WiFi, internet, and connectivity issues."
      },
      {
        name: "Hardware Team",
        icon: "🛠️",
        desc: "Handles printer, device, and hardware-related issues."
      },
      {
        name: "Support Staff",
        icon: "🎧",
        desc: "Handles general support and user assistance tickets."
      }
    ],
    []
  );

  const [staffName, setStaffName] = useState("Network Team");

  const selectedTeam = teams.find((team) => team.name === staffName);

  return (
    <div>
      <div className="card staff-header-card">
        <div className="staff-header-top">
          <div>
            <h2>Staff Dashboard</h2>
            <p className="subtext">
              View and manage tickets assigned to your support team.
            </p>
          </div>

          <div className="team-badge">
            <span className="team-icon">{selectedTeam?.icon}</span>
            <span>{selectedTeam?.name}</span>
          </div>
        </div>

        <div className="staff-tabs">
          {teams.map((team) => (
            <button
              key={team.name}
              className={staffName === team.name ? "staff-tab active-staff-tab" : "staff-tab"}
              onClick={() => setStaffName(team.name)}
            >
              <span style={{ marginRight: "8px" }}>{team.icon}</span>
              {team.name}
            </button>
          ))}
        </div>

        <div className="staff-info-box">
          <p>
            <strong>Current Team:</strong> {selectedTeam?.name}
          </p>
          <p>{selectedTeam?.desc}</p>
        </div>
      </div>

      <TicketList assignedTo={staffName} />
    </div>
  );
}

export default StaffDashboard;