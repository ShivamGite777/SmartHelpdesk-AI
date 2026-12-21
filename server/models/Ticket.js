const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    issue: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      default: "General",
    },
    priority: {
      type: String,
      default: "Low",
    },
    status: {
      type: String,
      default: "Open",
    },
    assignedTo: {
      type: String,
      default: "Not Assigned",
    },
    createdBy: {
      type: String,
      default: "",
    },
    userEmail: {
      type: String,
      default: "",
    },
    notes: {
      type: String,
      default: ""
  },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", ticketSchema);