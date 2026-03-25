const Booking = require("../models/Booking");
const axios = require("axios");

// CREATE BOOKING
exports.createBooking = async (req, res) => {
  try {
    const data = req.body;

    // 💰 PRICE CALCULATION
    let total = 0;
    total += Number(data.venuePrice) || 0;
    total += Number(data.photographerPrice) || 0;
    total += Number(data.makeupPrice) || 0;
    total += Number(data.djPrice) || 0;
    total += Number(data.invitationPrice) || 0;

    // 👥 RANDOM TEAM MEMBERS
    const teamList = [
      "Aarav", "Riya", "Kiran", "Sneha", "Rahul",
      "Anjali", "Vikram", "Megha", "Arjun", "Pooja",
      "Sahil", "Neha", "Rohan", "Divya", "Aditya",
      "Kavya", "Manoj", "Priya", "Nikhil", "Suman"
    ];

    const assignedTeam = teamList
      .sort(() => 0.5 - Math.random())
      .slice(0, 5);

    // 💾 SAVE BOOKING
    const booking = new Booking({
      ...data,
      total,
      team: assignedTeam,
      status: "Confirmed"
    });

    await booking