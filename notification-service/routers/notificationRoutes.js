const express = require("express");
const router = express.Router();
const sendMail = require("../utils/mailer");

router.post("/send-email", async (req, res) => {
  console.log("📨 Mail request received");

  await sendMail(req.body);

  res.json({ message: "Mail process done" });
});

module.exports = router;