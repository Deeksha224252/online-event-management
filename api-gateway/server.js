require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", require("./routes/gatewayRoutes"));

app.listen(process.env.PORT, () => {
  console.log(`🌐 Gateway running ${process.env.PORT}`);
});