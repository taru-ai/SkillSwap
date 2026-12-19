
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { findMatches } = require("../controllers/matchingController");

// Find skill matches for logged-in student
router.get("/", protect, findMatches);

module.exports = router;
