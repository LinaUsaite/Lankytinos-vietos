const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const sql = require("./db");
const cityRoutes = require("./routes/cityRoutes");
const placeRoutes = require("./routes/placeRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/cities", cityRoutes);
app.use("/api/v1/places", placeRoutes);

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.get("/db-test", async (req, res) => {
 const result = await sql`SELECT NOW()`;
 res.json(result);
});


app.use(errorHandler);

module.exports = app;
