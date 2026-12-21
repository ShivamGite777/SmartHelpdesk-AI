const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/tickets", require("./routes/ticketRoutes"));
app.use("/api/chatbot", require("./routes/chatbotRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

app.get("/", (req, res) => {
  res.send("Smart Helpdesk Backend Running");
});

const startServer = async () => {
  await connectDB();

  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
};

startServer();