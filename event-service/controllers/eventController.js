const Event = require("../models/eventModel");

/* CREATE EVENT */
exports.createEvent = async (req, res) => {
  const event = new Event(req.body);
  await event.save();
  res.json(event);
};

/* GET ALL EVENTS */
exports.getEvents = async (req, res) => {
  const data = await Event.find();
  res.json(data);
};