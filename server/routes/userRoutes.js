const express = require("express");

const router = express.Router();

const {

    getProfile,
    updateProfile,
    changePassword

} = require("../controllers/userController");

const {

    protect,
    isUser

} = require("../middleware/authMiddleware");

// Get Profile
router.get(
    "/profile",
    protect,
    isUser,
    getProfile
);

// Update Profile
router.put(
    "/profile",
    protect,
    isUser,
    updateProfile
);

// Change Password
router.put(
    "/change-password",
    protect,
    isUser,
    changePassword
);

module.exports = router;