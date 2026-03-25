const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS
  }
});

exports.sendMail = async (data) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL,
      to: process.env.EMAIL, // you can change later
      subject: "🎉 New Event Booking",
      text: `
New Booking Received!

Name: ${data.name}
Event: ${data.type}
Guests: ${data.guests}
Venue: ${data.venue}

Total: ₹${data.total}
      `
    });

    console.log("✅ Email sent successfully");
  } catch (error) {
    console.log("❌ Email error:", error);
  }
};