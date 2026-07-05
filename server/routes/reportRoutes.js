const express = require("express");

const router = express.Router();

const reportController = require("../controllers/reportController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// ==========================================
// Dashboard Report
// GET /api/reports/dashboard
// ==========================================
router.get(
    "/dashboard",
    protect,
    adminOnly,
    reportController.getDashboardReport
);

// ==========================================
// Monthly Analytics
// GET /api/reports/monthly
// ==========================================
router.get(
    "/monthly",
    protect,
    adminOnly,
    reportController.getMonthlyReport
);

// ==========================================
// Category Report
// GET /api/reports/category
// ==========================================
router.get(
    "/category",
    protect,
    adminOnly,
    reportController.getCategoryReport
);

// ==========================================
// Department Report
// GET /api/reports/department
// ==========================================
router.get(
    "/department",
    protect,
    adminOnly,
    reportController.getDepartmentReport
);

// ==========================================
// Priority Report
// GET /api/reports/priority
// ==========================================
router.get(
    "/priority",
    protect,
    adminOnly,
    reportController.getPriorityReport
);
router.get(
    "/user-dashboard",
    protect,
    reportController.getUserDashboard
);

// ==========================================
// Status Report
// GET /api/reports/status
// ==========================================
router.get(
    "/status",
    protect,
    adminOnly,
    reportController.getStatusReport
);

// ==========================================
// Overdue Report
// GET /api/reports/overdue
// ==========================================
router.get(
    "/overdue",
    protect,
    adminOnly,
    reportController.getOverdueReport
);

// ==========================================
// Export Reports
// ==========================================
router.get(
    "/export/csv",
    protect,
    adminOnly,
    reportController.exportCSV
);

router.get(
    "/export/excel",
    protect,
    adminOnly,
    reportController.exportExcel
);

router.get(
    "/export/pdf",
    protect,
    adminOnly,
    reportController.exportPDF
);

module.exports = router;