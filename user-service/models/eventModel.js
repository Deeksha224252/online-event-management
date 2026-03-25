const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: String,
  type: String,
  venue: String,
  date: String
});

module.exports = mongoose.model("Event", eventSchema);