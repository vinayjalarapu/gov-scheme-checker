require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const schemeRoutes = require("./routes/schemeRoutes");

const app = express();

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json());

// Routes
app.use("/api/schemes", schemeRoutes);

// Health check
app.get("/", (req, res) => res.json({ message: "Gov Scheme Checker API running ✅" }));

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/gov-scheme-checker";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
