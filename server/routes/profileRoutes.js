
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getProfile,
    updateProfile
} = require("../controllers/profileController");

// Get logged-in student's profile
router.get("/", protect, getProfile);

// Update logged-in student's profile
router.put("/", protect, updateProfile);

module.exports = router;
