const Scheme = require("../models/Scheme");

// POST /api/schemes/check
const checkEligibility = async (req, res) => {
  try {
    const { age, gender, occupation, income, state } = req.body;

    if (!age || !occupation || income === undefined) {
      return res.status(400).json({ success: false, message: "age, occupation, and income are required." });
    }

    const ageNum = parseInt(age);
    const incomeNum = parseInt(income);

    const query = {
      isActive: true,
      minAge: { $lte: ageNum },
      maxAge: { $gte: ageNum },
      incomeLimit: { $gte: incomeNum },
      $or: [
        { occupation: "All" },
        { occupation: { $in: [occupation] } },
      ],
      $and: [
        {
          $or: [
            { gender: "All" },
            { gender: { $in: [gender || "All"] } },
          ],
        },
        {
          $or: [
            { states: "All" },
            { states: { $in: [state || "All"] } },
          ],
        },
      ],
    };

    const schemes = await Scheme.find(query).lean();

    return res.status(200).json({
      success: true,
      count: schemes.length,
      data: schemes,
    });
  } catch (err) {
    console.error("checkEligibility error:", err);
    return res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
};

// GET /api/schemes/all
const getAllSchemes = async (req, res) => {
  try {
    const schemes = await Scheme.find({ isActive: true }).lean();
    return res.status(200).json({ success: true, count: schemes.length, data: schemes });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// GET /api/schemes/:id
const getSchemeById = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id).lean();
    if (!scheme) return res.status(404).json({ success: false, message: "Scheme not found." });
    return res.status(200).json({ success: true, data: scheme });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

module.exports = { checkEligibility, getAllSchemes, getSchemeById };
