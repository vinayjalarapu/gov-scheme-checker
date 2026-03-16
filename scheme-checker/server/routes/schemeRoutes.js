const express = require("express");
const router = express.Router();
const { checkEligibility, getAllSchemes, getSchemeById } = require("../controllers/schemeController");

router.post("/check", checkEligibility);
router.get("/all", getAllSchemes);
router.get("/:id", getSchemeById);

module.exports = router;
