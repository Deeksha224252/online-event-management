const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD
  }
});

const sendMail = async (data) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL,
      to: process.env.EMAIL,
      subject: "New Booking - VelvetVows",
      text: `Booking by ${data.name}, Event: ${data.type}, Total: ₹${data.total}`
    });

    console.log("MAIL SENT SUCCESS");
  } catch (err) {
    console.log("MAIL ERROR:", err.message);
  }
};

module.exports = sendMail;