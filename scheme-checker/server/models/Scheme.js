const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    nameTranslations: {
      hi: String,
      te: String,
      mr: String,
      ta: String,
    },
    description: { type: String, required: true },
    descriptionTranslations: {
      hi: String,
      te: String,
      mr: String,
      ta: String,
    },
    ministry: { type: String },
    occupation: {
      type: [String],
      enum: ["Farmer", "Student", "Worker", "Unemployed", "Private Employee", "All"],
      default: ["All"],
    },
    incomeLimit: { type: Number, default: 9999999 }, // annual income in INR
    minAge: { type: Number, default: 0 },
    maxAge: { type: Number, default: 120 },
    gender: {
      type: [String],
      enum: ["Male", "Female", "Other", "All"],
      default: ["All"],
    },
    states: {
      type: [String],
      default: ["All"],
    },
    documentsRequired: { type: [String], default: [] },
    applyLink: { type: String, required: true },
    logoUrl: { type: String },
    category: {
      type: String,
      enum: ["Health", "Education", "Agriculture", "Employment", "Housing", "Finance", "Women & Child", "Social Welfare"],
      default: "Social Welfare",
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Scheme", schemeSchema);
