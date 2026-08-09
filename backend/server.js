// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const fillRoute = require("./routes/fill");

const app = express();
app.use(cors());
app.use(express.json());

// Serve filled PDFs
app.use("/output", express.static("./output"));

// API routes
app.use("/api", fillRoute);

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});