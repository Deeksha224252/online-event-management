const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/eventController");

router.post("/event", ctrl.createEvent);
router.get("/events", ctrl.getEvents);

module.exports = router;