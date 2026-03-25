const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ROUTE FOR MAIL
app.post("/send-email", async (req, res) => {
  console.log("📨 Mail request received");

  res.json({ message: "Mail route working" });
});

// TEST
app.get("/", (req, res) => {
  res.send("Notification Service Running");
});

app.listen(5003, () => {
  console.log("Notification Service running on 5003");
});