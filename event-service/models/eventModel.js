const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: String,
  type: String,
  venue: String,
  date: String,

  decor: String,
  decorPrice: Number,

  foodMenu: String,
  foodPrice: Number
});

module.exports = mongoose.model("Event", eventSchema);