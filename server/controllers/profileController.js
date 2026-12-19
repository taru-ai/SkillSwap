
const User = require("../models/User");

// GET STUDENT PROFILE
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch profile",
            error: error.message
        });
    }
};

// UPDATE STUDENT PROFILE
const updateProfile = async (req, res) => {
    try {
        const { name, college, bio, skillsOffered, skillsWanted, profileImage } = req.body;

        const user = await User.findById(req.user);

        if (!user) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        if (name !== undefined) user.name = name;
        if (college !== undefined) user.college = college;
        if (bio !== undefined) user.bio = bio;
        if (skillsOffered !== undefined) user.skillsOffered = skillsOffered;
        if (skillsWanted !== undefined) user.skillsWanted = skillsWanted;
        if (profileImage !== undefined) user.profileImage = profileImage;

        const updatedUser = await user.save();

        res.status(200).json({
            message: "Profile updated successfully",
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                college: updatedUser.college,
                bio: updatedUser.bio,
                skillsOffered: updatedUser.skillsOffered,
                skillsWanted: updatedUser.skillsWanted,
                profileImage: updatedUser.profileImage
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update profile",
            error: error.message
        });
    }
};

module.exports = {
    getProfile,
    updateProfile
};
