
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    sendRequest,
    getReceivedRequests,
    updateRequestStatus
} = require("../controllers/requestController");

// Send collaboration request
router.post("/", protect, sendRequest);

// Get received collaboration requests
router.get("/", protect, getReceivedRequests);

// Accept or reject collaboration request
router.put("/:id", protect, updateRequestStatus);

module.exports = router;
