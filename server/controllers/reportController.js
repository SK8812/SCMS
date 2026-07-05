const Complaint = require("../models/Complaint");
const exportComplaintsToCSV = require("../utils/csvExporter");
const exportComplaintsToExcel = require("../utils/excelExporter");
const exportComplaintsToPDF = require("../utils/pdfExporter");
// ==========================================
// Module 17 - Reports Controller
// ==========================================

// ==========================================
// 17.1 Dashboard Report
// GET /api/reports/dashboard
// ==========================================
exports.getDashboardReport = async (req, res) => {
    try {

        const now = new Date();

        const [
            totalComplaints,
            pending,
            assigned,
            inProgress,
            resolved,
            rejected,
            overduePending,
            today
        ] = await Promise.all([

            Complaint.countDocuments(),

            Complaint.countDocuments({
                status: "Pending"
            }),

            Complaint.countDocuments({
                status: "Assigned"
            }),

            Complaint.countDocuments({
                status: "In Progress"
            }),

            Complaint.countDocuments({
                status: "Resolved"
            }),

            Complaint.countDocuments({
                status: "Rejected"
            }),

            Complaint.countDocuments({
                dueDate: {
                    $ne: null,
                    $lt: now
                },
                status: {
                    $in: [
                        "Pending",
                        "Assigned",
                        "In Progress"
                    ]
                }
            }),

            Complaint.countDocuments({
                createdAt: {
                    $gte: new Date(
                        now.getFullYear(),
                        now.getMonth(),
                        now.getDate()
                    )
                }
            })

        ]);

        const weekly = await Complaint.countDocuments({
            createdAt: {
                $gte: new Date(
                    now.getTime() - (7 * 24 * 60 * 60 * 1000)
                )
            }
        });

        const monthly = await Complaint.countDocuments({
            createdAt: {
                $gte: new Date(
                    now.getFullYear(),
                    now.getMonth(),
                    1
                )
            }
        });

        const yearly = await Complaint.countDocuments({
            createdAt: {
                $gte: new Date(
                    now.getFullYear(),
                    0,
                    1
                )
            }
        });

        res.status(200).json({
            success: true,
            report: {
                totalComplaints,
                pending,
                assigned,
                inProgress,
                resolved,
                rejected,
                overduePending,
                today,
                weekly,
                monthly,
                yearly
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ==========================================
// 17.2 Monthly Analytics
// GET /api/reports/monthly
// ==========================================
exports.getMonthlyReport = async (req, res) => {

    try {

        const monthlyReport = await Complaint.aggregate([

            {
                $group: {
                    _id: {
                        year: {
                            $year: "$createdAt"
                        },
                        month: {
                            $month: "$createdAt"
                        }
                    },
                    totalComplaints: {
                        $sum: 1
                    }
                }
            },

            {
                $sort: {
                    "_id.year": 1,
                    "_id.month": 1
                }
            }

        ]);

        res.status(200).json({
            success: true,
            totalMonths: monthlyReport.length,
            report: monthlyReport
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// 17.3 Category Report
// GET /api/reports/category
// ==========================================
exports.getCategoryReport = async (req, res) => {

    try {

        const categoryReport = await Complaint.aggregate([

            {
                $group: {
                    _id: "$category",
                    totalComplaints: {
                        $sum: 1
                    }
                }
            },

            {
                $sort: {
                    totalComplaints: -1
                }
            }

        ]);

        res.status(200).json({

            success: true,
            report: categoryReport

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
// ==========================================
// 17.4 Department Report
// GET /api/reports/department
// ==========================================
exports.getDepartmentReport = async (req, res) => {

    try {

        const departmentReport = await Complaint.aggregate([

            {
                $group: {
                    _id: "$department",
                    totalComplaints: {
                        $sum: 1
                    }
                }
            },

            {
                $sort: {
                    totalComplaints: -1
                }
            }

        ]);

        res.status(200).json({

            success: true,
            report: departmentReport

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ==========================================
// 17.5 Priority Report
// GET /api/reports/priority
// ==========================================
exports.getPriorityReport = async (req, res) => {

    try {

        const priorityReport = await Complaint.aggregate([

            {
                $group: {
                    _id: "$priority",
                    totalComplaints: {
                        $sum: 1
                    }
                }
            },

            {
                $sort: {
                    totalComplaints: -1
                }
            }

        ]);

        res.status(200).json({

            success: true,
            report: priorityReport

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ==========================================
// 17.6 Overdue Report
// GET /api/reports/overdue
// ==========================================
exports.getOverdueReport = async (req, res) => {

    try {

        const now = new Date();

        const pending = await Complaint.countDocuments({

            status: "Pending",

            dueDate: {
                $ne: null,
                $lt: now
            }

        });

        const assigned = await Complaint.countDocuments({

            status: "Assigned",

            dueDate: {
                $ne: null,
                $lt: now
            }

        });

        const inProgress = await Complaint.countDocuments({

            status: "In Progress",

            dueDate: {
                $ne: null,
                $lt: now
            }

        });

        res.status(200).json({

            success: true,

            overdue: {

                pending,

                assigned,

                inProgress,

                total: pending + assigned + inProgress

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ==========================================
// 17.7 Complaint Status Report
// GET /api/reports/status
// ==========================================
exports.getStatusReport = async (req, res) => {

    try {

        const statusReport = await Complaint.aggregate([

            {
                $group: {

                    _id: "$status",

                    totalComplaints: {
                        $sum: 1
                    }

                }
            },

            {
                $sort: {
                    totalComplaints: -1
                }
            }

        ]);

        res.status(200).json({

            success: true,

            report: statusReport

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// ==========================================
// 17.8 Export CSV
// GET /api/reports/export/csv
// ==========================================
exports.exportCSV = async (req, res) => {

    try {

        const complaints = await Complaint.find()
            .sort({ createdAt: -1 })
            .lean();

        const csv = exportComplaintsToCSV(complaints);

        res.setHeader("Content-Type", "text/csv");
        res.setHeader(
            "Content-Disposition",
            "attachment; filename=complaints-report.csv"
        );

        return res.status(200).send(csv);

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ==========================================
// 17.9 Export Excel
// GET /api/reports/export/excel
// ==========================================
exports.exportExcel = async (req, res) => {

    try {

        const complaints = await Complaint.find()
            .sort({ createdAt: -1 })
            .lean();

        const workbook = await exportComplaintsToExcel(complaints);

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        res.setHeader(
            "Content-Disposition",
            "attachment; filename=complaints-report.xlsx"
        );

        await workbook.xlsx.write(res);

        res.end();

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ==========================================
// 17.10 Export PDF
// GET /api/reports/export/pdf
// ==========================================
exports.exportPDF = async (req, res) => {

    try {

        const complaints = await Complaint.find()
            .sort({ createdAt: -1 })
            .lean();

        const doc = exportComplaintsToPDF(complaints);

        res.setHeader("Content-Type", "application/pdf");

        res.setHeader(
            "Content-Disposition",
            "attachment; filename=complaints-report.pdf"
        );

        doc.pipe(res);

        doc.end();

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
       // ...
// ==========================================
// User Dashboard Report
// GET /api/reports/user-dashboard
// ==========================================
exports.getUserDashboard = async (req, res) => {
    try {

        console.log("========== USER DASHBOARD ==========");
        console.log("Decoded User:", req.user);

        const userId = req.user.id;

        console.log("User ID:", userId);

        // Show all complaints in database
        const allComplaints = await Complaint.find();

        console.log("Total complaints in DB:", allComplaints.length);

        // Show complaints for this user
        const userComplaints = await Complaint.find({
            user: userId
        });

        console.log("User Complaints:", userComplaints.length);

        const totalComplaints = userComplaints.length;

        const pending = userComplaints.filter(
            c => c.status === "Pending"
        ).length;

        const assigned = userComplaints.filter(
            c => c.status === "Assigned"
        ).length;

        const resolved = userComplaints.filter(
            c => c.status === "Resolved"
        ).length;

        console.log({
            totalComplaints,
            pending,
            assigned,
            resolved
        });

        res.status(200).json({
            success: true,
            data: {
                totalComplaints,
                pending,
                assigned,
                resolved
            }
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};