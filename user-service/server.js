require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* DATABASE */
connectDB();

/* ROUTES */
const userRoutes = require("./routes/userRoutes");
app.use("/", userRoutes);

/* SERVER */
app.listen(process.env.PORT, () => {
  console.log(`User Service running on ${process.env.PORT}`);
});