
const User = require("../models/User");

// Compare skills without case sensitivity
const findCommonSkills = (skills1, skills2) => {
    const normalizedSkills = skills2.map(skill => skill.trim().toLowerCase());

    return skills1.filter(skill =>
        normalizedSkills.includes(skill.trim().toLowerCase())
    );
};

// FIND SKILL MATCHES
const findMatches = async (req, res) => {
    try {
        // Get the logged-in student's profile
        const currentUser = await User.findById(req.user);

        if (!currentUser) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Get all other students
        const otherUsers = await User.find({
            _id: { $ne: req.user }
        }).select("-password");

        const matches = [];

        for (const student of otherUsers) {

            // Skills this student can teach to the current user
            const skillsTheyCanTeach = findCommonSkills(
                student.skillsOffered,
                currentUser.skillsWanted
            );

            // Skills the current user can teach to this student
            const skillsYouCanTeach = findCommonSkills(
                currentUser.skillsOffered,
                student.skillsWanted
            );

            const isMutual =
                skillsTheyCanTeach.length > 0 &&
                skillsYouCanTeach.length > 0;

            // Include students with at least one matching direction
            if (
                skillsTheyCanTeach.length > 0 ||
                skillsYouCanTeach.length > 0
            ) {
                matches.push({
                    student: {
                        id: student._id,
                        name: student.name,
                        college: student.college,
                        bio: student.bio,
                        skillsOffered: student.skillsOffered,
                        skillsWanted: student.skillsWanted
                    },
                    matchType: isMutual ? "Mutual Match" : "One-Way Match",
                    skillsTheyCanTeach,
                    skillsYouCanTeach
                });
            }
        }

        res.status(200).json({
            message: "Skill matches fetched successfully",
            totalMatches: matches.length,
            matches
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to find skill matches",
            error: error.message
        });
    }
};

module.exports = { findMatches };
