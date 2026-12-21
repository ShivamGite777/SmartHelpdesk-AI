import React, { useEffect, useState } from "react";
import axios from "axios";

function TicketList({ assignedTo }) {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [notesMap, setNotesMap] = useState({}); // 🔥 notes state

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tickets");
      setTickets(res.data);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/status/${id}`, {
        status: newStatus,
      });
      fetchTickets();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const assignTicket = async (id, person) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/assign/${id}`, {
        assignedTo: person,
      });
      fetchTickets();
    } catch (error) {
      console.error("Error assigning ticket:", error);
    }
  };

  const deleteTicket = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tickets/${id}`);
      fetchTickets();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // 🔥 Update Notes API
  const updateNotes = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/notes/${id}`, {
        notes: notesMap[id] || "",
      });
      fetchTickets();
    } catch (error) {
      console.error("Error updating notes:", error);
    }
  };

  // 🔍 Search filter
  let filteredTickets = tickets.filter((ticket) =>
    (ticket.issue || "").toLowerCase().includes(search.toLowerCase())
  );

  // 👨‍🔧 Staff filter
  if (assignedTo) {
    filteredTickets = filteredTickets.filter(
      (ticket) => ticket.assignedTo === assignedTo
    );
  }

  return (
    <div className="card ticket-list-card">
      <h2>{assignedTo ? "Assigned Tickets" : "All Tickets"}</h2>

      <p className="subtext">
        {assignedTo
          ? `Showing tickets assigned to: ${assignedTo}`
          : "Track and manage support tickets."}
      </p>

      <input
        type="text"
        placeholder="Search tickets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input-box"
      />

      {filteredTickets.length === 0 ? (
        <p>No tickets found</p>
      ) : (
        filteredTickets.map((ticket) => (
          <div className="ticket-card" key={ticket._id}>
            <div className="ticket-top">
              <h3>{ticket.issue}</h3>
              <span
                className={`status-badge ${ticket.status
                  .replace(/\s/g, "")
                  .toLowerCase()}`}
              >
                {ticket.status}
              </span>
            </div>

            <p><strong>Description:</strong> {ticket.description || "No description"}</p>
            <p><strong>Category:</strong> {ticket.category}</p>

            <p>
              <strong>Priority:</strong>
              <span className={`priority ${ticket.priority.toLowerCase()}`}>
                {ticket.priority}
              </span>
            </p>

            <p><strong>Assigned To:</strong> {ticket.assignedTo}</p>

            {/* 🔥 SHOW NOTES */}
            <p><strong>Notes:</strong> {ticket.notes || "No notes yet"}</p>

            <p><strong>ID:</strong> {ticket._id}</p>
            <p><strong>Created At:</strong> {new Date(ticket.createdAt).toLocaleString()}</p>

            <div className="button-row">
              <button onClick={() => updateStatus(ticket._id, "Open")}>Open</button>
              <button onClick={() => updateStatus(ticket._id, "In Progress")}>In Progress</button>
              <button onClick={() => updateStatus(ticket._id, "Resolved")}>Resolved</button>
              <button onClick={() => updateStatus(ticket._id, "Closed")}>Closed</button>

              <button
                onClick={() => deleteTicket(ticket._id)}
                style={{ background: "#fee2e2", border: "1px solid #fecaca" }}
              >
                Delete
              </button>
            </div>

            {/* 🔥 NOTES INPUT */}
            <textarea
              placeholder="Add update..."
              value={notesMap[ticket._id] || ""}
              onChange={(e) =>
                setNotesMap({
                  ...notesMap,
                  [ticket._id]: e.target.value,
                })
              }
              className="input-box"
            />

            <button onClick={() => updateNotes(ticket._id)}>
              Update Notes
            </button>

            {/* 🔥 Assign buttons only for admin */}
            {!assignedTo && (
              <div className="button-row">
                <button onClick={() => assignTicket(ticket._id, "Network Team")}>
                  Assign Network Team
                </button>
                <button onClick={() => assignTicket(ticket._id, "Support Staff")}>
                  Assign Support Staff
                </button>
                <button onClick={() => assignTicket(ticket._id, "Hardware Team")}>
                  Assign Hardware Team
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default TicketList;