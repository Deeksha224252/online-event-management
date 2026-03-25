const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ THIS ROUTE MUST EXIST
app.post("/send-email", (req, res) => {
  console.log("📨 Mail received:", req.body);
  res.json({ message: "Mail route working" });
});

// test
app.get("/", (req, res) => {
  res.send("Notification Service Running");
});

app.listen(5003, () => {
  console.log("Notification Service running on 5003");
});