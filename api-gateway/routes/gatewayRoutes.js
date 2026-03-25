const express = require("express");
const router = express.Router();
const axios = require("axios");

/* CREATE */
router.post("/book", (req, res) => {
  axios.post("http://localhost:5001/book", req.body)
    .then(r => res.json(r.data))
    .catch(err => res.status(500).json(err.message));
});

/* GET */
router.get("/bookings", (req, res) => {
  axios.get("http://localhost:5001/bookings")
    .then(r => res.json(r.data))
    .catch(err => res.status(500).json(err.message));
});

module.exports = router;