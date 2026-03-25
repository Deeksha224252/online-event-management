const express = require("express");
const router = express.Router();

const { createBooking } = require("../controllers/bookingController");

// ✅ POST booking
router.post("/book", createBooking);

// ✅ GET all bookings (for admin)
const Booking = require("../models/Booking");

router.get("/bookings", async (req, res) => {
  try {
    const data = await Booking.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;