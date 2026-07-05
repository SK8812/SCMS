const User = require("../models/User");
const bcrypt = require("bcryptjs");

// ==========================================
// Get Logged-in User Profile
// ==========================================
exports.getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// Update User Profile
// ==========================================
exports.updateProfile = async (req, res) => {

    try {

        const {
            name,
            phone,
            address,
            profileImage
        } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        if (name !== undefined)
            user.name = name;

        if (phone !== undefined)
            user.phone = phone;

        if (address !== undefined)
            user.address = address;

        if (profileImage !== undefined)
            user.profileImage = profileImage;

        await user.save();

        const updatedUser = await User.findById(user._id).select("-password");

        res.status(200).json({

            success: true,
            message: "Profile updated successfully",
            user: updatedUser

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ==========================================
// Change Password
// ==========================================
exports.changePassword = async (req, res) => {

    try {

        const {

            currentPassword,
            newPassword

        } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {

            return res.status(400).json({

                success: false,
                message: "Current password is incorrect"

            });

        }

        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        res.status(200).json({

            success: true,
            message: "Password changed successfully"

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};