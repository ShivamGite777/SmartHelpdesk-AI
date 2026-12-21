const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Ticket = require("../models/Ticket");
const sendEmail = require("../utils/sendEmail");

// Create ticket with duplicate check
router.post("/create", async (req, res) => {
  try {
    console.log("==== CREATE TICKET HIT ====");
    console.log("Body:", req.body);
    console.log("Mongoose readyState:", mongoose.connection.readyState);
    console.log("DB name:", mongoose.connection.name);

    const { issue } = req.body;

    const existingTicket = await Ticket.findOne({
      issue: { $regex: `^${issue}$`, $options: "i" },
      status: "Open"
    });

    if (existingTicket) {
      return res.status(200).json({
        reply: "A similar open ticket already exists.",
        ticketCreated: false,
        ticket: existingTicket
      });
    }

    const ticket = new Ticket(req.body);
    const savedTicket = await ticket.save();

    res.status(201).json(savedTicket);
  } catch (error) {
    console.log("Create ticket error:", error);
    res.status(500).json({ message: error.message });
  }
});

// Get all tickets
router.get("/", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single ticket by id
router.get("/:id", async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update ticket status + send email
router.put("/status/:id", async (req, res) => {
  try {
    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!updatedTicket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    if (updatedTicket.userEmail) {
      await sendEmail({
        to: updatedTicket.userEmail,
        subject: "Smart Helpdesk - Ticket Update",
        text: `
Smart Helpdesk Notification

Hello User,

Your ticket has been updated successfully.

Issue: ${updatedTicket.issue}
Category: ${updatedTicket.category}
Priority: ${updatedTicket.priority}
Status: ${updatedTicket.status}
Assigned To: ${updatedTicket.assignedTo}
Ticket ID: ${updatedTicket._id}

Our support team is working on your issue.

Thank you,
Smart Helpdesk Team
`
      });
    }

    res.status(200).json(updatedTicket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete ticket
router.delete("/:id", async (req, res) => {
  try {
    await Ticket.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Ticket deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Assign ticket + send email
router.put("/assign/:id", async (req, res) => {
  try {
    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { assignedTo: req.body.assignedTo },
      { new: true }
    );

    if (!updatedTicket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    if (updatedTicket.userEmail) {
      await sendEmail({
        to: updatedTicket.userEmail,
        subject: "Smart Helpdesk - Ticket Update",
        text: `
Smart Helpdesk Notification

Hello User,

Your ticket has been updated successfully.

Issue: ${updatedTicket.issue}
Category: ${updatedTicket.category}
Priority: ${updatedTicket.priority}
Status: ${updatedTicket.status}
Assigned To: ${updatedTicket.assignedTo}
Ticket ID: ${updatedTicket._id}

Our support team is working on your issue.

Thank you,
Smart Helpdesk Team
`
      });
    }

    res.status(200).json(updatedTicket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update notes
router.put("/notes/:id", async (req, res) => {
  try {
    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { notes: req.body.notes },
      { new: true }
    );

    if (!updatedTicket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    res.status(200).json(updatedTicket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;