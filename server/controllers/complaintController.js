const Complaint = require("../models/Complaint");
const { createNotification } = require("../services/notificationService");
// ======================================
// Create Complaint
// ======================================
const createComplaint = async (req, res) => {
    try {

        const {
            title,
            description,
            category,
            priority,
            department,
            location,
            latitude,
            longitude,
            evidence
        } = req.body;

        // ======================================
        // Generate Complaint ID
        // ======================================

        const currentYear = new Date().getFullYear();

        const lastComplaint = await Complaint.findOne()
            .sort({ createdAt: -1 });

        let complaintId;

        if (!lastComplaint) {

            complaintId = `CMP${currentYear}001`;

        } else {

            const lastId = lastComplaint.complaintId;

            const lastNumber = parseInt(lastId.slice(-3));

            const nextNumber = String(lastNumber + 1).padStart(3, "0");

            complaintId = `CMP${currentYear}${nextNumber}`;

        }

        // ======================================
        // Create Complaint
        // ======================================

        const complaint = await Complaint.create({

            complaintId,

            user: req.user.id,

            title,

            description,

            category,

            priority,

            department,

            location,

            latitude,

            longitude,

            evidence

        });

        // ======================================
        // Create Notification
        // ======================================

        await createNotification({

            user: complaint.user,

            title: "Complaint Submitted",

            message: "Your complaint has been submitted successfully.",

            type: "Complaint",

            complaint: complaint._id

        });

        res.status(201).json({

            success: true,

            message: "Complaint submitted successfully",

            complaint

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }
};

// ======================================
// Get My Complaints
// ======================================
const getMyComplaints = async (req, res) => {

    try {

        const complaints = await Complaint.find({
            user: req.user.id
        }).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: complaints.length,
            complaints
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ======================================
// Get Complaint By ID
// ======================================
const getComplaintById = async (req, res) => {

    try {

        const complaint = await Complaint.findById(req.params.id)
            .populate("user", "name email phone");

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        if (
            complaint.user._id.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {

            return res.status(403).json({
                success: false,
                message: "Access Denied"
            });

        }

        res.status(200).json({
            success: true,
            complaint
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ======================================
// Update Complaint
// ======================================
const updateComplaint = async (req, res) => {

    try {

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        if (
            complaint.user.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "Access Denied"
            });
        }

        if (
            complaint.status === "Resolved" ||
            complaint.status === "Rejected"
        ) {
            return res.status(400).json({
                success: false,
                message: "Complaint cannot be updated."
            });
        }

        complaint.title = req.body.title || complaint.title;
        complaint.description = req.body.description || complaint.description;
        complaint.category = req.body.category || complaint.category;
        complaint.priority = req.body.priority || complaint.priority;
        complaint.department = req.body.department || complaint.department;
        complaint.location = req.body.location || complaint.location;

        if (req.body.latitude !== undefined)
            complaint.latitude = req.body.latitude;

        if (req.body.longitude !== undefined)
            complaint.longitude = req.body.longitude;

        if (req.body.evidence !== undefined)
            complaint.evidence = req.body.evidence;

        await complaint.save();

        res.status(200).json({
            success: true,
            message: "Complaint updated successfully",
            complaint
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
// ======================================
// Delete Complaint
// ======================================
const deleteComplaint = async (req, res) => {

    try {

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        if (
            complaint.user.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "Access Denied"
            });
        }

        if (
            req.user.role !== "admin" &&
            (
                complaint.status === "Assigned" ||
                complaint.status === "In Progress" ||
                complaint.status === "Resolved"
            )
        ) {
            return res.status(400).json({
                success: false,
                message: `Complaint cannot be deleted because it is ${complaint.status}.`
            });
        }

        await Complaint.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Complaint deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ======================================
// Admin Update Complaint Status
// ======================================
// ======================================
// Admin Update Complaint Status
// ======================================
const updateComplaintStatus = async (req, res) => {

    try {

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        const { status, remarks } = req.body;

        const allowedStatus = [
            "Pending",
            "Assigned",
            "In Progress",
            "Resolved",
            "Rejected"
        ];

        if (status && !allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid complaint status."
            });
        }

        // Update status
        if (status) {
            complaint.status = status;
        }

        if (remarks !== undefined) {
            complaint.remarks = remarks;
        }

        // Save resolved date
        if (status === "Resolved") {
            complaint.resolvedAt = new Date();
        }

        complaint.updatedAt = Date.now();

        await complaint.save();

        // ================================
        // Create Notifications
        // ================================

        // General status notification
        await createNotification({
            user: complaint.user,
            title: "Complaint Updated",
            message: `Your complaint status has been changed to ${complaint.status}.`,
            type: "Status",
            complaint: complaint._id,
        });

        // Resolved notification
        if (complaint.status === "Resolved") {

            await createNotification({
                user: complaint.user,
                title: "Complaint Resolved",
                message: "Your complaint has been resolved successfully.",
                type: "Status",
                complaint: complaint._id,
            });

        }

        // Rejected notification
        if (complaint.status === "Rejected") {

            await createNotification({
                user: complaint.user,
                title: "Complaint Rejected",
                message: "Your complaint has been rejected. Please check the remarks.",
                type: "Status",
                complaint: complaint._id,
            });

        }

        res.status(200).json({
            success: true,
            message: "Complaint status updated successfully",
            complaint
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
// ======================================
// Admin Get All Complaints
// ======================================
const getAllComplaints = async (req, res) => {

    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const {
            status,
            category,
            department,
            priority,
            search,
            sort
        } = req.query;

        let filter = {};

        if (status)
            filter.status = status;

        if (category)
            filter.category = category;

        if (department)
            filter.department = department;

        if (priority)
            filter.priority = priority;

        if (search) {

            filter.$or = [

                {
                    title: {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    complaintId: {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    location: {
                        $regex: search,
                        $options: "i"
                    }
                }

            ];

        }

        let sortOption = {};

        switch (sort) {

            case "oldest":
                sortOption.createdAt = 1;
                break;

            case "priority":
                sortOption.priority = 1;
                break;

            case "status":
                sortOption.status = 1;
                break;

            default:
                sortOption.createdAt = -1;

        }

        const complaints = await Complaint.find(filter)
            .populate("user", "name email phone")
            .sort(sortOption)
            .skip(skip)
            .limit(limit);

        const totalComplaints = await Complaint.countDocuments(filter);

        res.status(200).json({

            success: true,

            totalComplaints,

            currentPage: page,

            totalPages: Math.ceil(totalComplaints / limit),

            complaints

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
// ======================================
// Admin Dashboard Statistics
// ======================================
const getDashboardStats = async (req, res) => {

    try {

        // Overall Statistics
        const totalComplaints = await Complaint.countDocuments();

        const pending = await Complaint.countDocuments({
            status: "Pending"
        });

        const assigned = await Complaint.countDocuments({
            status: "Assigned"
        });

        const inProgress = await Complaint.countDocuments({
            status: "In Progress"
        });

        const resolved = await Complaint.countDocuments({
            status: "Resolved"
        });

        const rejected = await Complaint.countDocuments({
            status: "Rejected"
        });

        // Priority Statistics
        const priorityStats = await Complaint.aggregate([
            {
                $group: {
                    _id: "$priority",
                    count: {
                        $sum: 1
                    }
                }
            },
            {
                $sort: {
                    count: -1
                }
            }
        ]);

        // Department Statistics
        const departmentStats = await Complaint.aggregate([
            {
                $group: {
                    _id: "$department",
                    count: {
                        $sum: 1
                    }
                }
            },
            {
                $sort: {
                    count: -1
                }
            }
        ]);

        // Category Statistics
        const categoryStats = await Complaint.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: {
                        $sum: 1
                    }
                }
            },
            {
                $sort: {
                    count: -1
                }
            }
        ]);

        // Recent Complaints
        const recentComplaints = await Complaint.find()
            .populate("user", "name email")
            .sort({
                createdAt: -1
            })
            .limit(5);

        res.status(200).json({

            success: true,

            dashboard: {

                totalComplaints,

                pending,

                assigned,

                inProgress,

                resolved,

                rejected,

                priorityStats,

                departmentStats,

                categoryStats,

                recentComplaints

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
// ===========================================
// Admin Complaint Analytics
// ===========================================

const getComplaintAnalytics = async (req, res) => {
    try {

        const Complaint = require("../models/Complaint");

        // Total Complaints
        const totalComplaints = await Complaint.countDocuments();

        // Status Distribution
        const statusDistribution = await Complaint.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        // Department Statistics
        const departmentStats = await Complaint.aggregate([
            {
                $group: {
                    _id: "$department",
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            }
        ]);

        // Category Statistics
        const categoryStats = await Complaint.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            }
        ]);

        // Priority Statistics
        const priorityStats = await Complaint.aggregate([
            {
                $group: {
                    _id: "$priority",
                    count: { $sum: 1 }
                }
            }
        ]);

        // Monthly Trend
        const monthlyTrend = await Complaint.aggregate([
            {
                $group: {
                    _id: {
                        year: { $year: "$createdAt" },
                        month: { $month: "$createdAt" }
                    },
                    count: { $sum: 1 }
                }
            },
            {
                $sort: {
                    "_id.year": 1,
                    "_id.month": 1
                }
            }
        ]);

        // Top Categories
        const topCategories = await Complaint.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 }
                }
            },
            {
                $sort: {
                    count: -1
                }
            },
            {
                $limit: 5
            }
        ]);

        // Resolution Rate

        const resolvedCount = await Complaint.countDocuments({
            status: "Resolved"
        });

        const resolutionRate =
            totalComplaints === 0
                ? 0
                : ((resolvedCount / totalComplaints) * 100).toFixed(2);

        // Average Resolution Time

        const resolvedComplaints = await Complaint.find({
            status: "Resolved",
            resolvedAt: { $exists: true }
        });

        let averageResolutionDays = 0;

        if (resolvedComplaints.length > 0) {

            let totalDays = 0;

            resolvedComplaints.forEach((complaint) => {

                const diff =
                    complaint.resolvedAt - complaint.createdAt;

                totalDays += diff / (1000 * 60 * 60 * 24);

            });

            averageResolutionDays =
                (totalDays / resolvedComplaints.length).toFixed(2);

        }

        res.status(200).json({

            success: true,

            analytics: {

                totalComplaints,

                monthlyTrend,

                statusDistribution,

                departmentStats,

                categoryStats,

                priorityStats,

                resolutionRate: resolutionRate + "%",

                averageResolutionDays,

                topCategories

            }

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error fetching analytics",

            error: error.message

        });

    }
};
const assignComplaint = async (req, res) => {
    try {

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        const {
            assignedTo,
            assignedEmail,
            remarks
        } = req.body;

        complaint.assignedTo = assignedTo;
        complaint.assignedEmail = assignedEmail;
        complaint.assignedDate = new Date();

        complaint.status = "Assigned";

        if (remarks) {
            complaint.remarks = remarks;
        }

        await complaint.save();
        await createNotification({
    user: complaint.user,
    title: "Complaint Assigned",
    message: `Your complaint has been assigned to ${complaint.department}.`,
    type: "Assignment",
    complaint: complaint._id,
});

        res.status(200).json({
            success: true,
            message: "Complaint assigned successfully",
            complaint
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
const uploadEvidence = async (req, res) => {
    try {

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No files uploaded"
            });
        }

        req.files.forEach((file) => {

    const filePath = file.path.replace(/\\/g, "/");
complaint.evidence.push({
    fileName: file.filename,
    fileType: file.mimetype,
    filePath: filePath,
    fileUrl: `${req.protocol}://${req.get("host")}/${filePath}`
});
});

        await complaint.save();
       

        res.status(200).json({
            success: true,
            message: "Evidence uploaded successfully",
            evidence: complaint.evidence
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ======================================
// Export Controllers
// ======================================

module.exports = {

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

};