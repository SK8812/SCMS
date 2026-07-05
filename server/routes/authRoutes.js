const express = require("express");

const router = express.Router();

const {
    registerUser,
    registerAdmin,
    loginUser,
    loginAdmin
} = require("../controllers/authController");

// ==========================================
// User Routes
// ==========================================

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// ==========================================
// Admin Routes
// ==========================================

// Register Admin
router.post("/admin/register", registerAdmin);

// Login Admin
router.post("/admin/login", loginAdmin);

module.exports = router;