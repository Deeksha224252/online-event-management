const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  type: String,
  date: String,
  venue: String,
  guests: Number,
  services: Array,
  total: Number,
  team: Array,
  status: String
});

module.exports = mongoose.model("Booking", bookingSchema);