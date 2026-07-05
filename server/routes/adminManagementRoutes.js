const express = require("express");
const router = express.Router();

const {
    createAdmin,
    getAllAdmins,
    getAdminById,
    updateAdmin,
    deleteAdmin,
    toggleAdminStatus
} = require("../controllers/adminManagementController");

const { protect, isAdmin } = require("../middleware/authMiddleware");

// ======================================
// Create New Admin
// POST /api/admin/users
// ======================================
router.post("/users", protect, isAdmin, createAdmin);

// ======================================
// Get All Admins
// GET /api/admin/users
// ======================================
router.get("/users", protect, isAdmin, getAllAdmins);

// ======================================
// Get Admin By ID
// GET /api/admin/users/:id
// ======================================
router.get("/users/:id", protect, isAdmin, getAdminById);

// ======================================
// Update Admin
// PUT /api/admin/users/:id
// ======================================
router.put("/users/:id", protect, isAdmin, updateAdmin);

// ======================================
// Activate / Deactivate Admin
// PATCH /api/admin/users/:id/status
// ======================================
router.patch("/users/:id/status", protect, isAdmin, toggleAdminStatus);

// ======================================
// Delete Admin
// DELETE /api/admin/users/:id
// ======================================
router.delete("/users/:id", protect, isAdmin, deleteAdmin);

module.exports = router;