import React, { useState } from "react";
import axios from "axios";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [chat, setChat] = useState([
    {
      sender: "bot",
      text: "Describe your IT issue. The chatbot will try to solve it before creating a support ticket."
    }
  ]);

  const sendMessage = async (unresolved = false) => {
    if (!message.trim()) return;

    const currentMessage = message;

    setChat((prev) => [
      ...prev,
      { sender: "user", text: currentMessage }
    ]);

    setMessage("");

    try {
      const res = await axios.post("https://smarthelpdesk-ai-1.onrender.com/api/chatbot/message", {
        message: currentMessage,
        unresolved,
        userEmail,
      });

      setChat((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.data.reply
        }
      ]);

      if (res.data.ticketCreated && res.data.ticket) {
        setChat((prev) => [
          ...prev,
          {
            sender: "bot",
            text: `Ticket created successfully.
Category: ${res.data.ticket.category}
Priority: ${res.data.ticket.priority}
Status: ${res.data.ticket.status}`
          }
        ]);
      } else if (!res.data.ticketCreated) {
        setChat((prev) => [
          ...prev,
          {
            sender: "bot",
            text: "If your issue is still not solved, click 'Create Ticket'."
          }
        ]);
      }
    } catch (error) {
      console.error(error);

      setChat((prev) => [
        ...prev,
        {
          sender: "bot",
          text: error.response?.data?.message || "Error connecting to server."
        }
      ]);
    }
  };

  return (
    <div className="card chatbot-card">
      <h2>Smart Helpdesk Chatbot</h2>
      <p className="subtext">Ask your IT issue like a normal chat.</p>

      <div className="chat-window">
        {chat.map((msg, index) => (
          <div
            key={index}
            className={`chat-bubble ${msg.sender === "user" ? "user" : "bot"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <input
        type="email"
        placeholder="Type your email..."
        value={userEmail}
        onChange={(e) => setUserEmail(e.target.value)}
        className="input-box"
      />

      <input
        type="text"
        placeholder="Type your issue..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="input-box"
      />

      <div className="button-row">
        <button className="primary-btn" onClick={() => sendMessage(false)}>
          Ask Chatbot
        </button>

        <button onClick={() => sendMessage(true)}>
          Create Ticket
        </button>
      </div>
    </div>
  );
}

export default Chatbot;