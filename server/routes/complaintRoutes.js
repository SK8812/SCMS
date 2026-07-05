
const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
    createComplaint,
    getMyComplaints,
    getComplaintById,
    updateComplaint,
    deleteComplaint,
    updateComplaintStatus,
    getAllComplaints,
    getDashboardStats,
    getComplaintAnalytics,
    assignComplaint,
    uploadEvidence
} = require("../controllers/complaintController");

const {
    protect,
    isAdmin
} = require("../middleware/authMiddleware");

// ======================================
// User Routes
// ======================================

// Create Complaint
router.post(
    "/",
    protect,
    createComplaint
);

// Upload Evidence (Images, Videos, Audio)
router.post(
    "/upload/:id",
    protect,
    upload.array("evidence", 10),
    uploadEvidence
);

// Get Logged-in User Complaints
router.get(
    "/my",
    protect,
    getMyComplaints
);

// ======================================
// Admin Routes
// ======================================

// Get All Complaints
router.get(
    "/admin/all",
    protect,
    isAdmin,
    getAllComplaints
);

// Update Complaint Status
router.put(
    "/admin/update-status/:id",
    protect,
    isAdmin,
    updateComplaintStatus
);

// Dashboard Statistics
router.get(
    "/admin/dashboard",
    protect,
    isAdmin,
    getDashboardStats
);

// Complaint Analytics
router.get(
    "/admin/analytics",
    protect,
    isAdmin,
    getComplaintAnalytics
);

// Assign Complaint
router.put(
    "/admin/assign/:id",
    protect,
    isAdmin,
    assignComplaint
);

// ======================================
// Generic Complaint Routes (Keep Last)
// ======================================

// Get Complaint By ID
router.get(
    "/:id",
    protect,
    getComplaintById
);

// Update Complaint
router.put(
    "/:id",
    protect,
    updateComplaint
);

// Delete Complaint
router.delete(
    "/:id",
    protect,
    deleteComplaint
);

module.exports = router;