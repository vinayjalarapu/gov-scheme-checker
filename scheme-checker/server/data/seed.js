require("dotenv").config();
const mongoose = require("mongoose");
const Scheme = require("../models/Scheme");
const schemes = require("./schemes");

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/gov-scheme-checker");
    console.log("Connected to MongoDB");
    await Scheme.deleteMany({});
    console.log("Cleared existing schemes");
    await Scheme.insertMany(schemes);
    console.log(`Seeded ${schemes.length} schemes successfully`);
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
};

seed();
