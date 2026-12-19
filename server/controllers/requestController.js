
const Request = require("../models/Request");
const User = require("../models/User");

// SEND COLLABORATION REQUEST
const sendRequest = async (req, res) => {
    try {
        const { receiverId, skillOffered, skillWanted, message } = req.body;

        // Validate required fields
        if (!receiverId || !skillOffered || !skillWanted) {
            return res.status(400).json({
                message: "Receiver, offered skill and wanted skill are required"
            });
        }

        if (receiverId === req.user) {
            return res.status(400).json({
                message: "You cannot send a request to yourself"
            });
        }

        // Check whether receiver exists
        const receiver = await User.findById(receiverId);

        if (!receiver) {
            return res.status(404).json({
                message: "Receiver not found"
            });
        }

        // Check for an existing pending request
        const existingRequest = await Request.findOne({
            sender: req.user,
            receiver: receiverId,
            status: "pending"
        });

        if (existingRequest) {
            return res.status(409).json({
                message: "You already have a pending request with this student"
            });
        }

        // Create request
        const request = await Request.create({
            sender: req.user,
            receiver: receiverId,
            skillOffered,
            skillWanted,
            message
        });

        res.status(201).json({
            message: "Collaboration request sent successfully",
            request
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to send request",
            error: error.message
        });
    }
};

// GET RECEIVED REQUESTS
const getReceivedRequests = async (req, res) => {
    try {
        const requests = await Request.find({
            receiver: req.user
        }).populate("sender", "name email college");

        res.status(200).json({
            totalRequests: requests.length,
            requests
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch received requests",
            error: error.message
        });
    }
};

// ACCEPT OR REJECT REQUEST
const updateRequestStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be accepted or rejected"
            });
        }

        // Only the receiver can update the request
        const request = await Request.findOne({
            _id: req.params.id,
            receiver: req.user
        });

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        if (request.status !== "pending") {
            return res.status(400).json({
                message: "This request has already been processed"
            });
        }

        request.status = status;
        await request.save();

        res.status(200).json({
            message: `Request ${status} successfully`,
            request
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update request",
            error: error.message
        });
    }
};

module.exports = {
    sendRequest,
    getReceivedRequests,
    updateRequestStatus
};
