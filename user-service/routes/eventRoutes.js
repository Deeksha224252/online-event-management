const Event = require("../models/eventModel");

exports.createEvent = async (req, res) => {
  const event = new Event(req.body);
  await event.save();
  res.json(event);
};

exports.getEvents = async (req, res) => {
  const data = await Event.find();
  res.json(data);
};