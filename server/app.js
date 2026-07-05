const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load Environment Variables
dotenv.config();

const app = express();

// ==========================================
// Middleware
// ==========================================
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// ==========================================
// Static Folder
// ==========================================
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// ==========================================
// Import Routes
// ==========================================
const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const userRoutes = require("./routes/userRoutes");
const adminManagementRoutes = require("./routes/adminManagementRoutes");
const reportRoutes = require("./routes/reportRoutes");

// ✅ Module 18
const notificationRoutes = require("./routes/notificationRoutes");

// ==========================================
// API Routes
// ==========================================
app.use("/api/auth", authRoutes);

app.use("/api/complaints", complaintRoutes);

app.use("/api/users", userRoutes);

app.use("/api/admin", adminManagementRoutes);

app.use("/api/reports", reportRoutes);

// ✅ Notification Routes
app.use("/api/notifications", notificationRoutes);

// ==========================================
// Home Route
// ==========================================
app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message: "🚀 Smart Complaint Management System API is Running..."

    });

});

// ==========================================
// 404 Handler
// ==========================================
app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Route Not Found"

    });

});

// ==========================================
// Global Error Handler
// ==========================================
app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(err.status || 500).json({

        success: false,

        message: err.message || "Internal Server Error"

    });

});

module.exports = app;