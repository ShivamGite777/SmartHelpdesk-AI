const Ticket = require("../models/Ticket");
const classifyIssue = require("../utils/issueClassifier");
const sendEmail = require("../utils/sendEmail");

const getGeneralReply = (message) => {
  return `I could not match your issue to a known IT support category exactly.

Based on your message: "${message}"

Please try these general troubleshooting steps:
1. Restart the system or affected application.
2. Check internet connection if the issue is online-related.
3. Verify login credentials if authentication is involved.
4. Make sure software and drivers are updated.
5. If the issue still continues, create a support ticket so the team can investigate further.`;
};

exports.chatbotHandler = async (req, res) => {
  try {
    const { message, unresolved, userEmail } = req.body;

    const issueData = classifyIssue(message);

    if (issueData && !unresolved) {
      return res.status(200).json({
        type: "solution",
        reply: issueData.solution,
        category: issueData.category,
        priority: issueData.priority,
        ticketCreated: false
      });
    }

    if (!issueData && !unresolved) {
      return res.status(200).json({
        type: "general",
        reply: getGeneralReply(message),
        category: "General",
        priority: "Low",
        ticketCreated: false
      });
    }

    const existingTicket = await Ticket.findOne({
      issue: message,
      status: "Open"
    });

    if (existingTicket) {
      return res.status(200).json({
        type: "ticket",
        reply: "A similar open ticket already exists.",
        ticketCreated: false,
        ticket: existingTicket
      });
    }

    const newTicket = await Ticket.create({
      issue: message,
      description: message,
      category: issueData ? issueData.category : "General",
      priority: issueData ? issueData.priority : "Low",
      status: "Open",
      assignedTo: "Not Assigned",
      userEmail: userEmail || ""
    });

    if (userEmail) {
      await sendEmail({
        to: userEmail,
        subject: "Smart Helpdesk - Ticket Created",
        text: `
Smart Helpdesk Notification

Hello User,

Your ticket has been created successfully.

Issue: ${newTicket.issue}
Category: ${newTicket.category}
Priority: ${newTicket.priority}
Status: ${newTicket.status}
Ticket ID: ${newTicket._id}

Our support team will review it soon.

Thank you,
Smart Helpdesk Team
`
      });
    }

    return res.status(201).json({
      type: "ticket",
      reply: "Issue is still unresolved. Ticket created successfully.",
      ticketCreated: true,
      ticket: newTicket
    });
  } catch (error) {
    console.log("Chatbot error:", error);
    return res.status(500).json({ message: error.message });
  }
};