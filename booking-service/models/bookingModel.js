const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  type: String,
  guests: Number,
  decor: String,
  decorPrice: Number,
  menu: String,
  menuPrice: Number,
  services: Array,
  total: Number,
  status: { type: String, default: "Pending" }
});

module.exports = mongoose.model("Booking", bookingSchema);